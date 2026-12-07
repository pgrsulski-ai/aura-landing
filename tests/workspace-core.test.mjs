import test from 'node:test';import assert from 'node:assert/strict';import {normalizeProject,parseWorkspace,filterProjects} from '../creator/workspace-core.mjs';
const p={id:'a',title:' Folk song ',genre:'Folk',status:'idea',date:'2026-12-07',prompt:'drums'};
test('normalization and backup round trip',()=>{const x=normalizeProject(p);assert.equal(x.title,'Folk song');assert.deepEqual(parseWorkspace(JSON.stringify({version:1,projects:[x]})),[x]);});
test('reject invalid records and duplicate IDs',()=>{assert.throws(()=>normalizeProject({...p,date:'2026-02-31'}));assert.throws(()=>normalizeProject({...p,title:' '}));assert.throws(()=>parseWorkspace(JSON.stringify({version:1,projects:[p,p]})));assert.throws(()=>parseWorkspace('{"version":2,"projects":[]}'));});
test('search and stage filtering',()=>{assert.equal(filterProjects([normalizeProject(p)],'FOLK drums','all').length,1);assert.equal(filterProjects([normalizeProject(p)],'','released').length,0);});
