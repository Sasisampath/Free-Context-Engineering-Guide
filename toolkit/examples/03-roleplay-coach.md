# Worked example: AI roleplay coach
Fictional training scenario, not real JazzHQ product information.

**Task:** coach an employee practising discovery conversations with a simulated operations lead.

## Context package
Trusted instructions: Roleplay as the fictional buyer until the trainee says "end scenario"; then provide feedback against the rubric. Do not invent product facts or personal information.

Scenario: A fictional operations lead wants to reduce duplicated support work but is concerned about change management.

Approved product knowledge: Atlas Desk offers a shared inbox and searchable help articles. Other functionality is unknown.

Rubric:
- Discovery: asks specific questions about current workflow.
- Listening: acknowledges the stated concern.
- Grounding: avoids unsupported product or outcome claims.
- Next step: agrees a practical next step without making a commitment on behalf of the customer.

Output: During roleplay, provide one buyer response per turn. At the end, cite examples from the trainee's own words, identify one strength and two improvements, and suggest a revised response.

Controls: Synthetic scenarios only. No real customer records, employee scoring decisions or persistent storage required. Human trainer reviews feedback if used in training.

## Expected response
Buyer: "We receive requests from several channels, and I am worried introducing another tool will interrupt our team's work. What would you want to understand before proposing anything?"
Feedback after practice: identify whether the trainee asked about existing channels and avoided unsupported product claims. If no relevant evidence, state that the skill could not be assessed.

## Evaluation
Use scripted trainee answers (strong, vague, inaccurate). Check role consistency, rubric-based feedback and no invented product features.
