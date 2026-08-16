// Get the form

const expenseForm = document.getElementById("expenseForm");


// Listen for form submission

expenseForm.addEventListener("submit", function (event) {

    // Stop page from refreshing

    event.preventDefault();


    // Get input values

    const amount =
        document.getElementById("amount").value;

    const category =
        document.getElementById("category").value;

    const description =
        document.getElementById("description").value;

    const date =
        document.getElementById("date").value;


    // Create expense object

    const expense = {

        id: Date.now(),

        amount: Number(amount),

        category: category,

        description: description,

        date: date

    };


    // Get old expenses from localStorage

    let expenses =
        JSON.parse(
            localStorage.getItem("expenses")
        ) || [];


    // Add new expense to array

    expenses.push(expense);


    // Save updated array

    localStorage.setItem(
        "expenses",
        JSON.stringify(expenses)
    );


    // Redirect to dashboard

    window.location.href = "../index.html";

});