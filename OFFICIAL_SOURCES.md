# Official technical references
Verified 25 December 2026 (primary sources opened or retrieved through official-domain documentation).
All descriptions and fictional examples are JazzHQ educational interpretations, not verbatim Anthropic material.

| Source | Verified concept |
|---|---|
| [Anthropic — Effective context engineering for AI agents](https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents) (redirected to [canonical article](https://www.anthropic.com/research/effective-context-engineering-for-ai-agents); 29 September 2025) | Prompt engineering and context engineering are complementary; curate relevant context, distinguish instructions from evidence, retrieve at useful times, manage accumulated state and evaluate. |
| [Claude Platform Docs — Context windows](https://platform.claude.com/docs/en/build-with-claude/context-windows) | Active working context is finite and includes input and output; capacities and accounting vary by model. More context does not automatically imply better results. |
| [Anthropic — Introducing Contextual Retrieval](https://www.anthropic.com/news/contextual-retrieval) (redirected to [canonical article](https://www.anthropic.com/research/contextual-retrieval); 19 September 2024) | RAG selects background knowledge from external sources before generation; retrieval relevance matters. |
| [Claude Platform Docs — Memory tool](https://platform.claude.com/docs/en/agents-and-tools/tool-use/memory-tool) | Application-controlled persistent memory can be retrieved when needed; it is not the same as an active context window. |
| [Claude Platform Docs — Mitigate jailbreaks and prompt injections](https://platform.claude.com/docs/en/test-and-evaluate/strengthen-guardrails/mitigate-jailbreaks) | Third-party content can include malicious instructions; clearly distinguish untrusted data, enforce application-side restrictions and apply layered mitigations. |

No numerical performance, token capacity, or cost claims were invented. The playground assembles fixed example fragments; it is not a model demonstration or measured improvement. The architecture is an explanatory model rather than a universal framework specification.
