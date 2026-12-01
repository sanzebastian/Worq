# Test Plan

## Current workflow

Open `index.html` in a browser profile with a fresh set of Worq records and use sample data.

| Action | Expected result |
| --- | --- |
| Open Add Node, then cancel. | The form closes and no row is added. |
| Add a node with a padded ID, decimal footage, a selected work type, and a received date other than today. | The ID is trimmed, the values show in the row, and the node starts Not Started without an invoice. |
| Try a whitespace-only ID, blank or negative footage, and a blank date. | The form rejects each invalid submission. The Footage input has no visible spinner arrows. |
| Add two more nodes. Edit one node’s footage and set it to In Progress. | Only that row changes. |
| Click Complete with no Active invoice and cancel the prompt. | The node keeps its previous status and no invoice is created. |
| Click Complete again, try a blank name, then enter SG-150. | Worq asks again for the blank name, then records today's completion date and assigns the node to Active SG-150. |
| Complete a second node while SG-150 is Active. | It joins SG-150 without a prompt. Reopening it through the Work Status cell clears its completion date and assignment. |
| Mark SG-150 Sent and complete the third node. | Worq suggests SG-151. An existing name is rejected. Accepting SG-151 assigns the third node to the new Active invoice. |
| Mark SG-150 Paid. | SG-150 retains its assigned node, edits remain locked, and SG-151 stays Active. |
| Click a node’s footage, enter a decimal, and press Enter. Try a negative edit, then a valid edit canceled with Escape. | Only the first edit is saved. |
| Refresh the page. | Nodes, edited values, invoice statuses, assignments, and counts are restored. |

Simulated JavaScript checks passed for form defaults, invalid ID and negative footage, form cancellation, editing, completion, invoice reuse, invoice prompt cancellation and retries, incrementing SG-150, and invoice status changes. Sanzebastian reported that the prior workflow worked in a browser. Simulated checks also passed for inline edits, validation, cancellation, loading persisted assignments, invoice status updates, and the storage failure warning. A live browser refresh test for the new storage and inline workflow is pending.

## Hourly work and inline cancellation

- Choose Hourly Work in Add Node. Footage disappears from the form and the node can be saved without it. The resulting row still offers **Add footage**.
- In full-screen Safari, edit a cell and click Cancel. Confirm the previous value remains and the browser stays full-screen. Tab from the editor to Cancel and activate it with Enter to verify keyboard cancellation.
- Simulated checks passed for skipping hourly footage, switching work types, and canceling without saving. Full-screen Safari verification is pending.

## Hourly hours and Add Node cancellation

- In full-screen Safari, open Add Node and click Cancel. The dialog should close, no row should be added, and Safari should stay full-screen. Try Escape separately and record whether Safari sends it to the page or exits full-screen.
- Add an hourly node. Click **Add hours**, enter `2.5`, and press Enter. Refresh and verify that the value remains. Try a negative number or cancel an edit and verify that the previous value remains.
- Simulated checks passed for the dialog Escape handler, older hourly rows without an Hours value, numeric validation, cancellation, and persistence. Full-screen Safari verification is pending.

## Editable quantities and billing

- On a sample node, enter 1,000 feet and 2.5 hours. Switch between Full Node, As-built Only, Conversion, and Hourly Work. Both quantities should remain visible and the values should be $32.00, $10.00, $17.00, and $87.50, respectively.
- Complete the node as Hourly Work on a sample Active invoice. Ready to Invoice should increase by $87.50. Edit Footage and confirm the hourly value stays the same. Mark the sample invoice Sent and confirm it no longer contributes to Ready to Invoice.
- A missing billing quantity should show a dash in Value. Simulated checks passed for all four rates, type switching, storage, and Active invoice totals. The live billing check is pending.

## Removing a node

- Click Remove on a sample row and cancel. Confirm the row remains. Repeat and confirm removal, then refresh and check that the row stays gone.
- Remove the only node on a sample Active invoice. Total Nodes, Completed Nodes, the invoice’s node count, and Ready to Invoice should update. The invoice remains Active.
- Confirm that rows on Sent and Paid invoices have no Remove button.
- Simulated checks passed for these cases and for removing the correct row when two nodes share an ID. Live browser verification is pending.

## Deleting an invoice

- Use a sample invoice. Cancel deletion and confirm its nodes stay assigned. Confirm deletion, refresh, and verify the invoice stays deleted while its nodes remain Completed with their original dates.
- Use **Assign Invoice** on a detached node. Verify it joins the Active invoice or prompts for a new one, and that Ready to Invoice updates.
- Simulated checks passed for Active, Sent, and Paid invoices, cancellation, reassignment, and storage. Live browser verification is pending.

## Historical Add Node checks

Start by opening `index.html` in a browser and refreshing the page. Run the cases in order. Use sample node IDs.

| Case | Action | Expected result |
| --- | --- | --- |
| Initial page | Open the page. | The three cards and nine table headings appear. The table body is empty and Total Nodes is 0. |
| First node | Click Add Node and enter `  NODE-101  `. | One row appears with ID `NODE-101`, today’s date, and the expected defaults. Total Nodes is 1. |
| Second node | Enter `NODE<102>`. | A second row displays the ID literally, including the angle brackets. Total Nodes is 2. |
| Cancel | Click Add Node, then Cancel. | Both rows remain and Total Nodes is 2. |
| Blank input | Submit an empty entry, then try an entry containing only spaces. | Both attempts leave the rows and count unchanged. |
| Refresh | Reload the page. | Rows are cleared and Total Nodes resets to 0 under the current implementation. |

The row defaults are a dash for Date Completed and Hours, 0 for Footage, Not Started for Work Status, Full Node for Billing Type, $0.00 for Value, and Not Invoiced for Invoice.

## Results

- **Passed in simulated JavaScript checks.** Nine cell values, trimmed input, plain-text assignment, count updates after two additions, and canceled, empty, and whitespace-only inputs.
- **Passed in a live browser (reported by Sanzebastian).** Two valid IDs added two rows and increased Total Nodes from 0 to 2. Canceling and submitting a blank ID left both rows and the count unchanged. Refreshing cleared the rows as expected. Browser name was not recorded.
- **Remaining browser checks.** The exact default cell values, surrounding spaces on a valid ID, literal angle brackets, and whitespace-only input were covered by the simulated checks. Their live browser results are unrecorded.

## Historical inline Footage checks

Add two nodes. Both Footage fields should start at 0.

| Action | Expected result |
| --- | --- |
| Enter 1250 in the first row and press Tab. | The first row shows 1250 and the second remains at 0. |
| Enter 1250.5 in the first row and press Tab. | The decimal value remains. |
| Clear the first field and press Tab. Then try -10 and press Tab. | Each invalid edit restores 1250.5. |
| Enter 0 and press Tab. | Zero is accepted. |

The simulated JavaScript checks passed for these cases. Live browser verification is pending.
