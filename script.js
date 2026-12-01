const addNodeBtn = document.getElementById("addNodeBtn");
const nodeTable = document.getElementById("nodeTable");
const totalNodes = document.getElementById("totalNodes");
const completedNodes = document.getElementById("completedNodes");
const readyToInvoice = document.getElementById("readyToInvoice");
const invoiceTable = document.getElementById("invoiceTable");
const invoiceStatus = document.getElementById("invoiceStatus");
const nodeDialog = document.getElementById("nodeDialog");
const nodeForm = document.getElementById("nodeForm");
const nodeIdInput = document.getElementById("nodeId");
const footageField = document.getElementById("footageField");
const footageInput = document.getElementById("footage");
const workTypeInput = document.getElementById("workType");
const dateReceivedInput = document.getElementById("dateReceived");
const storageStatus = document.getElementById("storageStatus");
const storageKey = "worq-work-v1";
const hourlyWork = "Hourly Work";
const ratesInCents = {
    "Full Node": 3.2,
    "As-built Only": 1,
    "Conversion": 1.7,
    [hourlyWork]: 3500,
};
const currency = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });
let storageReadFailed = false;
const { nodes, invoices } = loadWork();

addNodeBtn.addEventListener("click", openNodeForm);
document.getElementById("cancelNode").addEventListener("click", () => nodeDialog.close());
nodeDialog.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
        event.preventDefault();
        nodeDialog.close();
    }
});
nodeIdInput.addEventListener("input", () => nodeIdInput.setCustomValidity(""));
workTypeInput.addEventListener("change", updateFootageField);
nodeForm.addEventListener("submit", saveNode);
renderWork();

function loadWork() {
    try {
        const savedWork = JSON.parse(localStorage.getItem(storageKey));
        if (savedWork !== null) {
            if (!Array.isArray(savedWork.nodes) || !Array.isArray(savedWork.invoices)) {
                throw new Error("Invalid saved work");
            }
            return savedWork;
        }
    } catch {
        storageReadFailed = true;
        showStorageError("Worq couldn’t load saved work. Changes in this session won’t be saved.");
    }
    return { nodes: [], invoices: [] };
}

function saveWork() {
    if (storageReadFailed) {
        return;
    }
    try {
        // Save nodes and invoices together so their assignments stay in sync.
        localStorage.setItem(storageKey, JSON.stringify({ nodes, invoices }));
        storageStatus.hidden = true;
    } catch {
        showStorageError("Worq couldn’t save your latest changes. Keep this page open and check browser storage.");
    }
}

function showStorageError(message) {
    storageStatus.textContent = message;
    storageStatus.hidden = false;
}

function renderWork() {
    renderNodes();
    renderInvoices();
    updateReadyToInvoice();
}

function nodeValueInCents(node) {
    const quantity = node.workType === hourlyWork ? node.hours : node.footage;
    const rate = ratesInCents[node.workType];
    if (!Number.isFinite(quantity) || quantity < 0 || !Number.isFinite(rate)) {
        return null;
    }

    const cents = quantity * rate;
    // Round each row before adding it to an invoice total.
    return Math.round(cents + cents * Number.EPSILON);
}

function displayNodeValue(node) {
    const cents = nodeValueInCents(node);
    return cents === null ? "—" : currency.format(cents / 100);
}

function updateReadyToInvoice() {
    const activeInvoice = invoices.find((invoice) => invoice.status === "Active");
    let cents = 0;
    if (activeInvoice) {
        for (const node of nodes) {
            if (node.invoiceName === activeInvoice.name && node.status === "Completed") {
                cents += nodeValueInCents(node) ?? 0;
            }
        }
    }
    readyToInvoice.textContent = currency.format(cents / 100);
}

function today() {
    const date = new Date();
    // Use the local calendar date for the date field.
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");
    return `${date.getFullYear()}-${month}-${day}`;
}

function openNodeForm() {
    nodeForm.reset();
    nodeIdInput.setCustomValidity("");
    footageInput.value = 0;
    dateReceivedInput.value = today();
    updateFootageField();
    nodeDialog.showModal();
}

function updateFootageField() {
    const isHourly = workTypeInput.value === hourlyWork;
    footageField.hidden = isHourly;
    // Disabled inputs are skipped by the browser's form validation.
    footageInput.disabled = isHourly;
}

function saveNode(event) {
    event.preventDefault();

    const id = nodeIdInput.value.trim();
    nodeIdInput.setCustomValidity(id ? "" : "Enter a node ID.");
    if (!nodeForm.reportValidity()) {
        return;
    }

    nodes.push({
        id,
        hours: null,
        footage: footageInput.disabled ? null : footageInput.valueAsNumber,
        workType: workTypeInput.value,
        dateReceived: dateReceivedInput.value,
        status: "Not Started",
        dateCompleted: "",
        invoiceName: null,
    });

    nodeDialog.close();
    saveWork();
    renderWork();
}

function completeNode(node) {
    // Keep one active invoice. Ask for its name before changing the node.
    let invoice = invoices.find((record) => record.status === "Active");
    if (!invoice) {
        const name = askForInvoiceName();
        if (name === null) {
            return false;
        }
        invoice = { name, status: "Active" };
        invoices.push(invoice);
    }

    node.status = "Completed";
    node.dateCompleted ||= today();
    node.invoiceName = invoice.name;
    return true;
}

function askForInvoiceName() {
    const lastName = invoices.at(-1)?.name ?? "";
    const trailingNumber = lastName.match(/[0-9]+$/)?.[0];
    let suggestion = "";
    if (trailingNumber) {
        const prefix = lastName.slice(0, -trailingNumber.length);
        const nextNumber = String(BigInt(trailingNumber) + 1n);
        suggestion = prefix + nextNumber.padStart(trailingNumber.length, "0");
    }

    let message = "Enter the new invoice number or name:";
    while (true) {
        const answer = prompt(message, suggestion);
        if (answer === null) {
            return null;
        }
        const name = answer.trim();
        if (!name) {
            message = "Enter an invoice number or name:";
        } else if (invoices.some((invoice) => invoice.name.toLowerCase() === name.toLowerCase())) {
            message = "That invoice name is already in use. Enter another name:";
        } else {
            return name;
        }
    }
}

function renderNodes() {
    nodeTable.replaceChildren();
    for (const node of nodes) {
        const row = nodeTable.insertRow();
        const invoice = invoices.find((record) => record.name === node.invoiceName);
        const canEdit = !invoice || invoice.status === "Active";
        addNodeField(row, node, "id", "Node ID", "text", canEdit);
        addNodeField(row, node, "dateReceived", "Date Received", "date", canEdit);
        row.insertCell().textContent = node.dateCompleted || "—";
        addNodeField(row, node, "hours", "Hours", "number", canEdit, "Add hours");
        addNodeField(row, node, "footage", "Footage", "number", canEdit, "Add footage");
        addNodeField(row, node, "status", "Work Status", "select", canEdit);
        addNodeField(row, node, "workType", "Type of Work", "select", canEdit);
        const valueCell = row.insertCell();
        valueCell.className = "node-value";
        valueCell.textContent = displayNodeValue(node);
        row.insertCell().textContent = node.invoiceName ?? "Not Invoiced";

        const actions = row.insertCell();
        actions.className = "row-actions";
        if (node.status !== "Completed") {
            actions.append(actionButton("Complete", () => changeNodeStatus(node, "Completed")));
        } else if (!node.invoiceName) {
            actions.append(actionButton("Assign Invoice", () => changeNodeStatus(node, "Completed")));
        }
        if (canEdit) {
            const removeButton = actionButton("Remove", () => removeNode(node));
            removeButton.className = "secondary";
            removeButton.setAttribute("aria-label", `Remove node ${node.id}`);
            actions.append(removeButton);
        }
    }
    totalNodes.textContent = nodes.length;
    completedNodes.textContent = nodes.filter((node) => node.status === "Completed").length;
}

function addNodeField(row, node, field, label, type, canEdit, emptyLabel = "—") {
    const cell = row.insertCell();
    if (!canEdit) {
        cell.textContent = node[field] ?? "—";
        return;
    }

    const displayValue = node[field] ?? emptyLabel;
    const button = actionButton(displayValue, () => {
        const editor = document.createElement(type === "select" ? "select" : "input");
        if (type === "select") {
            const options = field === "status"
                ? ["Not Started", "In Progress", "Completed"]
                : Array.from(workTypeInput.options, (option) => option.value);
            for (const option of options) {
                editor.add(new Option(option));
            }
        } else {
            editor.type = type;
        }
        if (type === "number") {
            editor.min = "0";
            editor.step = "any";
        }
        editor.required = true;
        editor.className = "cell-editor";
        editor.setAttribute("aria-label", label);
        editor.value = node[field] ?? "";

        // Restore the display when editing ends. Only valid changes get saved.
        function finishEdit(commit, restoreFocus = false) {
            const value = type === "number" ? editor.valueAsNumber : editor.value.trim();
            const shouldSave = commit && editor.validity.valid && value !== "" && value !== node[field];
            cell.replaceChildren(button);
            if (restoreFocus) {
                button.focus();
            }
            if (!shouldSave) {
                return;
            }
            if (field === "status") {
                changeNodeStatus(node, value);
            } else {
                node[field] = value;
                button.textContent = value;
                button.setAttribute("aria-label", `Edit ${label}: ${value}`);
                saveWork();
                if (field === "workType" || field === "hours" || field === "footage") {
                    row.querySelector(".node-value").textContent = displayNodeValue(node);
                    updateReadyToInvoice();
                }
            }
        }

        let editing = true;
        function endEdit(commit, restoreFocus) {
            if (editing) {
                editing = false;
                finishEdit(commit, restoreFocus);
            }
        }
        const cancel = actionButton("Cancel", () => endEdit(false, true));
        cancel.className = "secondary";
        // Keep the field focused until the click can cancel the edit.
        cancel.addEventListener("mousedown", (event) => event.preventDefault());
        const editControls = document.createElement("div");
        editControls.className = "cell-edit-controls";
        editControls.append(editor, cancel);
        editControls.addEventListener("focusout", (event) => {
            if (!editControls.contains(event.relatedTarget)) {
                endEdit(true);
            }
        });
        editControls.addEventListener("keydown", (event) => {
            if (event.key === "Escape" || event.key === "Enter") {
                if (event.key === "Enter" && event.target === cancel) {
                    return;
                }
                event.preventDefault();
                endEdit(event.key === "Enter", true);
            }
        });
        cell.replaceChildren(editControls);
        editor.focus();
    });
    button.className = "editable-value";
    button.setAttribute("aria-label", `Edit ${label}: ${displayValue}`);
    cell.append(button);
}

function removeNode(node) {
    if (!confirm(`Remove node "${node.id}" from the tracker?`)) {
        return;
    }

    // Remove this record even if another row has the same node ID.
    nodes.splice(nodes.indexOf(node), 1);
    saveWork();
    renderWork();
}

function changeNodeStatus(node, status) {
    if (status === "Completed") {
        if (!completeNode(node)) {
            return;
        }
    } else {
        node.status = status;
        node.invoiceName = null;
        node.dateCompleted = "";
    }
    saveWork();
    renderWork();
}

function renderInvoices() {
    const activeInvoice = invoices.find((invoice) => invoice.status === "Active");
    invoiceStatus.textContent = activeInvoice
        ? `Active invoice: ${activeInvoice.name}`
        : "No active invoice. The next completed node will start one.";

    invoiceTable.replaceChildren();
    for (const invoice of invoices) {
        const row = invoiceTable.insertRow();
        const nodeCount = nodes.filter((node) => node.invoiceName === invoice.name).length;
        for (const value of [invoice.name, invoice.status, nodeCount]) {
            row.insertCell().textContent = value;
        }
        const actions = row.insertCell();
        actions.className = "row-actions";
        if (invoice.status === "Active" && nodeCount > 0) {
            actions.append(actionButton("Mark Sent", () => updateInvoiceStatus(invoice, "Sent")));
        } else if (invoice.status === "Sent") {
            actions.append(actionButton("Mark Paid", () => updateInvoiceStatus(invoice, "Paid")));
        }
        const deleteButton = actionButton("Delete", () => deleteInvoice(invoice));
        deleteButton.className = "secondary";
        deleteButton.setAttribute("aria-label", `Delete invoice ${invoice.name}`);
        actions.append(deleteButton);
    }
}

function deleteInvoice(invoice) {
    const message = `Delete invoice "${invoice.name}" (${invoice.status})? Its nodes will stay in the tracker and become unassigned.`;
    if (!confirm(message)) {
        return;
    }

    for (const node of nodes) {
        if (node.invoiceName === invoice.name) {
            node.invoiceName = null;
        }
    }
    invoices.splice(invoices.indexOf(invoice), 1);
    saveWork();
    renderWork();
}

function updateInvoiceStatus(invoice, status) {
    invoice.status = status;
    saveWork();
    renderWork();
}

function actionButton(label, handler) {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = label;
    button.addEventListener("click", handler);
    return button;
}
