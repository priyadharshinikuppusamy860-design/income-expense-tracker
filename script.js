
const form = document.getElementById("transactionForm");

const descriptionInput = document.getElementById("description");
const amountInput = document.getElementById("amount");
const typeInput = document.getElementById("type");

const transactionList = document.getElementById("transactionList");

let transactions = JSON.parse(localStorage.getItem("transactions")) || [];

function updateSummary() {
    let income = 0;
    let expenses = 0;

    transactions.forEach(function(transaction) {
        if (transaction.type === "income") {
            income += transaction.amount;
        } else {
            expenses += transaction.amount;
        }
    });

    const balance = income - expenses;
    const savings = Math.max(0, balance);

    document.getElementById("income").textContent =
        "₹" + income.toFixed(2);

    document.getElementById("expenses").textContent =
        "₹" + expenses.toFixed(2);

    document.getElementById("balance").textContent =
        "₹" + balance.toFixed(2);

    document.getElementById("savings").textContent =
        "₹" + savings.toFixed(2);
}

function displayTransactions() {
    transactionList.innerHTML = "";

    if (transactions.length === 0) {
        transactionList.innerHTML = "<li>No transactions yet. Add your first transaction!</li>";
        return;
    }

    transactions.forEach(function(transaction, index) {
        const li = document.createElement("li");

        li.innerHTML = `
            <span>
                ${transaction.description} -
                ₹${transaction.amount.toFixed(2)}
                (${transaction.type})
            </span>
            <button onclick="deleteTransaction(${index})">Delete</button>
        `;

        transactionList.appendChild(li);
    });
}

form.addEventListener("submit", function(event) {
    event.preventDefault();

    const description = descriptionInput.value.trim();
    const amount = Number(amountInput.value);
    const type = typeInput.value;

    if (description === "" || !Number.isFinite(amount) || amount <= 0) {
        alert("Please enter a valid description and amount!");
        return;
    }

    const transaction = {
        description: description,
        amount: amount,
        type: type
    };

    transactions.push(transaction);

    localStorage.setItem("transactions", JSON.stringify(transactions));

    form.reset();

    displayTransactions();
    updateSummary();
});

function deleteTransaction(index) {
    transactions.splice(index, 1);

    localStorage.setItem("transactions", JSON.stringify(transactions));

    displayTransactions();
    updateSummary();
}

displayTransactions();
updateSummary();
