let balance = 4000;

// Process deposit & withdraw
document.getElementById("btn").addEventListener("click", function () {

    let deposit = Number(document.getElementById("deposit").value);
    let withdraw = Number(document.getElementById("withdraw").value);

    // Deposit
    if (deposit > 0) {
        balance += deposit;
    }

    // Withdraw
    if (withdraw > 0) {
        if (withdraw > balance) {
            document.getElementById("output").innerHTML = "❌ Insufficient Balance";
            return;
        }
        balance -= withdraw;
    }

    document.getElementById("output").innerHTML = "Transaction completed ✔️";

    document.getElementById("deposit").value = "";
    document.getElementById("withdraw").value = "";
});


// Show balance ONLY when button clicked
document.getElementById("showBalance").addEventListener("click", function () {
    document.getElementById("output").innerHTML = "💰 Current Balance: " + balance + "$";
});