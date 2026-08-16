// Get expenses

let expenses =
    JSON.parse(
        localStorage.getItem("expenses")
    ) || [];


// Get elements

const expenseList =
    document.getElementById("expenseList");

const searchInput =
    document.getElementById("searchInput");

const categoryFilter =
    document.getElementById("categoryFilter");


// Display expenses

function displayExpenses() {

    const searchText =
        searchInput.value.toLowerCase();

    const category =
        categoryFilter.value;


    // Filter expenses

    const filteredExpenses =
        expenses.filter(function (expense) {


            const matchesSearch =
                expense.description
                    .toLowerCase()
                    .includes(searchText);


            const matchesCategory =
                category === "all" ||
                expense.category === category;


            return (
                matchesSearch &&
                matchesCategory
            );

        });


    // Clear list

    expenseList.innerHTML = "";


    // No expenses

    if (filteredExpenses.length === 0) {

        expenseList.innerHTML = `

            <div class="text-center py-16">

                <div class="text-5xl mb-4">
                    🧾
                </div>

                <h2 class="text-xl font-bold text-gray-700">
                    No expenses found
                </h2>

                <p class="text-gray-500 mt-2">
                    Try another search or add a new expense.
                </p>

            </div>

        `;

        return;

    }


    // Display expenses

    filteredExpenses.forEach(function (expense) {


        const item =
            document.createElement("div");


        item.className =
            "flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-5 border-b border-gray-100 hover:bg-gray-50";


        item.innerHTML = `

            <div class="flex items-center gap-4">


                <div class="w-12 h-12 bg-emerald-100 rounded-full flex items-center justify-center text-xl">

                    ${getIcon(expense.category)}

                </div>


                <div>

                    <h3 class="font-semibold text-gray-800">

                        ${expense.description}

                    </h3>


                    <p class="text-sm text-gray-500 mt-1">

                        ${expense.category}
                        •
                        ${formatDate(expense.date)}

                    </p>

                </div>

            </div>


            <div class="flex items-center justify-between gap-4">


                <span class="font-bold text-red-500">

                    - ₹${Number(expense.amount).toLocaleString("en-IN")}

                </span>


                <button

                    onclick="deleteExpense(${expense.id})"

                    class="px-3 py-2 bg-red-50 text-red-500 rounded-lg hover:bg-red-100"

                >

                    Delete

                </button>

            </div>

        `;


        expenseList.appendChild(item);

    });

}


// Get icon

function getIcon(category) {

    const icons = {

        Food: "🍔",

        Transport: "🚕",

        Shopping: "🛒",

        Entertainment: "🎬",

        Bills: "📄",

        Other: "📦"

    };


    return icons[category] || "📦";

}


// Format date

function formatDate(date) {

    return new Date(date).toLocaleDateString(
        "en-IN",
        {
            day: "numeric",
            month: "short",
            year: "numeric"
        }
    );

}


// Delete expense

function deleteExpense(id) {

    const confirmDelete =
        confirm(
            "Are you sure you want to delete this expense?"
        );


    if (!confirmDelete) {
        return;
    }


    expenses =
        expenses.filter(
            expense =>
                expense.id !== id
        );


    localStorage.setItem(
        "expenses",
        JSON.stringify(expenses)
    );


    displayExpenses();

}


// Search

searchInput.addEventListener(
    "input",
    displayExpenses
);


// Category filter

categoryFilter.addEventListener(
    "change",
    displayExpenses
);


// Initial display

displayExpenses();