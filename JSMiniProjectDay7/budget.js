function createBudget() {
    let incomes = [];
    let expenses = [];

    function addIncome(amount) {
        incomes.push(amount);
    }

    function addExpense(amount) {
        expenses.push(amount);
    }

    function getTotalIncome() {
        return incomes.reduce((sum, amt) => sum + amt, 0);
    }

    function getTotalExpense() {
        return expenses.reduce((sum, amt) => sum + amt, 0);
    }

    function getBalance() {
        return getTotalIncome() - getTotalExpense();
    }

    return {
        addIncome,
        addExpense,
        getTotalIncome,
        getTotalExpense,
        getBalance
    };
}

export const budget = createBudget();