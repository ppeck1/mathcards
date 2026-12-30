/* Scoped private-workspace controls. Storage validation lives in workspace-store;
   capture and restoration belong to the shared host, not this view. */
(function(root,factory){
  const api=factory();
  if(typeof module==='object'&&module.exports)module.exports=api;
  root.AtlasWorkspaceLibrary=api;
})(typeof globalThis!=='undefined'?globalThis:this,function(){
  'use strict';
  const MAX_BYTES=8*1024*1024;
  function markup(){return '<section class="workspace-library" aria-labelledby="workspace-library-title"><div class="workspace-save-row" id="workspace-save-form"><div><p class="eyebrow">PICK UP WHERE YOU LEFT OFF</p><h2 id="workspace-library-title">Save this pair.</h2><p class="workspace-save-hint" id="workspace-save-hint">Save both modules, views, pins and any quantity link. Shared x saves the values, then reopens with separate controls.</p></div><label class="workspace-name-label">Name<input type="text" maxlength="200" placeholder="Name this pair" aria-describedby="workspace-save-hint" aria-label="Saved workspace name" data-workspace-name></label><button class="button" type="button" data-workspace-save>Save workspace</button></div><p class="workspace-library-status" role="status" aria-live="polite" aria-atomic="true" data-workspace-status></p><p class="workspace-library-warning" role="alert" data-workspace-warning hidden></p><button class="button secondary" type="button" data-workspace-reload hidden>Reload saved workspaces</button><details class="workspace-library-details" data-workspace-details><summary data-workspace-summary>Saved workspaces (0)</summary><div class="workspace-restore-row"><label><span id="workspace-select-label">Choose a saved workspace</span><select aria-labelledby="workspace-select-label" aria-describedby="workspace-compatibility" data-workspace-select></select></label><div class="workspace-library-actions"><button class="button secondary" type="button" aria-describedby="workspace-compatibility" data-workspace-restore>Restore workspace</button><button class="button secondary" type="button" data-workspace-delete>Delete saved workspace</button><button class="button secondary" type="button" data-workspace-undo hidden>Undo deletion</button></div></div><p class="workspace-compatibility" id="workspace-compatibility" data-workspace-compatibility></p><details class="workspace-raw-details" data-workspace-raw-details hidden><summary>Saved configuration</summary><pre class="formal-tex" data-workspace-raw></pre></details><div class="workspace-backup-actions"><button class="button secondary small" type="button" data-workspace-export>Export workspace backup</button><button class="button secondary small" type="button" data-workspace-import>Import workspace backup</button><button class="button secondary small" type="button" data-workspace-recovery hidden>Download original stored data</button><input class="sr-only" type="file" tabindex="-1" accept=".json,application/json" aria-label="Choose workspace backup" data-workspace-file></div><p class="workspace-library-note">Saved privately in this browser. Export a backup to keep another copy. Restored workspaces start paused; importing a backup does not change the current experiment.</p></details></section>';}
  function mount(host,options){
    const element=host.matches?.('.workspace-library')?host:host.querySelector('.workspace-library');
    if(!element)throw new TypeError('The saved workspace controls are missing.');
    const {store}=options;if(!store||typeof store.list!=='function')throw new TypeError('Workspace controls need a private workspace store.');
    const node=selector=>element.querySelector(selector),name=node('[data-workspace-name]'),select=node('[data-workspace-select]'),details=node('[data-workspace-details]');
    const save=node('[data-workspace-save]'),restore=node('[data-workspace-restore]'),remove=node('[data-workspace-delete]'),undo=node('[data-workspace-undo]'),file=node('[data-workspace-file]'),importButton=node('[data-workspace-import]');
    let disposed=false,selectedId=options.selectedId||'',undoBackup=null,undoExpected=null,deletedId='',importGeneration=0,importFocusPending=false,restoring=false,writing=false,writeController=null,importWriteGeneration=null,renderedOptions=null;
    const write=(target,value)=>{const text=String(value??'');if(target.textContent!==text)target.textContent=text;};
    const focused=target=>element.ownerDocument.activeElement===target;
    const focus=target=>{if(!disposed&&!target.hidden&&!target.disabled)target.focus?.({preventScroll:true});};
    const focusSelection=()=>focus(select.disabled?node('[data-workspace-summary]'):select);
    function returnImportFocus(wanted,target){
      if(!wanted||disposed)return;
      const active=element.ownerDocument.activeElement;
      if(active===importButton||active===file||active===element.ownerDocument.body)focus(target);
    }
    function report(message,error=false){
      if(disposed)return;const status=node('[data-workspace-status]');write(status,message);status.dataset.error=String(error);options.onMessage?.(message);
    }
    function clearUndo(){undoBackup=null;undoExpected=null;deletedId='';undo.hidden=true;}
    function selection(){return selectedId?store.get(selectedId):null;}
    function refresh(nextId=selectedId){
      if(disposed)return;
      const workspaces=store.list(),status=store.status();
      selectedId=workspaces.some(workspace=>workspace.id===nextId)?nextId:(workspaces[0]?.id||'');
      const optionsKey=JSON.stringify(workspaces.map(workspace=>[workspace.id,workspace.title]));
      if(renderedOptions!==optionsKey){select.replaceChildren();for(const workspace of workspaces){const option=element.ownerDocument.createElement('option');option.value=workspace.id;option.textContent=workspace.title;select.append(option);}if(!workspaces.length){const option=element.ownerDocument.createElement('option');option.value='';option.textContent='No saved workspaces yet';select.append(option);}renderedOptions=optionsKey;}
      select.value=selectedId;select.disabled=writing||restoring||!workspaces.length;
      write(node('[data-workspace-summary]'),'Saved workspaces ('+workspaces.length+')');
      const workspace=selection(),compatibility=store.compatibility(selectedId);
      restore.disabled=writing||restoring||!workspace||!compatibility.replayable;remove.disabled=writing||restoring||!workspace;undo.hidden=!undoBackup;undo.disabled=writing||restoring;save.disabled=writing||restoring;name.disabled=writing||restoring;importButton.disabled=writing||restoring;
      write(node('[data-workspace-compatibility]'),workspace?compatibility.reason:'Give this pair a name to find it here later.');
      node('[data-workspace-raw-details]').hidden=!workspace;write(node('[data-workspace-raw]'),workspace?JSON.stringify(workspace,null,2):'');
      const warning=node('[data-workspace-warning]');warning.hidden=!status.warning;write(warning,status.warning||'');
      node('[data-workspace-recovery]').hidden=!status.recoveryAvailable;
      const reload=node('[data-workspace-reload]');reload.hidden=!status.externalChanged||status.persistence!=='local';reload.disabled=writing||restoring;element.setAttribute?.('aria-busy',String(writing||restoring));
      if(status.recoveryAvailable)details.open=true;
    }
    function mutate(operation,completed){
      if(disposed||writing||restoring)return;
      writing=true;writeController=new AbortController();refresh();
      const finish=result=>{writing=false;writeController=null;if(!disposed){refresh();completed(result);}return result;};
      try{const result=operation(writeController.signal);return result&&typeof result.then==='function'?result.then(finish,error=>finish({ok:false,error:error.message})):finish(result);}
      catch(error){return finish({ok:false,error:error.message});}
    }
    function saveCurrent(){
      if(disposed||writing||restoring)return;
      try{
        const captured=options.capture();if(disposed)return;
        if(captured?.ok===false){report(captured.error||'The workspace could not be captured.',true);return;}
        const title=name.value.trim()||captured?.title||'Workspace '+(store.list().length+1);
        const command={title,slots:captured?.slots,connection:captured?.connection??null};
        return mutate(signal=>store.addAsync?store.addAsync(command,{signal}):store.add(command),result=>{
        if(!result.ok){report(result.error||'The workspace could not be saved.',true);return;}
        clearUndo();selectedId=result.workspace.id;name.value=result.workspace.title;details.open=true;refresh();report(result.warning||'Workspace saved. Both modules and their current values are in this pair.');
        });
      }catch(error){report(error.message||'The workspace could not be captured.',true);}
    }
    async function restoreSelected(){
      if(disposed||writing||restoring)return;const workspace=selection();if(!workspace)return;
      const compatibility=store.compatibility(workspace);
      if(!compatibility.replayable){report(compatibility.reason,true);return;}
      restoring=true;refresh();
      try{
        const result=await options.onRestore(workspace);if(disposed)return;
        if(result?.ok!==true)report(result?.error||'The workspace could not be restored.',true);
        else report('Workspace restored. Both modules are paused.');
      }catch(error){if(!disposed)report(error.message||'The workspace could not be restored.',true);}
      finally{if(!disposed){restoring=false;refresh();}}
    }
    function deleteSelected(){
      if(disposed||writing||restoring||!selectedId)return;
      const returnFocus=focused(remove);
      try{
        const backup=JSON.parse(store.exportBackup()),id=selectedId;
        backup.workspaces=backup.workspaces.filter(workspace=>workspace.id===id);
        return mutate(signal=>store.removeAsync?store.removeAsync(id,{signal}):store.remove(id),result=>{
        if(!result.ok){report(result.error||'The saved workspace could not be deleted.',true);return;}
        undoBackup=JSON.stringify(backup);undoExpected=store.exportBackup();deletedId=id;selectedId='';refresh();report(result.warning||'Saved workspace deleted. Undo deletion is available until another save or import.');
        if(returnFocus&&(focused(remove)||element.ownerDocument.activeElement===element.ownerDocument.body))focus(undo);
        });
      }catch(error){report(error.message||'The saved workspace could not be deleted.',true);}
    }
    function undoDeletion(){
      if(disposed||writing||restoring||!undoBackup)return;
      const returnFocus=focused(undo);
      try{
        if(store.exportBackup()!==undoExpected){clearUndo();refresh();report('The saved workspace list changed. Deletion undo cannot replace newer records.',true);if(returnFocus)focusSelection();return;}
        return mutate(signal=>store.importBackupAsync?store.importBackupAsync(undoBackup,{mode:'merge',signal}):store.importBackup(undoBackup,{mode:'merge'}),result=>{
        if(!result.ok){report(result.error||'Deletion could not be undone.',true);return;}
        selectedId=deletedId;clearUndo();refresh();report(result.warning||'Deletion undone.');if(returnFocus&&(focused(undo)||element.ownerDocument.activeElement===element.ownerDocument.body))focusSelection();
        });
      }catch(error){report(error.message||'Deletion could not be undone.',true);}
    }
    async function importSelected(){
      if(disposed||writing||restoring)return;const entry=file.files?.[0],returnFocus=importFocusPending||focused(file);importFocusPending=false;
      const generation=++importGeneration;
      if(!entry){returnImportFocus(returnFocus,importButton);return;}
      if(entry.size>MAX_BYTES){report('Choose a workspace backup smaller than 8 MB.',true);file.value='';returnImportFocus(returnFocus,importButton);return;}
      let imported=false;
      try{
        const raw=await entry.text();if(disposed||generation!==importGeneration)return;
        if(writing||restoring){report('Wait for the current action before importing another backup.',true);return;}
        importWriteGeneration=generation;const result=await mutate(signal=>store.importBackupAsync?store.importBackupAsync(raw,{signal}):store.importBackup(raw),()=>{});importWriteGeneration=null;if(disposed||generation!==importGeneration)return;
        if(!result.ok){report(result.error||'The workspace backup did not pass validation. No records changed.',true);return;}
        clearUndo();details.open=true;refresh();report(result.warning||'Workspace backup imported. Choose Restore workspace to open a saved experiment.');imported=true;
      }catch(error){if(!disposed&&generation===importGeneration)report('The workspace backup could not be read. Choose an accessible JSON file.',true);}
      finally{if(!disposed&&generation===importGeneration){file.value='';returnImportFocus(returnFocus,imported&&!select.disabled?select:importButton);}}
    }
    function exportBackup(){if(disposed)return;try{options.download('expression-atlas-workspaces.json',store.exportBackup(),'application/json');report('Workspace backup exported.');}catch(error){report(error.message||'The workspace backup could not be exported.',true);}}
    function recoverOriginal(){if(disposed)return;try{const raw=store.exportRecovery();if(raw===null)return;options.download('expression-atlas-workspace-recovery.json',raw,'application/json');report('Original stored workspace data downloaded.');}catch(error){report(error.message||'The original stored data could not be downloaded.',true);}}
    const choose=()=>{if(disposed||writing||restoring)return;selectedId=select.value;refresh();};
    const openImport=()=>{if(disposed||writing||restoring)return;importGeneration++;importFocusPending=focused(importButton);file.click();};
    const cancelImport=()=>{if(disposed)return;importGeneration++;if(importWriteGeneration!==null)writeController?.abort();const returnFocus=importFocusPending||focused(file);importFocusPending=false;returnImportFocus(returnFocus,importButton);};
    const events=[[save,'click',saveCurrent],[restore,'click',restoreSelected],[remove,'click',deleteSelected],[undo,'click',undoDeletion],[select,'change',choose],[file,'change',importSelected],[file,'cancel',cancelImport],[node('[data-workspace-export]'),'click',exportBackup],[importButton,'click',openImport],[node('[data-workspace-recovery]'),'click',recoverOriginal]];
    for(const[target,event,handler]of events)target.addEventListener(event,handler);
    const reload=node('[data-workspace-reload]'),reloadClick=()=>{if(disposed||writing||restoring)return;const result=store.reload?.();if(!result?.ok){report(result?.error||'Saved workspaces could not be reloaded.',true);return;}clearUndo();refresh();report('Saved workspaces reloaded.');focusSelection();};reload.addEventListener('click',reloadClick);events.push([reload,'click',reloadClick]);
    refresh();
    const unsubscribe=store.subscribe?.(()=>refresh());
    return Object.freeze({refresh,destroy(){if(disposed)return;disposed=true;importGeneration++;writeController?.abort();unsubscribe?.();for(const[target,event,handler]of events)target.removeEventListener(event,handler);}});
  }
  return Object.freeze({markup,mount});
});
