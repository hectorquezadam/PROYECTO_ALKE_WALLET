// información GENERAL
function getContacts() {
    const c = localStorage.getItem('contacts');
    return c ? JSON.parse(c) : [];
}

function saveContacts(c) {
    localStorage.setItem('contacts', JSON.stringify(c));
}

function getTransactions() {
    const t = localStorage.getItem('transactions');
    return t ? JSON.parse(t) : [];
}

function saveTransactions(t) {
    localStorage.setItem('transactions', JSON.stringify(t));
}

function addTransaction(type, amount, details) {
    const t = getTransactions();
    t.unshift({
        id: Date.now(),
        type,
        amount,
        date: new Date().toISOString(),
        details
    });
    saveTransactions(t);
}
// RENDERIZA CONTACTOS
function renderContacts(filter = "") {
    const list = document.getElementById("contactsList");
    list.innerHTML = "";

    const contacts = getContacts();

    const filtered = contacts.filter(c =>
        c.name.toLowerCase().includes(filter.toLowerCase()) ||
        c.alias.toLowerCase().includes(filter.toLowerCase())
    );

    filtered.forEach(contact => {
        const div = document.createElement("div");
        div.classList.add("contact-item");
        div.innerHTML = `
            <strong>${contact.name}</strong> (${contact.alias})
            <span>${contact.account}</span>
        `;

        div.addEventListener("click", () => {
            document.getElementById("contactSearch").value =
                `${contact.name} - ${contact.alias}`;
            document.getElementById("contactSearch").dataset.account = contact.account;
        });

        list.appendChild(div);
    });
}

// AGREGAR CONTACTO
document.addEventListener("DOMContentLoaded", () => {

    renderContacts();

    // Guardar contacto
    document.getElementById("addContactForm").addEventListener("submit", (e) => {
        e.preventDefault();

        const name = document.getElementById("contactName").value.trim();
        const alias = document.getElementById("contactAlias").value.trim();
        const account = document.getElementById("contactAccount").value.trim();

        if (!name || !alias || !account) return;

        const contacts = getContacts();
        contacts.push({ name, alias, account });
        saveContacts(contacts);

        renderContacts();

        $("#contactModal").modal("hide");
    });

       // BUSCADOR CON AUTOCOMPLETAR
       $("#contactSearch").on("input", function () {
        renderContacts(this.value);
    });

    
    // ENVIAR DINERO
        document.getElementById("sendMoneyForm").addEventListener("submit", (e) => {
        e.preventDefault();

        const selectedAccount = document.getElementById("contactSearch").dataset.account;
        const amount = parseFloat(document.getElementById("amount").value);
        let balance = parseFloat(localStorage.getItem("userBalance")) || 0;

        if (!selectedAccount) {
            alert("Seleccione un contacto válido.");
            return;
        }

        if (isNaN(amount) || amount <= 0) {
            alert("Ingrese un monto válido.");
            return;
        }

        if (amount > balance) {
            alert("Fondos insuficientes.");
            return;
        }

        balance -= amount;

        localStorage.setItem("userBalance", balance);

        addTransaction("Envío", amount, `Enviado a cuenta ${selectedAccount}`);

        alert("Transferencia realizada con éxito.");

        window.location.href = "menu.html";
    });

});
