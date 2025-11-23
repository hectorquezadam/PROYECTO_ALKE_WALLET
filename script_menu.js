document.addEventListener("DOMContentLoaded", () => {

    //  usuario validación
    const loggedUser = localStorage.getItem("loggedUser");

    if (!loggedUser) {
        window.location.href = "index.html";
        return;
    }

    // Mostrar nombre en pantalla
    document.getElementById("usernameDisplay").textContent = loggedUser;

    // Cargar saldo
    const saldo = parseFloat(localStorage.getItem("userBalance")) || 0;
    document.getElementById("balanceAmount").textContent = `$${saldo.toFixed(2)}`;

    // Mostrar animación jQuery
    $("#menuBox").fadeIn(600);

    // Botón cerrar sesión
    document.getElementById("logoutBtn").addEventListener("click", () => {
        localStorage.removeItem("loggedUser");
        window.location.href = "index.html";
    });

});
