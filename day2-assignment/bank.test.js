const {
    receiveMoney,
    sendMoney,
    addTransaction
} = require('./bank');

function createTestAccount() {
    return {
        accountNumber: "123",
        balance: 1000,
        transactions: []
    };
}

test("receiveMoney increases balance", () => {
    const account = createTestAccount();
    receiveMoney(account, 500);

    expect(account.balance).toBe(1500);
});

test("sendMoney reduces balance", () => {
    const account = createTestAccount();
    sendMoney(account, 300);

    expect(account.balance).toBe(700);
});

test("sendMoney throws error if insufficient funds", () => {
    const account = createTestAccount();

    expect(() => sendMoney(account, 2000)).toThrow("Insufficient funds");
});

test("addTransaction adds transaction to history", () => {
    const account = createTestAccount();
    addTransaction(account, "Sent 300");

    expect(account.transactions.length).toBe(1);
});