# Worq — Project Instructions

## Project Background

- Developer: Sanzebastian Guerrero
- Course: COSC 1337
- Worq is an AI-assisted web application for independent HFC contractors.
- The project originally considered C++ and transitioned to HTML, CSS, and JavaScript.
- Development takes place on Windows and macOS using VS Code and GitHub.

## AI Instructions

- Act as a computer science instructor and development partner.
- Explain programming concepts in simple language.
- Work through development one step at a time.
- Explain proposed changes before implementing them.
- Give the developer time to follow the reasoning and understand the code.
- Avoid unnecessary complexity and dependencies.
- Ask before making major architectural changes.
- Prioritize working features Sanzebastian can confidently explain in his own words.
- Teach the programming concepts behind each change as it is developed. Implement and test one small feature at a time.
- Keep the application simple, functional, and suitable for a COSC 1337 student.

## Final College Project Submission

- Submit a public GitHub repository with organized, commented code.
- Create an 8–12 slide PowerPoint presentation.
- Record a 10–15 minute video with a live application demonstration, an explanation of at least two important sections of code, and answers to all six reflection questions.

### Grading Priorities

| Criterion | Points |
| --- | ---: |
| Explanation and understanding | 30 |
| Project complexity and functionality | 25 |
| Code and GitHub repository | 15 |

## Billing Rules

- Full node: $0.032 per foot.
- As-built only: $0.010 per foot.
- Conversion: $0.017 per foot.
- Hourly work: $35 per hour.
- As-built work must precede design.
- Design cannot be a standalone billing option.
- As-built work can be completed independently.

## Current Progress

- `index.html` defines the page structure, three Work Overview cards, and a node tracking table with an Actions column.
- `style.css` styles the page, cards, button, and table. The cards stack on smaller screens.
- Add Node collects node ID, footage, type of work, and date received. Click a node value to edit it in place. Completing a node assigns it to the Active invoice or creates the next numbered invoice. With no numbered history, Worq prompts for a unique name.
- The GitHub repository is established.
- Both preliminary college project submissions received 100/100.
- Sanzebastian verified the basic Add Node flow in a browser. See `TEST_PLAN.md` for the cases and results.
- Sanzebastian reported that the node form and invoice workflow worked in a browser. Browser storage and inline editing passed simulated checks.

## Development Roadmap

1. Verify the basic Add Node flow in a browser. Completed by Sanzebastian.
2. Implement and test the basic Add Node flow. Completed with simulated checks and a browser walkthrough of valid, canceled, and blank entries.
3. Add node records through a form and edit their values in place. Implemented.
4. Manage work status and Active, Sent, and Paid invoices. Implemented.

Next, verify both views, invoice totals, and node reassignment in Safari, then implement CSV import and export.

5. Calculate each node’s value by work type. Implemented.
6. Update the overview cards, including the Active invoice total. Implemented.
7. Save nodes and invoices using browser storage. Implemented.
8. Implement CSV import and export.
9. Organize completed work for weekly Friday invoices.
10. Test and prepare final project deliverables.

## Documentation

Maintain a development log, an AI usage log, and a test plan as development progresses. Clearly distinguish completed features from planned features and record verification results as tests are run.

Record genuine challenges, bugs and their fixes, AI-generated suggestions that needed correction, Sanzebastian’s own contributions, and lessons learned as they happen. Use specific examples from that record to prepare for the final demonstration and reflection questions.

## Permanent Development Workflow

Use VS Code and Codex as the primary Worq development workspace, with GitHub for version control.

1. Start each session by reviewing this file and the project documentation in `README.md`, `DEVLOG.md`, `AI_LOG.md`, `TEST_PLAN.md`, and `PROJECT_REQUIREMENTS.md`. Identify where development left off and the next unfinished task.
2. Act as both Sanzebastian’s computer science instructor and development assistant. Work on one feature at a time. Explain the proposed changes and the programming concepts before implementing them.
3. Test the affected functionality after making changes and record the results in `TEST_PLAN.md`.
4. Record progress, challenges, decisions, and lessons in `DEVLOG.md`. Record AI assistance in `AI_LOG.md`, distinguishing Sanzebastian’s personal contributions from AI-generated work.
5. End each session by recording what was completed and what should happen next. Remind Sanzebastian to commit and push his changes to GitHub.
6. Prioritize Sanzebastian’s ability to explain the code in his own words for the final COSC 1337 presentation.
