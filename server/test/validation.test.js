import test from 'node:test';import assert from 'node:assert/strict';import {validateReading} from '../src/validation.js';
const base={value:105,slot:'morning',date:'2026-12-24'};
test('accepts a valid reading',()=>assert.equal(validateReading(base,'2026-12-24').ok,true));
test('rejects values below 40 and above 600',()=>{assert.equal(validateReading({...base,value:39},'2026-12-24').ok,false);assert.equal(validateReading({...base,value:601},'2026-12-24').ok,false)});
test('rejects fractional values and unknown slots',()=>{assert.equal(validateReading({...base,value:100.5},'2026-12-24').ok,false);assert.equal(validateReading({...base,slot:'bedtime'},'2026-12-24').ok,false)});
test('rejects future dates and malformed dates',()=>{assert.equal(validateReading({...base,date:'2026-12-25'},'2026-12-24').ok,false);assert.equal(validateReading({...base,date:'2026-02-31'},'2026-12-24').ok,false)});
