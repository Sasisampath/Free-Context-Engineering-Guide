'use client';
import {useState} from 'react';
import {baseline,draft,empty,options,type Selection} from '@/lib/playground';
import {checklist} from '@/data/content';

export function Playground(){
 const [selected,setSelected]=useState<Selection>(empty);
 const enabled=options.filter(o=>selected[o.key]);
 const result=draft(selected);
 return <div className="playground">
  <div className="task-strip"><span className="micro">ILLUSTRATIVE TASK</span><strong>“Draft a follow-up email to a potential customer.”</strong><span className="fiction">Fictional example</span></div>
  <div className="play-grid">
    <div className="switches">
      <div className="panel-head"><div><span className="micro">AVAILABLE CONTEXT</span><h3>Add information</h3></div><button className="text-button" onClick={()=>setSelected(empty)}>Reset</button></div>
      <p className="muted small">Toggle the information you want the draft to use.</p>
      {options.map(o=><label className="switch-row" key={o.key}>
        <span><strong>{o.label}</strong><small>{o.detail}</small></span><input type="checkbox" aria-label={'Add '+o.label} checked={selected[o.key]} onChange={e=>setSelected(s=>({...s,[o.key]:e.target.checked}))}/><span className="switch-track" aria-hidden="true"/>
      </label>)}
      <button className="button button-outline add-all" onClick={()=>setSelected(Object.fromEntries(options.map(o=>[o.key,true])) as Selection)}>Add all six</button>
    </div>
    <div className="drafts">
      <article className="email baseline"><div className="email-head"><span className="status gray">BEFORE</span><span>Request only</span></div><p className="email-body">{baseline}</p></article>
      <article className="email improved" aria-live="polite"><div className="email-head"><span className="status purple">AFTER</span><span>{enabled.length} / 6 selected</span></div>{result.subject&&<p className="email-subject"><strong>Subject:</strong> {result.subject}</p>}<p className="email-body">{result.body}</p></article>
    </div>
  </div>
  <div className="play-foot"><div><strong>What changed?</strong>{enabled.length?<ul>{enabled.map(o=><li key={o.key}>{o.effect}</li>)}</ul>:<p className="muted">Add a context component to see the corresponding improvement.</p>}</div><p className="simulation"><strong>Conceptual comparison only.</strong> These are prewritten, deterministic example fragments, not live AI outputs. No information is saved or sent.</p></div>
 </div>
}
export function QualityChecklist(){
 const [checked,setChecked]=useState<boolean[]>(()=>checklist.map(()=>false));
 const count=checked.filter(Boolean).length;
 return <div className="check-panel"><div className="panel-head"><div><span className="micro">CONTEXT READINESS</span><h3>{count} <span className="muted">/ {checklist.length}</span> complete</h3></div><span className="check-percent">{Math.round(count/checklist.length*100)}%</span></div><div className="progress" role="progressbar" aria-label="Context checklist completion" aria-valuemin={0} aria-valuemax={checklist.length} aria-valuenow={count}><span style={{width:count/checklist.length*100+'%'}}/></div>{checklist.map(([title,desc],i)=><label className="check-row" key={title}><input type="checkbox" checked={checked[i]} onChange={e=>setChecked(a=>a.map((v,j)=>j===i?e.target.checked:v))}/><span><strong>{title}</strong><small>{desc}</small></span></label>)}<div className="check-foot"><span>{count===checklist.length?'Ready for a controlled evaluation.':'Selections reset when you refresh.'}</span><button className="text-button" onClick={()=>setChecked(checklist.map(()=>false))}>Reset checklist</button></div></div>
}
