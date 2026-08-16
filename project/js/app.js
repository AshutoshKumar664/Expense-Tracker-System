// Get expenses from localStorage

const expenses =
    JSON.parse(
        localStorage.getItem("expenses")
    ) || [];


// Get elements

const totalExpense =
    document.getElementById("totalExpense");

const expenseCount =
    document.getElementById("expenseCount");

const highestExpense =
    document.getElementById("highestExpense");


// Calculate total

const total =
    expenses.reduce(
        (sum, expense) => {

            return sum + Number(expense.amount);

        },
        0
    );


// Calculate highest expense

const highest =
    expenses.length > 0
        ? Math.max(
            ...expenses.map(
                expense =>
                    Number(expense.amount)
            )
        )
        : 0;


// Display data

totalExpense.textContent =
    `₹${total.toLocaleString("en-IN")}`;

expenseCount.textContent =
    expenses.length;

highestExpense.textContent =
    `₹${highest.toLocaleString("en-IN")}`;