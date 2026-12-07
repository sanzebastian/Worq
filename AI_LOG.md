# AI Usage Log

## Add Node review and implementation

- **Sanzebastian’s contributions.** Supplied project context and billing rules, set the one-feature-at-a-time approach, and authorized the Add Node change after reviewing the proposed steps.
- **Codex’s assistance.** Reviewed the existing files, explained the click listener and row creation, and implemented input trimming, plain-text cells, and the Total Nodes update. Ran a JavaScript check with simulated page elements.
- **Issue corrected.** The existing code passed the entered ID through `innerHTML`. Codex changed the code to use `textContent`. The source of the original implementation is undocumented, so its authorship is unassigned.

## Workspace setup

- **Sanzebastian’s contributions.** Chose the primary workspace, specified the permanent workflow, and supplied the final submission requirements and grading priorities.
- **Codex’s assistance.** Organized the known requirements, progress, test cases, and next steps into repository documents.

## Browser verification

- **Sanzebastian’s contribution.** Ran the basic Add Node checks in a browser and reported the results.
- **Codex’s assistance.** Provided the test steps and documented the results Sanzebastian reported.

## Editable Footage

- **Sanzebastian’s contribution.** Confirmed the earlier Add Node browser checks and acknowledged the Footage plan.
- **Codex’s assistance.** Implemented the per-row input, chose to restore the last valid value for invalid edits, and ran simulated JavaScript checks.

## Node form and invoice tracking

- **Sanzebastian’s contributions.** Defined the entry fields, default status, automatic assignment on completion, invoice lifecycle, and SG-150 numbering example. Requested removal of Footage arrows.
- **Codex’s assistance.** Implemented the form and workflow, chose to lock nodes after sending to preserve invoice history, and tested the flow with simulated browser elements.

## Browser storage and inline editing

- **Sanzebastian’s contribution.** Verified the prior workflow generally and requested browser storage and click-to-edit values.
- **Codex’s assistance.** Implemented storage, the editable cells, and checks for restoring saved records and handling save failure.

## Hourly work and Safari cancellation

- **Sanzebastian’s contribution.** Reported the full-screen Safari behavior and specified that hourly jobs should skip footage.
- **Codex’s assistance.** Added a visible Cancel button, made footage conditional on work type, and ran simulated checks.

## Editing hourly time

- **Sanzebastian’s contribution.** Reported the Add Node Escape behavior in full-screen Safari and requested a way to enter hours after creating an hourly node.
- **Codex’s assistance.** Added a dialog key handler and reused the inline editor and storage for Hours.

## Editable quantities and billing

- **Sanzebastian’s contribution.** Confirmed the prior changes worked and clarified that both quantities should stay available while the work type controls the calculation.
- **Codex’s assistance.** Kept both inline fields available, implemented the billing rates and Active invoice total, and ran simulated checks.

## Removing nodes

- **Sanzebastian’s contribution.** Requested a way to remove individual node rows.
- **Codex’s assistance.** Added a confirmation prompt, used the existing invoice lock to protect billed rows, and simulated removal and cancellation.

## Deleting invoices

- **Sanzebastian’s contribution.** Requested a way to delete an invoice when needed.
- **Codex’s assistance.** Added confirmation and kept completed nodes available for reassignment. Simulated deletion in all three invoice states.

## Work Overview and Invoices views

- **Sanzebastian’s contribution.** Specified the date format, calendar placement, three tracker views, invoice breakdown and removal, and payment summaries.
- **Codex’s assistance.** Implemented the views and tested the workflow. Recorded dates when invoices are marked Sent and excluded invoices with unknown dates from the monthly figure.
- Sanzebastian identified the crowded invoice breakdown. Codex replaced the removal text with a × and kept an accessible name and tooltip.
- Sanzebastian requested the same placement across views. Codex placed the × beside each removable node ID and tested both actions.
- Sanzebastian flagged the invoice page flow. Codex moved the current invoice above history and tested the transition after sending.
- Sanzebastian requested the × before each removable node ID. Codex updated both views and checked the confirmation flows.
- Sanzebastian requested Undo and larger tabs. Codex implemented and tested a single-step snapshot of nodes and invoices and styled the tabs to connect to their panels.
- Sanzebastian requested a visual refresh with the existing logic preserved. Codex updated HTML and CSS and reran the simulated workflow checks.
- Sanzebastian chose a 75/25 dashboard layout and approved the first two charts. Codex built the charts from existing node and invoice data and ran simulated checks.
- Sanzebastian requested grouping the invoice totals and chart on the right. Codex adjusted the markup and sidebar styling.
- Sanzebastian requested automatic uppercase for node IDs. Codex added live conversion and verified that both entry paths save uppercase.

- Sanzebastian requested a duplicate-node confirmation and automatic invoice numbering. Codex added both and checked case-insensitive matching and numbered history.

For future entries, record what Sanzebastian contributed, what the AI proposed or generated, any suggestion that required correction, and what was learned. Record corrections when they occur.

## 2026-12-01 — Wider workspace

- **Sanzebastian's contribution.** Identified unused screen space and supplied a screenshot of the problem.
- **Codex's assistance.** Traced the issue to the 1440px CSS cap, explained fluid sizing, updated the shared width rule, and checked width calculations and the diff. No JavaScript changes were needed.
