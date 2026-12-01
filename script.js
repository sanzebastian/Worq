const addNodeBtn = document.getElementById("addNodeBtn");
const nodeTable = document.getElementById("nodeTable");
const totalNodes = document.getElementById("totalNodes");
const completedNodes = document.getElementById("completedNodes");
const readyToInvoice = document.getElementById("readyToInvoice");
const invoiceTable = document.getElementById("invoiceTable");
const activeInvoicePanel = document.getElementById("activeInvoice");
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
const workView = document.getElementById("workView");
const invoiceView = document.getElementById("invoiceView");
const workViewButton = document.getElementById("workViewButton");
const invoiceViewButton = document.getElementById("invoiceViewButton");
const filterButtons = document.querySelectorAll("[data-filter]");
const undoButton = document.getElementById("undoButton");
const undoStatus = document.getElementById("undoStatus");
let nodeFilter = "all";
let storageReadFailed = false;
const { nodes, invoices } = loadWork();
let currentWork = JSON.stringify({ nodes, invoices });
let previousWork = null;

undoButton.addEventListener("click", undoLastChange);
addNodeBtn.addEventListener("click", openNodeForm);
document.getElementById("cancelNode").addEventListener("click", () => nodeDialog.close());
nodeDialog.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
        event.preventDefault();
        nodeDialog.close();
    }
});
nodeIdInput.addEventListener("input", (event) => {
    nodeIdInput.setCustomValidity("");
    uppercaseNodeId(event);
});
nodeIdInput.addEventListener("compositionend", uppercaseNodeId);
workTypeInput.addEventListener("change", updateFootageField);
nodeForm.addEventListener("submit", saveNode);
workViewButton.addEventListener("click", () => showInvoices(false));
invoiceViewButton.addEventListener("click", () => showInvoices(true));
for (const button of filterButtons) {
    button.addEventListener("click", () => {
        nodeFilter = button.dataset.filter;
        for (const filterButton of filterButtons) {
            filterButton.setAttribute("aria-pressed", String(filterButton === button));
        }
        renderNodes();
    });
}
renderWork();

function showInvoices(show) {
    workView.hidden = show;
    invoiceView.hidden = !show;
    workViewButton.setAttribute("aria-pressed", String(!show));
    invoiceViewButton.setAttribute("aria-pressed", String(show));
}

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

function saveWork(action) {
    const nextWork = JSON.stringify({ nodes, invoices });
    if (nextWork === currentWork) {
        return;
    }
    // Keep one copy of the work just before the latest change.
    previousWork = currentWork;
    currentWork = nextWork;
    undoButton.disabled = false;
    undoStatus.textContent = action;
    persistWork();
}

function undoLastChange() {
    if (previousWork === null) {
        return;
    }
    const restored = JSON.parse(previousWork);
    nodes.length = 0;
    for (const node of restored.nodes) {
        nodes.push(node);
    }
    invoices.length = 0;
    for (const invoice of restored.invoices) {
        invoices.push(invoice);
    }
    currentWork = previousWork;
    previousWork = null;
    undoButton.disabled = true;
    undoStatus.textContent = "Last change undone";
    persistWork();
    renderWork();
}

function persistWork() {
    if (storageReadFailed) {
        return;
    }
    try {
        // Save nodes and invoices together so their assignments stay in sync.
        localStorage.setItem(storageKey, currentWork);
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
    updateSummaries();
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

function invoiceFor(node) {
    return invoices.find((invoice) => invoice.name === node.invoiceName);
}

function isOnHand(node) {
    const invoice = invoiceFor(node);
    return !invoice || invoice.status === "Active";
}

function updateSummaries() {
    let onHand = 0;
    let ready = 0;
    let billed = 0;
    let pending = 0;
    let sentThisMonth = 0;
    const nodeCounts = { "Not Started": 0, "In Progress": 0, Completed: 0 };
    const invoiceValues = { Active: 0, Sent: 0, Paid: 0 };
    const month = today().slice(0, 7);
    for (const node of nodes) {
        const cents = nodeValueInCents(node) ?? 0;
        const invoice = invoiceFor(node);
        nodeCounts[node.status] += 1;
        if (invoice) {
            invoiceValues[invoice.status] += cents;
        }
        if (!invoice || invoice.status === "Active") {
            onHand += cents;
            if (node.status === "Completed") {
                ready += cents;
            }
        } else if (node.status === "Completed") {
            billed += cents;
            if (invoice.status === "Sent") {
                pending += cents;
            }
            if (invoice.sentDate?.startsWith(month + "-")) {
                sentThisMonth += cents;
            }
        }
    }
    readyToInvoice.textContent = currency.format(ready / 100);
    document.getElementById("pendingPayment").textContent = currency.format(pending / 100);
    document.getElementById("onHandValue").textContent = currency.format(onHand / 100);
    document.getElementById("billedValue").textContent = currency.format(billed / 100);
    document.getElementById("sentThisMonth").textContent = currency.format(sentThisMonth / 100);
    renderCharts(nodeCounts, invoiceValues);
}

function renderCharts(nodeCounts, invoiceValues) {
    const notStarted = nodeCounts["Not Started"];
    const inProgress = nodeCounts["In Progress"];
    const total = nodes.length;
    const donut = document.getElementById("nodeDonut");
    donut.classList.toggle("is-empty", total === 0);
    // Each stop is the combined share of the slices before it.
    donut.style.setProperty("--first-stop", `${total ? notStarted / total * 100 : 0}%`);
    donut.style.setProperty("--second-stop", `${total ? (notStarted + inProgress) / total * 100 : 0}%`);
    document.getElementById("nodeDonutTotal").textContent = total;
    document.getElementById("chartNotStarted").textContent = notStarted;
    document.getElementById("chartInProgress").textContent = inProgress;
    document.getElementById("chartCompleted").textContent = nodeCounts.Completed;

    const largest = Math.max(invoiceValues.Active, invoiceValues.Sent, invoiceValues.Paid);
    for (const status of ["Active", "Sent", "Paid"]) {
        const cents = invoiceValues[status];
        document.getElementById(`chart${status}Amount`).textContent = currency.format(cents / 100);
        document.getElementById(`chart${status}Bar`).style.width = `${largest ? cents / largest * 100 : 0}%`;
    }
}

function displayDate(value) {
    if (!value) {
        return "—";
    }
    const [year, month, day] = value.split("-");
    return `${month}/${day}/${year.slice(-2)}`;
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

function uppercaseNodeId(event) {
    if (event.isComposing) {
        return;
    }
    const input = event.currentTarget;
    const original = input.value;
    const uppercase = original.toUpperCase();
    if (original !== uppercase) {
        const start = original.slice(0, input.selectionStart).toUpperCase().length;
        const end = original.slice(0, input.selectionEnd).toUpperCase().length;
        input.value = uppercase;
        input.setSelectionRange(start, end);
    }
}

function saveNode(event) {
    event.preventDefault();

    const id = nodeIdInput.value.trim().toUpperCase();
    nodeIdInput.setCustomValidity(id ? "" : "Enter a node ID.");
    if (!nodeForm.reportValidity()) {
        return;
    }
    if (!confirmDuplicateNode(id)) {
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
    saveWork("Added node");
    renderWork();
}

function confirmDuplicateNode(id, editedNode = null) {
    const duplicate = nodes.some((node) => node !== editedNode && node.id.trim().toUpperCase() === id);
    return !duplicate || confirm(`Node "${id}" already exists. Save another row with this ID?`);
}

function completeNode(node) {
    // Keep one active invoice. If needed, create the next invoice before changing the node.
    let invoice = invoices.find((record) => record.status === "Active");
    if (!invoice) {
        const name = nextInvoiceName() ?? askForInvoiceName();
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

function nextInvoiceName() {
    const numberedInvoice = invoices.findLast((invoice) => /[0-9]+$/.test(invoice.name));
    if (!numberedInvoice) {
        return null;
    }

    const [, prefix, digits] = numberedInvoice.name.match(/^(.*?)([0-9]+)$/);
    let highest = BigInt(digits);
    for (const invoice of invoices) {
        const match = invoice.name.match(/^(.*?)([0-9]+)$/);
        if (match && match[1].toLowerCase() === prefix.toLowerCase()) {
            const number = BigInt(match[2]);
            if (number > highest) {
                highest = number;
            }
        }
    }
    return prefix + String(highest + 1n).padStart(digits.length, "0");
}

function askForInvoiceName() {
    let message = "Enter the new invoice number or name:";
    while (true) {
        const answer = prompt(message);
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
        const canEdit = isOnHand(node);
        if ((nodeFilter === "on-hand" && !canEdit)
            || (nodeFilter === "completed" && node.status !== "Completed")) {
            continue;
        }
        const row = nodeTable.insertRow();
        const idCell = addNodeField(row, node, "id", "Node ID", "text", canEdit);
        if (canEdit) {
            idCell.prepend(nodeRemoveButton("Remove node from tracker", () => removeNode(node)));
        }
        addNodeField(row, node, "dateReceived", "Date Assigned", "date", canEdit);
        row.insertCell().textContent = displayDate(node.dateCompleted);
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
    }
    totalNodes.textContent = nodes.length;
    document.getElementById("nodesOnHand").textContent = nodes.filter(isOnHand).length;
    completedNodes.textContent = nodes.filter((node) => node.status === "Completed").length;
}

function addNodeField(row, node, field, label, type, canEdit, emptyLabel = "—") {
    const cell = row.insertCell();
    const valueLabel = type === "date" ? displayDate(node[field]) : node[field];
    if (!canEdit) {
        cell.textContent = valueLabel ?? "—";
        return cell;
    }

    // Keep the remove control beside the ID while its editor is open.
    const fieldContainer = field === "id" ? document.createElement("span") : cell;
    if (field === "id") {
        cell.className = "node-id";
        cell.append(fieldContainer);
    }
    const displayValue = valueLabel ?? emptyLabel;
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
        if (field === "id") {
            editor.addEventListener("input", uppercaseNodeId);
            editor.addEventListener("compositionend", uppercaseNodeId);
        }

        // Restore the display when editing ends. Only valid changes get saved.
        function finishEdit(commit, restoreFocus = false) {
            let value = type === "number" ? editor.valueAsNumber : editor.value.trim();
            if (field === "id") {
                value = value.toUpperCase();
            }
            const shouldSave = commit && editor.validity.valid && value !== "" && value !== node[field];
            fieldContainer.replaceChildren(button);
            if (restoreFocus) {
                button.focus();
            }
            if (!shouldSave) {
                return;
            }
            if (field === "id" && !confirmDuplicateNode(value, node)) {
                return;
            }
            if (field === "status") {
                changeNodeStatus(node, value);
            } else {
                node[field] = value;
                const formattedValue = type === "date" ? displayDate(value) : value;
                button.textContent = formattedValue;
                button.setAttribute("aria-label", `Edit ${label}: ${formattedValue}`);
                saveWork(`Edited ${label}`);
                if (field === "workType" || field === "hours" || field === "footage") {
                    row.querySelector(".node-value").textContent = displayNodeValue(node);
                }
                renderInvoices();
                updateSummaries();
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
        fieldContainer.replaceChildren(editControls);
        editor.focus();
    });
    button.className = "editable-value";
    button.setAttribute("aria-label", `Edit ${label}: ${displayValue}`);
    fieldContainer.append(button);
    return cell;
}

function removeNode(node) {
    if (!confirm(`Remove node "${node.id}" from the tracker?`)) {
        return;
    }

    // Remove this record even if another row has the same node ID.
    nodes.splice(nodes.indexOf(node), 1);
    saveWork("Removed node");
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
    saveWork("Changed node status or invoice assignment");
    renderWork();
}

function renderInvoices() {
    const activeInvoice = invoices.find((invoice) => invoice.status === "Active");
    const history = invoices.filter((invoice) => invoice.status !== "Active");
    document.getElementById("emptyInvoiceHistory").hidden = history.length > 0;
    document.getElementById("invoiceHistoryTable").hidden = history.length === 0;
    document.getElementById("unknownSentDates").hidden = !history.some((invoice) => !invoice.sentDate);

    const expanded = new Set(Array.from(invoiceView.querySelectorAll("details[open]"),
        (details) => details.dataset.invoice));
    activeInvoicePanel.replaceChildren();
    invoiceTable.replaceChildren();

    if (activeInvoice) {
        const invoiceNodes = nodes.filter((node) => node.invoiceName === activeInvoice.name);
        const overview = document.createElement("div");
        overview.className = "active-invoice-overview";
        const title = document.createElement("strong");
        title.textContent = activeInvoice.name;
        const total = document.createElement("span");
        total.textContent = invoiceTotal(invoiceNodes);
        const actions = document.createElement("div");
        actions.className = "row-actions";
        addInvoiceActions(actions, activeInvoice, invoiceNodes.length);
        overview.append(title, total, actions);
        activeInvoicePanel.append(overview, invoiceBreakdown(activeInvoice, invoiceNodes, expanded.has(activeInvoice.name)));
    } else {
        activeInvoicePanel.textContent = "Complete a node to start an invoice.";
    }

    for (const invoice of history) {
        const row = invoiceTable.insertRow();
        const invoiceNodes = nodes.filter((node) => node.invoiceName === invoice.name);
        for (const value of [invoice.name, invoice.status, displayDate(invoice.sentDate), invoiceTotal(invoiceNodes)]) {
            row.insertCell().textContent = value;
        }
        row.insertCell().append(invoiceBreakdown(invoice, invoiceNodes, expanded.has(invoice.name)));
        const actions = row.insertCell();
        actions.className = "row-actions";
        addInvoiceActions(actions, invoice, invoiceNodes.length);
    }
}

function invoiceTotal(invoiceNodes) {
    const cents = invoiceNodes.reduce((sum, node) => sum + (nodeValueInCents(node) ?? 0), 0);
    return currency.format(cents / 100);
}

function addInvoiceActions(actions, invoice, nodeCount) {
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

function invoiceBreakdown(invoice, invoiceNodes, isOpen) {
    const details = document.createElement("details");
    details.dataset.invoice = invoice.name;
    details.open = isOpen;
    const summary = document.createElement("summary");
    summary.textContent = `Nodes (${invoiceNodes.length})`;
    details.append(summary);

    const list = document.createElement("ul");
    for (const node of invoiceNodes) {
        const item = document.createElement("li");
        const nodeName = document.createElement("span");
        nodeName.className = "node-id";
        nodeName.append(nodeRemoveButton(
            `Remove ${node.id} from invoice ${invoice.name}`,
            () => detachNode(node, invoice),
        ), node.id);
        item.append(nodeName, ` · ${node.workType} · ${displayDate(node.dateCompleted)} · ${displayNodeValue(node)}`);
        list.append(item);
    }
    details.append(list);
    return details;
}

function detachNode(node, invoice) {
    if (!confirm(`Remove "${node.id}" from "${invoice.name}" (${invoice.status})? The invoice total will change. The node will stay Completed and can be assigned again.`)) {
        return;
    }
    node.invoiceName = null;
    saveWork("Removed node from invoice");
    renderWork();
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
    saveWork("Deleted invoice");
    renderWork();
}

function updateInvoiceStatus(invoice, status) {
    invoice.status = status;
    if (status === "Sent") {
        invoice.sentDate = today();
    }
    saveWork(`Marked invoice ${status}`);
    renderWork();
}

function nodeRemoveButton(label, handler) {
    const button = actionButton("×", handler);
    button.className = "node-remove";
    button.setAttribute("aria-label", label);
    button.title = label;
    return button;
}

function actionButton(label, handler) {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = label;
    button.addEventListener("click", handler);
    return button;
}
