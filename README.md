# Worq

Worq is an AI-assisted web development project for COSC 1337 by Sanzebastian Guerrero. The application helps independent HFC contractors track node work and prepare for invoicing.

## Run locally

Open the repository folder in VS Code, then open `index.html` in a web browser. The current app uses plain HTML, CSS, and JavaScript and requires no build step.

- `index.html` defines the overview cards, Add Node button, and node tracker, node form, and invoice table.
- `style.css` styles the layout, cards, button, and table.
- `script.js` handles node entry, edits, completion, and invoice assignment.

## Current status

Add Node collects the ID, work type, received date, and footage where applicable. Hourly Work skips footage. New work starts as Not Started. Click an editable value in the table to update it. Press Enter or leave the editor to save a valid edit, or click Cancel to discard it. Use Complete to assign a node to the Active invoice. When there is no Active invoice, Worq creates the next invoice in the most recent numbered series or asks for a unique name when no numbered history exists. Duplicate node IDs require confirmation. Invoices move from Active to Sent to Paid.

Worq saves nodes and invoices in browser storage. Reopen the app using the same browser profile and page address to see the saved work. If your browser blocks storage when you open the HTML file directly, serve the app from a local web server and use the same localhost address each time. CSV import and export are planned.

Hours and Footage are both editable before an invoice is sent. Work type determines the row value. **Ready to Bill** totals completed work that has yet to be sent, including unassigned nodes. **Pending Payment** totals Sent invoices awaiting payment. A row with a missing billing quantity shows a dash and contributes nothing until the quantity is entered.

Work Overview offers Total Nodes, Nodes on Hand, and Nodes Completed views. The Invoices tab shows the value on hand, total billed, amount sent this month, and invoice history. Expand an invoice’s node list to see its breakdown and remove a node from that invoice if needed. The node keeps its completion date and can be reassigned. Removing a node from a Sent or Paid invoice changes the total recorded for that invoice.

Dates in the tables display as MM/DD/YY. Add Node opens with Date Assigned first and uses the browser’s native date picker. Use the visible **Cancel** button to close Add Node or discard an inline edit in full-screen Safari.

To delete an invoice, choose **Delete** in the Invoices table and confirm. Its nodes stay in the tracker with their completion dates. Use **Assign Invoice** on a completed, unassigned node to bill it again.

## Project documentation

- [AGENTS.md](AGENTS.md) covers development instructions and the session workflow.
- [DEVLOG.md](DEVLOG.md) tracks progress, decisions, and next steps.
- [AI_LOG.md](AI_LOG.md) records AI assistance and separates it from the developer’s contributions.
- [TEST_PLAN.md](TEST_PLAN.md) lists test cases and results.
- [PROJECT_REQUIREMENTS.md](PROJECT_REQUIREMENTS.md) records application and course requirements.
