
const addNodeBtn = document.getElementById("addNodeBtn");
const nodeTable = document.getElementById("nodeTable");

addNodeBtn.addEventListener("click", addNode);

function addNode() {
    // Ask the user for a node ID
    let nodeId = prompt("Enter the Node ID:");

    // Stop if the user cancels or enters nothing
    if (nodeId === null || nodeId.trim() === "") {
        return;
    }

    // Create a new table row
    let newRow = document.createElement("tr");

    // Add the node ID and placeholder values
    newRow.innerHTML = `
        <td>${nodeId}</td>
        <td>${new Date().toLocaleDateString()}</td>
        <td>—</td>
        <td>—</td>
        <td>0</td>
        <td>Not Started</td>
        <td>Full Node</td>
        <td>$0.00</td>
        <td>Not Invoiced</td>
    `;

    // Insert the row into the table
    nodeTable.appendChild(newRow);
}
