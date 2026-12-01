# Worq

Worq is an AI-assisted web development project for COSC 1337 by Sanzebastian Guerrero. The application helps independent HFC contractors track node work and prepare for invoicing.

## Run locally

Open the repository folder in VS Code, then open `index.html` in a web browser. The current app uses plain HTML, CSS, and JavaScript and requires no build step.

- `index.html` defines the overview cards, Add Node button, and nine-column tracker.
- `style.css` styles the layout, cards, button, and table.
- `script.js` handles Add Node and updates the Total Nodes card.

## Current status

Add Node prompts for an ID and adds a row with the current date and default values. Total Nodes updates as rows are added. Simulated JavaScript checks passed, and Sanzebastian confirmed the basic flow in a browser. Rows disappear on refresh. Editable records, status management, billing calculations, dynamic completion and invoice totals, browser storage, CSV import and export, and Friday invoice preparation are planned.

## Project documentation

- [AGENTS.md](AGENTS.md) covers development instructions and the session workflow.
- [DEVLOG.md](DEVLOG.md) tracks progress, decisions, and next steps.
- [AI_LOG.md](AI_LOG.md) records AI assistance and separates it from the developer’s contributions.
- [TEST_PLAN.md](TEST_PLAN.md) lists test cases and results.
- [PROJECT_REQUIREMENTS.md](PROJECT_REQUIREMENTS.md) records application and course requirements.
