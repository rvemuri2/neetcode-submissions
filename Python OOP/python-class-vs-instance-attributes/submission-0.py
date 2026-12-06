class BankAccount: 
    total_accounts = 0
    total_balance = 0

    def __init__(self, name, balance) -> None:
        self.name = name
        self.balance = balance
        BankAccount.total_accounts += 1
        BankAccount.total_balance += self.balance
    

a = BankAccount("Alice", 1000)
b = BankAccount("Bob", 2000)
# TODO: Create two accounts
# TODO: Print the information using the mentioned format

print("Alice's balance: $" + str(a.balance))
print("Bob's balance: $" + str(b.balance))
print("Total Accounts: " + str(BankAccount.total_accounts))
print("Total Balance: $" + str(BankAccount.total_balance))