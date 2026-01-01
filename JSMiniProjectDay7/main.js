// main.js
import { budget } from "./budget.js";

document.getElementById("addIncome").onclick = function () {
    let amount = Number(document.getElementById("income").value);
    if (amount > 0) {
        budget.addIncome(amount);
        updateUI();
    }
};

document.getElementById("addExpense").onclick = function () {
    let amount = Number(document.getElementById("expense").value);
    if (amount > 0) {
        budget.addExpense(amount);
        updateUI();
    }
};

function updateUI() {
    document.getElementById("totalIncome").innerText =
        budget.getTotalIncome();

    document.getElementById("totalExpense").innerText =
        budget.getTotalExpense();

    document.getElementById("balance").innerText =
        budget.getBalance();
}