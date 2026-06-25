// ADD EXPENSE

const form = document.getElementById("expenseForm");

if (form) {

form.addEventListener("submit", function (e) {

    e.preventDefault();

    fetch("http://localhost:8080/expenses", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            name: document.getElementById("name").value,
            category: document.getElementById("category").value,
            amount: document.getElementById("amount").value,
            date: document.getElementById("date").value
        })
    })
    .then(response => response.json())
    .then(data => {
        alert("Expense Added Successfully");
        window.location.href = "expenses.html";
    })
    .catch(error => {
        console.error(error);
        alert("Error Saving Expense");
    });

});

}

// VIEW EXPENSES

const tableBody =
document.querySelector("#expenseTable tbody");

if (tableBody) {

fetch("http://localhost:8080/expenses")
    .then(response => response.json())
    .then(expenses => {

        tableBody.innerHTML = "";

        expenses.forEach(expense => {

            let row = `
            <tr>
                <td>${expense.name}</td>
                <td>${expense.category}</td>
                <td>${expense.amount}</td>
                <td>${expense.date}</td>
                <td></td>
            </tr>
            `;

            tableBody.innerHTML += row;
        });

    });

}

// DASHBOARD

function updateDashboard() {

fetch("http://localhost:8080/expenses")
    .then(response => response.json())
    .then(expenses => {

        let total = 0;

        expenses.forEach(expense => {
            total += Number(expense.amount);
        });

        let budget =
            Number(localStorage.getItem("budget")) || 0;

        let remaining = budget - total;

        document.getElementById("budget").innerText =
            "Rs." + budget;

        document.getElementById("totalExpense").innerText =
            "Rs." + total;

        document.getElementById("transactionCount").innerText =
            expenses.length;

        document.getElementById("remaining").innerText =
            "Rs." + remaining;
    });

}

if (document.getElementById("totalExpense")) {
updateDashboard();
}

// BUDGET

const budgetForm =
document.getElementById("budgetForm");

if (budgetForm) {

let savedBudget =
    localStorage.getItem("budget");

if (savedBudget) {
    document.getElementById("budgetAmount").value =
        savedBudget;
}

budgetForm.addEventListener("submit", function (e) {

    e.preventDefault();

    let budget =
        document.getElementById("budgetAmount").value;

    localStorage.setItem("budget", budget);

    alert("Budget Saved Successfully");

    window.location.href = "dashboard.html";
});

}

// ANALYSIS

const analysisTable =
document.querySelector("#analysisTable tbody");

if (analysisTable) {

fetch("http://localhost:8080/expenses")
    .then(response => response.json())
    .then(expenses => {

        let categoryTotals = {};

        expenses.forEach(expense => {

            if (!categoryTotals[expense.category]) {
                categoryTotals[expense.category] = 0;
            }

            categoryTotals[expense.category] +=
                Number(expense.amount);
        });

        for (let category in categoryTotals) {

            let row = `
            <tr>
                <td>${category}</td>
                <td>Rs.${categoryTotals[category]}</td>
            </tr>
            `;

            analysisTable.innerHTML += row;
        }
    });

}

// CHARTS

const chartCanvas =
document.getElementById("expenseChart");

if (chartCanvas) {

fetch("http://localhost:8080/expenses")
    .then(response => response.json())
    .then(expenses => {

        let categoryTotals = {};

        expenses.forEach(expense => {

            if (!categoryTotals[expense.category]) {
                categoryTotals[expense.category] = 0;
            }

            categoryTotals[expense.category] +=
                Number(expense.amount);
        });

        let labels = Object.keys(categoryTotals);
        let data = Object.values(categoryTotals);

        new Chart(chartCanvas, {
            type: "pie",
            data: {
                labels: labels,
                datasets: [{
                    data: data
                }]
            }
        });
    });

}