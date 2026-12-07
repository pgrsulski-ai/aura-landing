import test from 'node:test';
import assert from 'node:assert/strict';
import {matchesTool,loadFavorites} from '../creator/directory-core.mjs';
const a={id:'a',group:'audio',text:'Audio waveform PCM'};
test('multiword search is case insensitive',()=>{assert.equal(matchesTool(a,'PCM audio','all',false,new Set()),true);assert.equal(matchesTool(a,'PCM missing','all',false,new Set()),false);});
test('category and favorites combine',()=>{assert.equal(matchesTool(a,'','music',false,new Set()),false);assert.equal(matchesTool(a,'','all',true,new Set()),false);assert.equal(matchesTool(a,'','audio',true,new Set(['a'])),true);});
test('malformed storage and unknown IDs are safe',()=>{assert.equal(loadFavorites('{',new Set(['a'])).size,0);assert.deepEqual([...loadFavorites('["a","a","b",5]',new Set(['a']))],['a']);});
