# Development Log

## Project baseline

- The project began by considering C++ and moved to HTML, CSS, and JavaScript. Development takes place on Windows and macOS.
- The page structure, styling, three overview cards, and nine-column node tracker are in place. The repository has a GitHub remote.
- Sanzebastian reported scores of 100/100 on both preliminary college project submissions.

## Add Node

- The original button prompted for a node ID and added a row. The Total Nodes card did not update, and the code inserted the ID through `innerHTML`, which could interpret the input as markup.
- The implementation now trims surrounding spaces and uses `textContent` to display each cell as text. It uses the number of table body rows to update Total Nodes.
- The JavaScript checks passed with simulated page elements. See [TEST_PLAN.md](TEST_PLAN.md).
- Lesson from the change. Counting the displayed rows directly keeps the overview total tied to the table.

## Workspace setup

- Sanzebastian chose VS Code and Codex as the primary development workspace and requested a one-feature-at-a-time workflow centered on understanding the code.
- Codex updated the permanent workflow and created the project documentation. The application code was untouched during this setup.

## Browser verification

- Sanzebastian confirmed that adding two nodes updated Total Nodes to 2, canceling and submitting a blank ID left the rows and count unchanged, and refreshing cleared the rows.
- Codex recorded the reported results in the project documentation.

## Editable Footage

- Added a number input to each row. It starts at zero, accepts nonnegative values including decimals, and restores the last valid value when an invalid edit loses focus.
- Each row remembers its own last valid value. Simulated checks passed. Next, run the live Footage cases in [TEST_PLAN.md](TEST_PLAN.md) before expanding editable records.

## Node form and invoice tracking

- Replaced the ID prompt and inline Footage control with one Add/Edit form. Footage keeps number validation and hides spinner controls. New records start as Not Started.
- Completion records the local date and uses the current Active invoice or prompts for a new name. Cancel leaves the node unchanged. Sent and Paid invoices retain their assigned nodes and lock edits. Reopening a node on an Active invoice removes it from that invoice.
- Simulated workflow checks passed. Next, verify the flow in a browser and add browser storage for both nodes and invoices.

## Browser storage and inline editing

- Sanzebastian reported the previous workflow worked and requested persistent records and direct editing.
- Nodes and invoices are saved together in browser storage. A node stores its invoice name so its assignment survives loading the saved records.
- The work table now opens editors in place. Escape cancels, and leaving the field or pressing Enter saves valid changes.
- Simulated checks passed. Next, verify edits and invoice assignments across a real browser refresh, then start billing calculations.

## Hourly work and Safari cancellation

- Sanzebastian reported that Escape exits full-screen Safari while editing. Added a visible Cancel button so the edit can be discarded without using that shortcut.
- Moved Type of Work before Footage and skipped footage for hourly work. Simulated checks passed. Next, verify both changes in Safari, then continue with billing.

## Editing hourly time

- Sanzebastian reported that Escape also exits full-screen Safari from Add Node and that hourly rows needed an Hours editor.
- Added handling for Escape events delivered to the dialog and editable Hours for new and existing hourly rows. Simulated checks passed. Next, verify the behavior in Safari before implementing billing.

## Editable quantities and billing

- Sanzebastian reported the prior changes worked and clarified that both Hours and Footage should remain available after creating a row.
- Implemented all four rates and the Ready to Invoice total. Work type selects the billable quantity. Worq rounds each node value to cents before adding it to the total.
- Simulated checks passed. Next, verify the billing workflow in Safari, then work on CSV import and export.

## Removing nodes

- Added confirmed removal for nodes without an invoice or on an Active invoice. Removing a node updates browser storage, dashboard counts, and the Active invoice total.
- Simulated checks passed. Next, verify removal and billing in Safari before starting CSV work.

## Deleting invoices

- Added confirmed deletion for Active, Sent, and Paid invoices. Their nodes stay Completed and become unassigned. The Assign Invoice action lets those nodes join an Active invoice while keeping their original completion dates.
- Simulated checks passed. Next, verify invoice deletion and reassignment in Safari using sample records.
