/* Derive web family membership from the installed modules in source order.
   Only the project's classic scripts run here. Lesson content is data. */
'use strict';
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

function providerIndex(files, slugs) {
  const context = vm.createContext({});
  const result = {};
  for (const file of files) {
    if (!/^[a-z0-9-]+\.js$/.test(file)) throw new Error('Invalid source name ' + file);
    const previous = new Set(Object.keys(context));
    const code = fs.readFileSync(path.join(__dirname, '../src', file), 'utf8');
    vm.runInContext(code, context, { filename: file });
    const added = Object.keys(context).filter(key => !previous.has(key));
    if (added.length !== 1) continue;
    const name = added[0];
    const api = context[name];
    if (!api || !/^Atlas\w+$/.test(name) || !Object.isFrozen(api)) continue;
    const story = file.endsWith('-stories.js');
    const preview = file.endsWith('-previews.js');
    const model = api.has && api.specs && api.evaluate && !api.isDiscovery;
    if (!story && !preview && !model) continue;
    const members = story ? api.all().map(item => item.slug) : slugs.filter(slug => api.has(slug));
    if (!members.length || members.some(slug => !slugs.includes(slug))) {
      throw new Error('Unknown family membership in ' + file);
    }
    result[file] = { name, keys: Object.keys(api), members };
  }
  return result;
}
module.exports = providerIndex;
if (require.main === module) {
  const { files, slugs } = JSON.parse(fs.readFileSync(0, 'utf8'));
  process.stdout.write(JSON.stringify(providerIndex(files, slugs)));
}
