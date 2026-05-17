let balance = 10000;

let pin = 1234;

function updateBalance() {

    document.getElementById("balance").innerHTML =
        "Current Balance: Rs. " + balance;
}

function checkBalance() {

    alert("Your current balance is Rs. " + balance);
}

function withdrawMoney() {

    let amount = parseInt(prompt("Enter amount to withdraw:"));

    if (amount > balance) {

        alert("Insufficient Balance");
    }

    else if (amount <= 0 || isNaN(amount)) {

        alert("Invalid Amount");
    }

    else {

        balance = balance - amount;

        alert("Withdrawal Successful");

        updateBalance();
    }
}

function depositMoney() {

    let enteredPin = parseInt(prompt("Enter your PIN:"));

    if (enteredPin == pin) {

        let amount = parseInt(prompt("Enter amount to deposit:"));

        if (amount <= 0 || isNaN(amount)) {

            alert("Invalid Amount");
        }

        else {

            balance = balance + amount;

            alert("Deposit Successful");

            updateBalance();
        }
    }

    else {

        alert("Incorrect PIN");
    }
}