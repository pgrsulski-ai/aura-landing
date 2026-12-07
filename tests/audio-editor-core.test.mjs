import test from 'node:test';import assert from 'node:assert/strict';import {editAudio,waveform} from '../creator/audio-editor-core.mjs';
const ch=[new Float32Array(8000).fill(.5)],base={start:0,end:1,gainDb:0,fadeIn:0,fadeOut:0,normalize:false};
test('trim preserves original',()=>{const r=editAudio(ch,8000,{...base,start:.25,end:.75});assert.equal(r.channels[0].length,4000);assert.equal(ch[0][0],.5);});
test('fades and gain',()=>{const r=editAudio(ch,8000,{...base,fadeIn:.25,fadeOut:.25});assert.equal(r.channels[0][0],0);assert.equal(r.channels[0][7999],0);assert.equal(r.channels[0][4000],.5);});
test('clipping and sample peak normalization',()=>{assert.equal(editAudio(ch,8000,{...base,gainDb:18}).clipped,8000);const r=editAudio(ch,8000,{...base,gainDb:18,normalize:true});assert.equal(r.clipped,0);assert.ok(Math.abs(r.peakDb+1)<.00001);});
test('invalid input',()=>{assert.throws(()=>editAudio(ch,8000,{...base,end:2}));assert.throws(()=>editAudio(ch,8000,{...base,fadeIn:.8,fadeOut:.8}));});
test('waveform',()=>assert.ok(waveform(ch,20).every(x=>x===.5)));
