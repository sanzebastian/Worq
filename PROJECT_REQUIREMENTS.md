# Project Requirements

## Purpose and scope

Worq is a COSC 1337 web application for independent HFC contractors. It tracks node work and helps organize completed work for weekly Friday invoices. Keep the application simple enough for Sanzebastian Guerrero to explain its implementation in his own words.

## Application features

| Status | Feature |
| --- | --- |
| Implemented | Display the work tracker, Total Nodes, and Completed Nodes. |
| Implemented, browser check pending | Add node ID, work type, and received date. Collect footage for footage-based work. Start every node as Not Started without an invoice. |
| Implemented, browser check pending | Edit node details and work status by clicking their table values until the invoice is Sent. |
| Implemented, browser check pending | Remove individual unlocked nodes after confirmation. |
| Implemented, browser check pending | Delete an invoice after confirmation while preserving its nodes and completion dates for reassignment. |
| Implemented, browser check pending | Edit nonnegative decimal Hours and Footage on any unlocked row, regardless of work type. |
| Implemented, browser check pending | Assign completed nodes to the one Active invoice. If none exists, automatically create the next numbered invoice or prompt for a unique name when there is no numbered history. Cancel keeps the node unchanged. Invoices move from Active to Sent to Paid. |
| Implemented, browser check pending | Calculate each row’s value using the selected work type. Show Ready to Bill for completed unsent nodes and Pending Payment for Sent invoices. |
| Implemented, browser check pending | Filter the work tracker by Total Nodes, Nodes on Hand, or Nodes Completed. Display table dates as MM/DD/YY and use a native Date Assigned picker. |
| Implemented, browser check pending | Show invoice history and financial summaries in a separate view. Expand invoice rows to see or detach individual nodes. |
| Implemented, browser check pending | Save nodes, invoices, and assignments in browser storage. |
| Planned | Import and export CSV data. |
| Planned | Expand the invoice tracker for Friday billing and export. |

## Billing rules

| Billing type | Rate |
| --- | --- |
| Full node | $0.032 per foot |
| As-built only | $0.010 per foot |
| Conversion | $0.017 per foot |
| Hourly work | $35 per hour |

As-built work must precede design. Design cannot be a standalone billing option. As-built work can be completed independently.

## Final college submission

- A public GitHub repository with organized, commented code. Repository visibility still needs to be verified.
- An 8–12 slide PowerPoint presentation.
- A 10–15 minute video with a live application demonstration, an explanation of at least two important code sections, and answers to all six reflection questions. The wording of the questions has not been provided.

### Grading priorities

| Criterion | Points |
| --- | --- |
| Explanation and understanding | 30 |
| Project complexity and functionality | 25 |
| Code and GitHub repository | 15 |
