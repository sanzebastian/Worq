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

For future entries, record what Sanzebastian contributed, what the AI proposed or generated, any suggestion that required correction, and what was learned. Record corrections when they occur.
