import type {ReactNode} from 'react';
import {registrationUrl,contextLayers} from '@/data/content';
export function SectionHead({kicker,title,description}:{kicker:string;title:string;description?:string}){
 return <div className="section-heading"><span className="section-label">{kicker}</span><h2>{title}</h2>{description&&<p>{description}</p>}</div>;
}
export function Section({id,tone,children}:{id:string;tone?:'muted';children:ReactNode}){
 return <section className={'content-section'+(tone?' section-muted':'')} id={id}><div className="container">{children}</div></section>
}
export function ContextArchitecture(){
 return <figure className="architecture" aria-labelledby="arch-caption">
   <div className="arch-inputs">{['Direction','Evidence','Control'].map(role=><div className="arch-group" key={role}><div className="arch-group-title"><span className={'arch-dot '+role.toLowerCase()}/>{role}</div>{contextLayers.filter(x=>x.role===role).map(x=><div className="arch-node" key={x.title}>{x.title}</div>)}</div>)}</div>
   <div className="arch-arrow" aria-hidden="true">↓</div>
   <div className="arch-filter"><span className="micro">CURATE &amp; VALIDATE</span><strong>Relevant · Current · Authorised</strong><span>Organise the context for the task</span></div>
   <div className="arch-arrow" aria-hidden="true">↓</div>
   <div className="arch-model"><strong>AI model</strong><span>Interprets the selected context</span></div>
   <div className="arch-arrow" aria-hidden="true">↓</div>
   <div className="arch-result"><span className="green-dot"/> Response → evaluate, verify, refine</div>
   <figcaption id="arch-caption">Illustrative architecture: direction, evidence and controls are curated into the model’s active context. Permissions are enforced by the surrounding application, not by prompt text alone.</figcaption>
 </figure>
}
export function Footer(){
 return <footer className="site-footer"><div className="container footer-flex"><div><img src="/assets/jazzhq-white.svg" width={145} height={24} alt="JazzHQ"/><p>All That Jazz · Episode 04</p></div><nav aria-label="Footer navigation"><a href="#top">Back to top ↑</a><a href="#sources">Sources</a><a href="https://www.instagram.com/getjazzhq/" target="_blank" rel="noopener noreferrer">Instagram ↗</a><a href="https://www.linkedin.com/company/getjazzhq/" target="_blank" rel="noopener noreferrer">LinkedIn ↗</a><a href={registrationUrl} target="_blank" rel="noopener noreferrer">Join JazzClub ↗</a></nav></div><div className="container footer-bottom"><span>© JazzHQ 2026</span><span>Free educational resource · No personal data collected here</span></div></footer>
}
