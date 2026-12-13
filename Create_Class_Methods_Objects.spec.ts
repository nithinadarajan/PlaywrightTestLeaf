//output done

// BankAccount class: groups account details and basic account operations
class BankAccount {
  accountNumber: number;
  accountHolderName: string;
  balance: number;

  // Constructor: runs when an object is created with "new"
  constructor(accountNumber: number, accountHolderName: string, balance: number) {
    this.accountNumber = accountNumber;
    this.accountHolderName = accountHolderName;
    this.balance = balance;
  }

  // Displays the account information
  displayAccountDetails(): void {
    console.log("---------------------------");
    console.log(`Account Number : ${this.accountNumber}`);
    console.log(`Account Holder : ${this.accountHolderName}`);
    console.log(`Balance        : ${this.balance}`);
  }

  // Adds money to the balance
  deposit(amount: number): void {
    if (amount <= 0) {
      console.log("Deposit amount must be greater than 0");
      return;
    }
    this.balance = this.balance + amount;
    console.log(`Deposited ${amount}. New balance: ${this.balance}`);
  }

  // Deducts money from the balance if enough funds are available
  withdraw(amount: number): void {
    if (amount <= 0) {
      console.log("Withdrawal amount must be greater than 0");
      return;
    }
    if (amount > this.balance) {
      console.log(`Insufficient balance. Cannot withdraw ${amount}`);
      return;
    }
    this.balance = this.balance - amount;
    console.log(`Withdrew ${amount}. New balance: ${this.balance}`);
  }
}

// Create objects from the BankAccount class
let account1 = new BankAccount(1001, "Nithi", 5000);
let account2 = new BankAccount(1002, "Priya", 10000);

// account1: display -> deposit -> withdraw -> display updated balance
account1.displayAccountDetails();
account1.deposit(2000);
account1.withdraw(1500);
account1.displayAccountDetails();

// account2: display -> deposit -> withdraw -> display updated balance
account2.displayAccountDetails();
account2.deposit(3000);
account2.withdraw(4000);
account2.displayAccountDetails();