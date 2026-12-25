export const options = [
 {key:'profile', label:'Customer profile', detail:'Maya, operations lead at fictional Northstar Retail.', effect:'Addresses the right person and business role.'},
 {key:'history', label:'Previous conversation', detail:'They discussed consolidating support requests last Thursday.', effect:'Connects the follow-up to the prior discussion.'},
 {key:'product', label:'Product information', detail:'Fictional Atlas Desk offers a shared inbox and searchable help articles.', effect:'Adds specific, approved product capabilities.'},
 {key:'concerns', label:'Customer concerns', detail:'Their team is worried about onboarding disruption.', effect:'Acknowledges a real concern without promising an outcome.'},
 {key:'tone', label:'Brand tone', detail:'Warm, direct, helpful and free of sales jargon.', effect:'Changes the wording to a more human, direct style.'},
 {key:'format', label:'Output requirements', detail:'Subject line, concise paragraphs and one clear next step.', effect:'Turns the draft into a structured, actionable email.'},
] as const;
export type Key=typeof options[number]['key'];
export type Selection=Record<Key,boolean>;
export const empty: Selection = {profile:false,history:false,product:false,concerns:false,tone:false,format:false};
export const baseline = 'Hello,\n\nI wanted to follow up and see if you had any questions about our solution. I would be happy to provide more information.\n\nLet me know if you would like to discuss further.\n\nBest regards,\nThe sales team';
/** Fixed, fictional strings only. Every combination is deterministic; there is no AI generation. */
export function draft(s:Selection){
 if(!Object.values(s).some(Boolean)) return {subject:null,body:baseline};
 const greeting=s.profile?'Hi Maya,':s.tone?'Hi there,':'Hello,';
 const opener=s.history?(s.profile?'Thanks for our conversation last Thursday about consolidating support requests at Northstar Retail.':'Thanks for our conversation last Thursday about consolidating support requests.'):s.tone?'Thanks for taking a look at what we offer.':s.profile?'I wanted to follow up with you and the Northstar Retail team.':'I wanted to follow up about our solution.';
 const details=s.product?'Atlas Desk brings incoming requests into one shared inbox and offers searchable help articles.':'';
 const concern=s.concerns?'I understand that avoiding onboarding disruption matters. We can discuss what a gradual rollout might look like, without assuming a timeline.':'';
 const next=s.format?'Would you be open to a 20-minute conversation next week to discuss next steps?':s.tone?'Happy to talk through the next step whenever it suits you.':'Let me know if you would like to discuss further.';
 return {subject:s.format?(s.history?'Following up on our support conversation':'A quick follow-up'):null,body:[greeting,opener,details,concern,next,(s.tone?'Thanks,':'Best regards,')+'\nThe sales team'].filter(Boolean).join('\n\n')};
}
