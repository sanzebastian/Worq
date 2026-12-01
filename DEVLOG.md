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
- Next, make the Footage field editable as the first step toward editable node records.
