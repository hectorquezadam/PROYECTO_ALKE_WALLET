// OBTENER LAS TRANSACCIONES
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

function loadCurrentBalance() {
  const input = document.getElementById("currentBalance");
  const balance = parseFloat(localStorage.getItem('userBalance')) || 0;
  input.value = balance;
}

function handleDeposit(e) {
  e.preventDefault();

  let depositAmount = parseFloat(document.getElementById('depositAmount').value);
  let balance = parseFloat(localStorage.getItem('userBalance')) || 0;

  if (isNaN(depositAmount) || depositAmount <= 0) {
    console.error("Monto inválido");
    return;
  }

  let newBalance = balance + depositAmount;

  addTransaction('Depósito', depositAmount, 'Depósito realizado por el usuario');
  localStorage.setItem('userBalance', newBalance);

  console.log("Depósito exitoso", depositAmount);

  setTimeout(() => {
    window.location.href = './menu.html';
  }, 1200);
}

document.addEventListener('DOMContentLoaded', () => {
  loadCurrentBalance();

  const form = document.getElementById('depositForm');
  form.addEventListener('submit', handleDeposit);
});
