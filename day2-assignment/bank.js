function receiveMoney(account, amount) {
    account.balance += amount;
    return account;
}

function sendMoney(account, amount) {
    if (amount > account.balance) {
        throw new Error("Insufficient funds");
    }

    account.balance -= amount;
    return account;
}

function addTransaction(account, transaction) {
    account.transactions.push(transaction);
    return account;
}

module.exports = {
    receiveMoney,
    sendMoney,
    addTransaction
};