import test from 'node:test';
import assert from 'node:assert/strict';
import {draft,baseline,empty,options} from '../src/lib/playground.ts';
test('empty state matches baseline',()=>{assert.deepEqual(draft(empty),{subject:null,body:baseline})});
const expected={profile:'Maya',history:'last Thursday',product:'Atlas Desk',concerns:'onboarding disruption',tone:'Thanks,',format:'20-minute conversation'};
for (const option of options) test(option.key+' individually changes draft',()=>{const r=draft({...empty,[option.key]:true});assert.notEqual(r.body,baseline);assert.ok(r.body.includes(expected[option.key]));if(option.key==='format')assert.ok(r.subject)});
test('all 64 switch combinations are deterministic and include only selected fragments',()=>{
  const outputs=new Set();
  for(let mask=0;mask<64;mask++){
    const selection=Object.fromEntries(options.map((o,i)=>[o.key,Boolean(mask&(1<<i))]));
    const output=draft(selection);assert.deepEqual(output,draft(selection));
    for(const o of options) assert.equal(output.body.includes(expected[o.key]),selection[o.key],o.key+' at '+mask);
    assert.equal(!!output.subject, selection.format);
    outputs.add(JSON.stringify(output));
  }
  assert.equal(outputs.size,64);
});
