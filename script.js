
const addNodeBtn = document.getElementById("addNodeBtn");
const nodeTable = document.getElementById("nodeTable");
const totalNodes = document.getElementById("totalNodes");

addNodeBtn.addEventListener("click", addNode);

function addNode() {
    // Ask the user for a node ID
    const enteredId = prompt("Enter the Node ID:");

    if (enteredId === null) {
        return;
    }

    const nodeId = enteredId.trim();
    if (nodeId === "") {
        return;
    }

    const cellValues = [
        nodeId,
        new Date().toLocaleDateString(),
        "—",
        "—",
        "0",
        "Not Started",
        "Full Node",
        "$0.00",
        "Not Invoiced",
    ];

    // Add one cell per column and display each value as plain text.
    const newRow = nodeTable.insertRow();
    for (const value of cellValues) {
        newRow.insertCell().textContent = value;
    }

    totalNodes.textContent = nodeTable.rows.length;
}
