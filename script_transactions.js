// FUNCIONES BÁSICAS

function getTransactions() {
    const t = localStorage.getItem('transactions');
    return t ? JSON.parse(t) : [];
}

// Formato fecha
function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleString("es-CL", {
        day: "2-digit",
        month: "short",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit"
    });
}

// Formato Moneda
function formatCurrency(value) {
    return new Intl.NumberFormat("es-CL", {
        currency: "CLP",
        style: "currency",
        minimumFractionDigits: 0
    }).format(Math.abs(value));
}

// RENDERIZAR LOS MOVIMIENTOS EN TARJETAS
function renderTransactions() {
    const container = document.getElementById("listMoves");
    container.innerHTML = "";

    const moves = getTransactions();

    if (moves.length === 0) {
        container.innerHTML = `
            <div class="alert alert-info text-center">
                No hay movimientos registrados.
            </div>
        `;
        return;
    }

    moves.forEach(m => {
        const div = document.createElement("div");
        div.classList.add("card-move");

        const positive = m.amount >= 0;

        div.innerHTML = `
            <div class="type">${m.type}</div>
            <div class="date">${formatDate(m.date)}</div>
            <div class="${positive ? "amount-pos" : "amount-neg"}">
                ${positive ? "+" : "-"} ${formatCurrency(m.amount)}
            </div>
            <div class="text-muted" style="font-size: 0.85em;">
                ${m.details}
            </div>
        `;

        container.appendChild(div);
    });
}

// INICIALIZA AL CARGAR PÁGINA
document.addEventListener("DOMContentLoaded", renderTransactions);
