# Test Plan

## Add Node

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
- Add cases for each new feature as it is implemented.
