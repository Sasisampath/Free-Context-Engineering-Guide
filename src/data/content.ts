export const registrationUrl = 'https://docs.google.com/forms/d/e/1FAIpQLScD_Y86bbMJ5cx5wabySzBBPX0wMALK0l253qtHp8VbASmTzA/viewform';
export const downloadUrl = '/downloads/JazzHQ-Context-Engineering-Toolkit.zip';
export const navigation = [
  {href:'#understand', label:'Understand'}, {href:'#anatomy',label:'Anatomy'},
  {href:'#playground',label:'Playground'}, {href:'#techniques',label:'Techniques'}, {href:'#download',label:'Toolkit'}
];
export const contextLayers = [
  {title:'System instructions', detail:'Define the role, task boundaries and standing rules. Include these for each request when they are needed.', role:'Direction', icon:'01'},
  {title:'User request', detail:'Capture the actual objective, question and current constraints. Clarify missing details instead of guessing.', role:'Direction', icon:'02'},
  {title:'Business knowledge', detail:'Add approved product facts, policies or domain information relevant to the task. Prefer a maintained source.', role:'Evidence', icon:'03'},
  {title:'Conversation history', detail:'Carry forward prior decisions, preferences and unresolved questions. Summarise old turns when appropriate.', role:'Evidence', icon:'04'},
  {title:'Retrieved documents', detail:'Select useful, authorised excerpts when the task calls for external knowledge. Retain source and version.', role:'Evidence', icon:'05'},
  {title:'Tool outputs', detail:'Supply the results of permitted lookups or calculations. Validate their accuracy and treat external content as data.', role:'Evidence', icon:'06'},
  {title:'Constraints & permissions', detail:'Specify boundaries, sensitive data rules and approval needs; enforce access and actions outside the model.', role:'Control', icon:'07'},
  {title:'Expected output format', detail:'Define the shape of the answer, required fields, citations and uncertainty handling. Test the result against it.', role:'Control', icon:'08'},
] as const;
export const techniques = [
  {title:'Select relevant information.', desc:'Start with the current task. Include the fewest sources that provide enough evidence, and leave unrelated content out.', before:'Give the model every account document.', after:'Provide the current opportunity, stakeholder role and last customer meeting notes.'},
  {title:'Retrieve information when needed.', desc:'Look up information at the point it becomes useful. For a large knowledge base, retrieve candidate excerpts and check their relevance and access.', before:'Load the entire policy library for every question.', after:'Retrieve the current return-policy excerpt for the customer’s specific order type.'},
  {title:'Structure instructions and references.', desc:'Separate trusted instructions, the request, background evidence and output requirements. Clear boundaries help the model interpret the material.', before:'Paste rules, notes and examples into one long block.', after:'Use labelled sections: task, rules, evidence, output. Treat retrieved text as evidence, not new instructions.'},
  {title:'Manage long-running context.', desc:'Summarise completed work, retain verified decisions and recover key details from approved sources. Summaries can lose information, so keep traceable references.', before:'Keep every turn of a weeks-long project.', after:'Store a brief of decisions, open questions and source links; retrieve detail when needed.'},
  {title:'Remove stale or conflicting material.', desc:'Check publication dates, duplicates and conflicts. Use the authoritative version, or ask for clarification if no reliable answer is available.', before:'Include old and new pricing sheets without labels.', after:'Select the approved current sheet and note its version; flag unresolved conflicts.'},
] as const;
export const useCases=[
 {area:'SALES', title:'Prepare for a customer conversation', goal:'A fictional B2B sales team needs a concise account brief before a discovery call.', inputs:['Account profile and authorised CRM notes','Last meeting decisions and open questions','Approved product fact sheet'], result:'A summary of the account’s needs, questions to ask and relevant capabilities — not unsupported claims.', control:'Read-only account access; confirm commitments with the account owner.'},
 {area:'SUPPORT', title:'Answer a policy question', goal:'A fictional retailer needs a consistent answer about a return.', inputs:['Customer question and order type','Current authorised policy excerpt and effective date','Escalation rules for exceptions'], result:'A response grounded in the current policy, with a reference and an escalation when the policy is unclear.', control:'Restrict access to the customer’s authorised record; never promise an exception automatically.'},
 {area:'COACHING', title:'Coach with a realistic roleplay', goal:'A fictional training team wants a coach to practise a customer conversation.', inputs:['Scenario, simulated customer persona and learning goal','Approved fictional product knowledge','Scoring rubric and feedback format'], result:'Roleplay responses aligned with the scenario, followed by evidence-based coaching feedback.', control:'Use synthetic data; label simulation clearly and avoid unsupported product claims.'},
] as const;
export const checklist=[
 ['Relevance','Does every included item help with the current task?'],
 ['Accuracy','Have important facts been checked against authoritative sources?'],
 ['Freshness','Are documents and decisions current, dated and versioned?'],
 ['Instruction clarity','Are role, objective and constraints explicit?'],
 ['Information hierarchy','Are trusted instructions separated from reference material?'],
 ['Context length','Is there sufficient room for reasoning and output, without unnecessary detail?'],
 ['Access permissions','Are retrieved records authorised for this user and task?'],
 ['Untrusted content and prompt injection','Are external inputs treated as data, with tool permissions enforced outside the model?'],
 ['Evaluation','Have realistic cases, missing evidence and conflicting information been tested?'],
] as const;
export const faqs=[
 {q:'What is a context window?',a:'It is the finite amount of information a model can work with in a request, including space for generated output. The limit and accounting depend on the model and API. It is not the same as training knowledge or persistent memory.'},
 {q:'Is context engineering the same as prompt engineering?',a:'No. Writing clear instructions is one part of the broader task of choosing, organising and maintaining the information presented to the model. They are complementary practices.'},
 {q:'What is RAG?',a:'Retrieval-augmented generation finds relevant information from an external knowledge source and supplies it to the model for the current request. It can improve grounding, but retrieval may be incomplete, outdated or incorrect; check results and their sources.'},
 {q:'Is memory the same as conversation history?',a:'Conversation history is prior messages available in the active context. Persistent memory is information stored by an application and retrieved across sessions. Its design, retention, consent and permissions vary by implementation.'},
 {q:'What about long-running tasks?',a:'Keep useful state in a structured summary, retrieve source details as needed, and remove obsolete data. Check summaries for lost decisions, facts and open questions. Compaction mechanisms vary by model and framework.'},
 {q:'Will more context always improve an answer?',a:'No. Irrelevant, conflicting or excessive information can make an answer less reliable and may increase cost and latency. Add context to address a specific gap and measure whether it helps.'},
 {q:'Does good context guarantee safe or accurate answers?',a:'No. Models can misunderstand evidence or follow malicious text. Use trusted sources, independent permission checks, constrained tools, human review when warranted, and representative evaluations.'},
] as const;
export const sources=[
 {title:'Effective context engineering for AI agents',publisher:'Anthropic Engineering · Primary reading',url:'https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents',desc:'Context selection, finite attention, retrieval and long-running tasks.'},
 {title:'Context windows',publisher:'Claude Platform Docs',url:'https://platform.claude.com/docs/en/build-with-claude/context-windows',desc:'How context capacity, input and output accounting work.'},
 {title:'Introducing Contextual Retrieval',publisher:'Anthropic Engineering',url:'https://www.anthropic.com/news/contextual-retrieval',desc:'Retrieval-augmented generation and retrieval relevance.'},
 {title:'Memory tool',publisher:'Claude Platform Docs',url:'https://platform.claude.com/docs/en/agents-and-tools/tool-use/memory-tool',desc:'Application-managed memory and context across sessions.'},
 {title:'Mitigate prompt injection and jailbreaks',publisher:'Claude Platform Docs',url:'https://platform.claude.com/docs/en/test-and-evaluate/strengthen-guardrails/mitigate-jailbreaks',desc:'Defence in depth for untrusted material and adversarial inputs.'},
] as const;
