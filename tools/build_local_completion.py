#!/usr/bin/env python3
"""Compile offline-authored guided lesson records; never fetch or execute content.

The frozen plan identifies134unstarted subjects and58preparation-only subjects. Worked examples
are human-review drafts. Stage fixtures validate navigation, not mathematical truth.
"""
from __future__ import annotations

import argparse
import csv
import io
import json
from pathlib import Path
import re

ROOT = Path(__file__).resolve().parents[1]
DATASETS = ('local-math-completion', 'local-systems-completion', 'local-physical-completion', 'local-math-preparation-completion', 'local-systems-preparation-completion', 'local-physical-preparation-completion')
DOMAIN_BRANCH = {
    'notation': 'mathematical-language', 'numbers': 'number-theory',
    'algebra': 'algebra', 'geometry': 'geometry', 'analysis': 'analysis',
    'discrete': 'discrete-mathematics', 'logic': 'logic', 'order': 'order-theory',
    'probability':'probability', 'statistics': 'statistics', 'design': 'experimental-design',
    'information': 'information', 'computation': 'computation',
    'dynamics': 'dynamics', 'neuroscience': 'computational-neuroscience',
    'thermodynamics': 'thermodynamics', 'physics': 'physics', 'history': 'history',
}


def read(path):
    return json.loads(path.read_text(encoding='utf-8-sig'))


def json_text(value):
    return json.dumps(value, ensure_ascii=False, indent=2) + '\n'


def script(name, value):
    payload = json.dumps(value, ensure_ascii=False, separators=(',', ':'))
    # Keep large authoring records as data so startup need not compile
    # thousands of nested JavaScript object literals.
    payload = json.dumps(payload, ensure_ascii=False)
    for char, escaped in [('&', '\\u0026'), ('<', '\\u003c'), ('>', '\\u003e'),
                          ('\u2028', '\\u2028'), ('\u2029', '\\u2029')]:
        payload = payload.replace(char, escaped)
    return ('/* Generated from offline local-completion authoring records. */\n'
            '(function(root){\n\'use strict\';\nconst data=JSON.parse(' + payload + ');\n'
            "if(typeof module==='object'&&module.exports)module.exports=data;\n"
            'root.' + name + '=data;\n})(typeof globalThis!==\'undefined\'?globalThis:this);\n')


def load_records(root=ROOT):
    plan = read(root/'content/planning/local-completion-plan.json')['ids']
    records = [r for name in DATASETS for r in read(root/'content/planning'/(name+'.json'))['records']]
    ids = [r['id'] for r in records]
    if len(ids) != len(set(ids)) or set(ids) != set(plan):
        raise ValueError('Guided authoring must cover the frozen plan exactly once.')
    result = {r['id']: r for r in records}
    for r in records:
        slug = r['id']
        if not re.fullmatch('[a-z0-9-]+', slug) or r['domain'] not in DOMAIN_BRANCH:
            raise ValueError('Unsafe subject identity: '+slug)
        for field in ('title', 'question', 'meaning', 'setting', 'formal', 'limits', 'sourceNote'):
            if not isinstance(r[field], str) or not r[field].strip():
                raise ValueError(slug+': missing '+field)
        if len(r['explanation']) != 3 or len(r['examples']) != 5 or not r['conditions']:
            raise ValueError(slug+': three stages, five examples and conditions required')
        if len({e['title'] for e in r['examples']}) != 5:
            raise ValueError(slug+': examples need distinct titles')
        for e in r['examples']:
            if len(e['steps']) < 2 or not e['result'] or not e['interpretation']:
                raise ValueError(slug+': incomplete worked example')
        nodes = r['diagram']['nodes']
        node_ids = {n['id'] for n in nodes}
        if not 3 <= len(nodes) <= 6 or len(node_ids) != len(nodes) or not r['diagram']['edges']:
            raise ValueError(slug+': declare three to six unique diagram nodes and edges')
        for edge in r['diagram']['edges']:
            if edge['from'] not in node_ids or edge['to'] not in node_ids or not edge['label']:
                raise ValueError(slug+': invalid diagram edge')
        if not 3 <= len(r['definitions']) <= 6:
            raise ValueError(slug+': author three to six local definitions')
    return [result[slug] for slug in plan]


def card(r, known):
    slug = r['id']
    source = 'source:local-completion:'+slug
    symbols = r['symbols']
    prerequisites = list(dict.fromkeys(r['prerequisites']))
    if slug in prerequisites or not set(prerequisites) <= known:
        raise ValueError(slug+': unknown or self prerequisite '+str(set(prerequisites)-known))
    examples = []
    for i, e in enumerate(r['examples'], 1):
        examples.append({
            'id': f'math:example:{slug}:case-{i}', 'title': e['title'],
            'role': 'original_guided_example', 'question': e.get('question', e['title']), 'setting': r['setting'],
            'assumptions': ['Use exactly the stated case givens: '+e['inputs']], 'inputs': {'description': e['inputs']},
            'steps': [dict(index=j, **step) for j, step in enumerate(e['steps'], 1)],
            'result': {'conclusion': e['result']}, 'interpretation': e['interpretation'],
            'independent_check': {'method': 'Pending independent mathematical review. The stated steps are an original author derivation, not an independent oracle.', 'expected': e['result']},
            'limits': r['limits'], 'preset': None,
            'provenance': {'kind': 'original worked derivation', 'mathematical_review': 'offline author-derived; independent verification pending', 'external_source_refs': []},
            'conditions_to_check': r['conditions'],
        })
    scope = 'scope:'+slug
    return {
        'schema_version': '0.1.0', 'id': 'math:concept:'+slug, 'slug': slug, 'type': 'concept',
        'title': r['title'], 'revision': '0.1.0-draft', 'publication_status': 'draft',
        'updated': '2026-11-10T00:00:00Z',
        'review': {'mathematics': 'Original offline guided introduction; independent review pending.', 'history': 'No online research or priority verification performed.', 'interaction': 'Guided-stage navigation; not an executable quantitative model of the subject.'},
        'source_policy': 'Local author-derived definitions, scenarios and examples. The user-supplied inventory guides scope; exact-edition book mapping and independent source verification remain open.',
        'aliases': [slug.replace('-', ' ')], 'branches': [DOMAIN_BRANCH[r['domain']]],
        'expressive_job': ['describe', 'relate', 'reason'], 'purpose': r['question'], 'meaning': r['meaning'],
        'prerequisites': {'required': [], 'helpful': ['math:concept:'+p for p in prerequisites], 'depth': []},
        'definition': {'setting': r['setting'], 'formal_latex': r['formal'], 'signature': {s['token']: s['meaning'] for s in symbols}, 'conditions': r['conditions'], 'domain_notes': r['limits'], 'proof_status': 'Definition-level or bounded worked derivation; general theorems are not established by finite examples.', 'source_refs': [source]},
        'grammar': {'pronunciation': r['title'], 'expression_latex': r['formal'], 'formation_rule': r['meaning'], 'precedence': 'Read the declared symbols and grouping under the conditions shown for this guide.', 'symbols': [{'token': s['token'], 'role': s['meaning'], 'type': 'Scoped notation reader; not a live numerical binding'} for s in symbols],
            'ast': {'id': 'ast:'+slug+':expression', 'root': 'n:relation', 'nodes': [{'id': 'n:relation', 'kind': 'functionRef', 'type': 'Declarative concept relation; not an executable expression tree', 'ref': r['formal'], 'scope_ref': scope}], 'scopes': [{'id': scope, 'kind': 'guidedConcept', 'domain_condition': ' '.join(r['conditions'])}]},
            'parse_errors': [{'input': 'Read the finite example as a proof of the general theory', 'status': 'scope error', 'reason': r['limits']}],
            'ast_coverage': 'A declarative relation reference. No claim of executable parsing or numerical symbol binding.', 'output_symbol_bindings': {}},
        'history': {'status': 'source_gap', 'claims': [], 'research_tasks': ['Verify primary sources and exact-edition coverage before adding history or priority assertions.'], 'reader_text': r['sourceNote']},
        'properties': [{'claim': s['text'], 'status': 'author-derived guided explanation; review pending', 'conditions': ' '.join(r['conditions']), 'derivation': s['formula']} for s in r['explanation']],
        'examples': examples, 'glossary': r['definitions'],
        'representations': [{'kind': 'worked-path', 'description': 'Three connected reasoning stages share the story and formulas. Stage selection changes emphasis only.'}, {'kind': 'relationship-map', 'description': 'A labeled relationship diagram; position and box size are layout, not measurements.'}],
        'connections': [{'target': 'math:concept:'+p, 'type': 'uses', 'conditions': 'Read each linked card under its own definitions and conditions.', 'reason': 'This guide uses language or structure explained in the linked card.', 'target_status': 'available', 'evidence_status': 'editorial mathematical connection; independent review pending', 'source_refs': []} for p in prerequisites],
        'interactive': {'component_id': 'component:'+slug, 'renderer_id': slug+'-visual-model', 'renderer_version': '1', 'model_id': slug+'-visual-model', 'model_revision': '1', 'expression_id': 'ast:'+slug+':expression', 'interaction_status': 'implemented', 'mode': 'guided',
            'description': 'Guided explanation and relationship map. Choose one of five worked examples and a reasoning stage. These controls do not numerically vary a mathematical quantity.',
            'controls': [{'id': 'stage', 'type': 'number', 'default': 1, 'min': 1, 'max': 3, 'step': 1}, {'id':'example','type':'enum','default':'case-1','values':['case-'+str(i) for i in range(1,6)],'value_labels':{'case-'+str(i):e['title'] for i,e in enumerate(r['examples'],1)}}],
            'expected_cases': [{'input': {'stage':x,'example':'case-1'},'status':'valid','output':x} for x in (1,2,3)] + [{'input':{'stage':2,'example':'case-'+str(i)},'status':'valid','output':2} for i in range(2,6)] + [{'input':{'stage':x,'example':'case-1'},'status':'invalid_parameters'} for x in (0,4,1.5,True,None)] + [{'input':{'stage':1,'example':x},'status':'invalid_parameters'} for x in ('case-0',None,True)],
            'invariants': ['The three stages change emphasis without changing the mathematical claim.', 'Output is lesson progress, not a mathematical result.'], 'limits': [r['limits'], 'Navigation fixtures do not independently verify the mathematics of worked examples.'],
            'fallback': 'Read the story, formulas, five worked examples and labeled relationship list without animation.',
            'snapshot_fields': ['card_id', 'card_revision', 'component_id', 'model_revision', 'renderer_version', 'parameters', 'result_status', 'result', 'note']},
        'prompts': [{'prompt': r['question'], 'answer': r['meaning']}, {'prompt': 'What does the stage control change?', 'answer': 'Only which explanation is emphasized. It is navigation, not a mathematical measurement.'}],
        'applications': [{'context': e['title'], 'mapping': e['interpretation'], 'limitations': r['limits'], 'evidence_kind': 'constructed_example', 'example_ref': e['id']} for e in examples[:2]],
        'source_refs': [source], 'review_gaps': ['Independent mathematical and pedagogical review remains pending.', 'Offline work does not verify historical claims or exact-edition book attribution.', 'Browser, phone and assistive-technology review remains open.'],
        'change_log': ['Local-only roadmap completion: original guided introduction, worked examples and searchable scoped notation.'],
    }


def outputs(root=ROOT):
    records = load_records(root)
    owners = {r['id']: name for name in DATASETS for r in read(root/'content/planning'/(name+'.json'))['records']}
    known = {p.stem for p in (root/'content/cards').glob('*.json')} | {r['id'] for r in records}
    out = {}
    for r in records:
        out['content/cards/'+r['id']+'.json'] = json_text(card(r, known))
    runtime_fields = ('id', 'title', 'question', 'meaning', 'setting', 'formal', 'conditions', 'explanation', 'diagram', 'limits', 'examples')
    out['src/local-completion-data.js'] = script('AtlasLocalCompletionData', {'formatVersion': 1, 'records': [{k: r[k] for k in runtime_fields} for r in records]})
    out['content/planning/local-completion-integration.json'] = json_text({'slugs': [r['id'] for r in records], 'bindings': {r['id']: {s['token']: [] for s in card(r, known)['grammar']['symbols']} for r in records}, 'ports': {r['id']: [{'direction': d, 'key': k, 'label': 'Explanation stage', 'type': 'lesson-progress', 'unit': 'stage', 'description': 'Navigation state only; never a mathematical or physical model quantity.'} for d, k in [('input', 'stage'), ('output', 'output')]] for r in records}})
    entries, sources = [], {}
    categories = {'notation': 'language', 'numbers': 'operations', 'algebra': 'functions', 'geometry': 'geometry', 'analysis': 'calculus', 'discrete': 'discrete', 'logic': 'sets', 'order': 'sets', 'probability':'chance', 'statistics': 'chance', 'design': 'chance', 'information': 'discrete', 'computation': 'discrete', 'dynamics': 'dynamics', 'neuroscience': 'linear', 'thermodynamics': 'functions', 'physics': 'geometry', 'history': 'language'}
    for r in records:
        slug = r['id']; source_key = 'local_completion_'+slug.replace('-', '_')
        sources[source_key] = {'title': 'Original offline authoring: '+r['title'], 'url': '', 'note': r['sourceNote'], 'kind':'original-offline', 'verification':'unverified-offline', 'locator':'content/planning/'+owners[slug]+'.json#'+slug}
        base = {'category': categories[r['domain']], 'aliases': [], 'wordMatches': [], 'sourceKeys': [source_key], 'grammarCards': [slug], 'formulaCards': [slug], 'definitionCards': [slug], 'relatedIds': []}
        entries.append(dict(base, id='local-concept-'+slug, title=r['title'], symbols=[], tokens=[], aliases=[slug.replace('-', ' ')], wordMatches=[r['title']], definition=r['meaning'], example=r['examples'][0]['result'], readAs=r['title']))
        for i, s in enumerate(r['symbols']):
            tokens = list(dict.fromkeys([s['token'], *s.get('aliases', [])]))
            call = re.match(r'([^\W\d]\w*)\(', s['token'])
            heads = [call.group(1)] if call else [s['token']] if s.get('callable') and re.fullmatch(r'[^\W\d]\w*', s['token']) else []
            entries.append(dict(base, id=f'local-symbol-{slug}-{i+1}', title=s['meaning'], symbols=[s['token']], tokens=tokens, lookupAliases=tokens[1:], mathSymbols=tokens, callableHeads=heads, definition=s['meaning']+' In this guide: '+r['meaning'], example=r['formal'], readAs=s['meaning']))
        for d in r['definitions']:
            entries.append(dict(base, id=d['id'], title=d['title'], symbols=d.get('symbols', []), tokens=d.get('symbols', []), mathSymbols=d.get('symbols', []), wordMatches=[d['title']], definition=d['definition'], example=d['example'], readAs=d['title']))
    sources['local_guide_navigation'] = {'title': 'Guided lesson navigation contract', 'url': '', 'note': 'A local interface convention, not mathematical notation or source evidence.', 'kind':'original-offline','verification':'unverified-offline','locator':'src/local-completion.js'}
    sources['local_guide_notation'] = {'title': 'Original offline notation explanations', 'url': '', 'note': 'Locally authored contextual readers. Independent source and teaching review remains open.', 'kind':'original-offline','verification':'unverified-offline','locator':'content/planning/local-notation-readers.json'}
    for original in read(root/'content/planning/local-notation-readers.json')['entries']:
        entry = dict(original)
        domains = entry.pop('domains', None)
        entry.update(sourceKeys=['local_guide_notation'], aliases=[], wordMatches=[], relatedIds=[], grammarCards=[r['id'] for r in records if not domains or r['domain'] in domains], formulaCards=[r['id'] for r in records if not domains or r['domain'] in domains], lookupAliases=entry['tokens'], mathSymbols=entry['tokens'])
        entries.append(entry)
    entries.append({'id': 'local-explanation-stage', 'title': 'Explanation stage: navigation only', 'category': 'units', 'symbols': ['stage'], 'tokens': ['stage'], 'mathSymbols': [], 'notationKinds': ['unit'], 'aliases': [], 'wordMatches': [], 'sourceKeys': ['local_guide_navigation'], 'grammarCards': [r['id'] for r in records], 'formulaCards': [r['id'] for r in records], 'relatedIds': [], 'definition': 'A discrete navigation position in a three-stage guided introduction. This interface value is not a mathematical or physical quantity and never substitutes for the result of an example.', 'example': 'Stage two emphasizes the middle reasoning step; it does not change any mathematical inputs.', 'readAs': 'explanation stage'})
    if len({e['id'] for e in entries}) != len(entries):
        raise ValueError('Duplicate authored local definition ID')
    out['src/local-completion-terms.js'] = script('AtlasLocalCompletionTerms', {'entries': entries, 'sources': sources})
    # Preserve every other crosswalk/source/coverage row. These explicit records
    # change only the frozen remaining-card scope, never supplied book evidence.
    crosswalk = read(root/'content/planning/eight-book-crosswalk.json')
    by_id = {r['id']: r for r in records}
    for link in crosswalk['links']:
        if link['concept_id'] in by_id:
            r = by_id[link['concept_id']]
            link.update(status='draft-introduction', cards=[r['id']], scope_note='Original offline guided introduction with five worked examples. '+r['limits']+' Independent mathematics, sources and teaching review remain pending; the stage control is navigation only.')
    out['content/planning/eight-book-crosswalk.json'] = json_text(crosswalk)
    registry = read(root/'content/sources.json')
    registry['sources'] = [s for s in registry['sources'] if not s['id'].startswith('source:local-completion:')]
    owners = {r['id']: name for name in DATASETS for r in read(root/'content/planning'/(name+'.json'))['records']}
    for r in records:
        registry['sources'].append({'id': 'source:local-completion:'+r['id'], 'title': 'Original offline authoring: '+r['title'], 'url': '', 'kind': 'original-derivation', 'locator': 'content/planning/'+owners[r['id']]+'.json · '+r['id'], 'verification': r['sourceNote'], 'rights': 'Original scenarios, worked derivations and code-native diagrams. No external illustration or exercise reproduced.'})
    out['content/sources.json'] = json_text(registry)
    with (root/'content/coverage.csv').open(encoding='utf-8', newline='') as stream:
        reader = csv.DictReader(stream)
        fields, rows = reader.fieldnames, list(reader)
    coverage = {row['id']: row for row in rows}
    for r in records:
        row = {'id': 'math:concept:'+r['id'], 'title': r['title'], 'domain': r['domain'], 'status': 'draft', 'wave': 'local-roadmap-completion', 'math_review': 'pending independent review', 'history_review': 'offline source gap', 'interactive_status': 'guided introduction'}
        if row['id'] in coverage:
            coverage[row['id']].update(row)
        else:
            rows.append(row)
    stream = io.StringIO(newline='')
    writer = csv.DictWriter(stream, fieldnames=fields, lineterminator='\n')
    writer.writeheader()
    writer.writerows(rows)
    out['content/coverage.csv'] = stream.getvalue()
    return out


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--check', action='store_true')
    args = parser.parse_args()
    result = outputs()
    stale = []
    for name, text in result.items():
        path = ROOT/name
        if args.check:
            if not path.exists() or path.read_text(encoding='utf-8') != text:
                stale.append(name)
        else:
            path.parent.mkdir(parents=True, exist_ok=True)
            path.write_text(text, encoding='utf-8', newline='\n')
    if stale:
        raise SystemExit('Stale guided authoring projections: '+', '.join(stale))
    print(json.dumps({'guided_cards': len(load_records()), 'projected_files': len(result), 'check': args.check}))


if __name__ == '__main__':
    main()
