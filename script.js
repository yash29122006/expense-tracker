window.onload = function () {
  renderExpenses();
};

function addExpense() {
  const name = document.getElementById("expenseName").value.trim();
  const amount = parseFloat(document.getElementById("expenseAmount").value);
  const category = document.getElementById("expenseCategory").value;

  if (!name || isNaN(amount) || amount <= 0 || !category) {
    alert("Please fill all fields correctly.");
    return;
  }

  // Get existing expenses from LocalStorage
  const expenses = getExpenses();

  // Create new expense object
  const expense = {
    id: Date.now(),
    name: name,
    amount: amount,
    category: category
  };

  expenses.push(expense);
  localStorage.setItem("expenses", JSON.stringify(expenses));

  // Clear inputs
  document.getElementById("expenseName").value = "";
  document.getElementById("expenseAmount").value = "";
  document.getElementById("expenseCategory").value = "";

  renderExpenses();
}

function deleteExpense(id) {
  let expenses = getExpenses();
  expenses = expenses.filter(e => e.id !== id);
  localStorage.setItem("expenses", JSON.stringify(expenses));
  renderExpenses();
}

function getExpenses() {
  return JSON.parse(localStorage.getItem("expenses")) || [];
}

function renderExpenses() {
  const expenses = getExpenses();
  const tbody = document.getElementById("expenseBody");
  tbody.innerHTML = "";

  let total = 0;

  expenses.forEach((expense, index) => {
    total += expense.amount;
    const row = `
      <tr>
        <td>${index + 1}</td>
        <td>${expense.name}</td>
        <td>₹${expense.amount.toFixed(2)}</td>
        <td>${expense.category}</td>
        <td><button class="delete-btn" onclick="deleteExpense(${expense.id})">Delete</button></td>
      </tr>
    `;
    tbody.innerHTML += row;
  });

  document.getElementById("totalAmount").textContent = "₹" + total.toFixed(2);
}
