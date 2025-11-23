// Usuario de prueba para simular login
const demoUser = {
    username: "admin",
    password: "12345"
};

document.addEventListener("DOMContentLoaded", () => {

    const form = document.getElementById("loginForm");

    form.addEventListener("submit", (e) => {
        e.preventDefault();

        const user = document.getElementById("username").value.trim();
        const pass = document.getElementById("password").value.trim();

        // Validación simple
        if (user === demoUser.username && pass === demoUser.password) {

            localStorage.setItem("loggedUser", user);

            // Si no existe saldo inicial, crear uno
            if (!localStorage.getItem("userBalance")) {
                localStorage.setItem("userBalance", "0");
            }

            // Redirigir al menú
            window.location.href = "menu.html";

        } else {
            alert("Credenciales incorrectas. Intente nuevamente.");
        }
    });

});
