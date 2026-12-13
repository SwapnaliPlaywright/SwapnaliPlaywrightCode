class BankAccount
{
    private balance:number=5000;
    deposit(amount:number){
        this.balance=this.balance+amount;
    }

    getbalance()
    {
        return this.balance;
    }
}
let account=new BankAccount();
account.deposit(1000);
console.log(account.getbalance())
account.deposit(3000);
console.log(account.getbalance());