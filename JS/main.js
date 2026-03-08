let Go = confirm("Welcome uesr to Banking System \n Do you create account")


let fullname = prompt("Enter your fullname")
let ID = prompt("Enter your National ID")
let Age = prompt("Enter your Age")
let Account = prompt("Enter your acount type (saving / current / business)")
let Deposit = Number(prompt("Enter your Initial deposit amount"))
let bankaccount = {
    AN: Math.floor(100000 + Math.random() * 900000),
    fullname: fullname,
    ID: ID,
    Age: Age,
    Account: Account,
    balance: Deposit,
    transactionhistory: [],
    status: "active",
};



if (Age < 18) {

    alert("the account cannot be created.")

}

if (isNaN(Deposit) || Deposit < 0) {

    Deposit = Number(prompt(" invalid amount. you are enter vails deposit!"))

}

alert("Your account is creating successful!");
console.log("Account created");

function addTransaction(type, amount) {
    bankaccount.transactionhistory.push({
        type: type,
        amount: amount,
        date: new Date()

    });
}

let calcuateInterest = function () {
    let rate = 0;
    if (bankaccount.Account === "saving") {
        rate = 0.10;
    }
    else if (bankaccount.Account === "current") {
        rate = 0.05;
    }
    else if (bankaccount.Account === "business") {
        rate = 0.15;
    }
    let interest = bankaccount.balance * rate;
    alert(" expected yearly interest" +interest.toFixed(2));
};



let running = true; 
while (running){
let choice = prompt(`
    
1.Deposit money

2.Withdraw money

3.Check balance

4.View transaction history

5.Calculate yearly interest

6.Close account

7.Exit
Enter option number`);
  
switch(choice){
    case"1":
    if(bankaccount.status==="closed"){
        alert("Account is closed");
        break;
    }
    let deposit=Number(prompt("Enter your deposit amount"));
    if(isNaN(deposit) || deposit <=0){
        alert("invalid amount");
        break;
    }

    bankaccount.balance +=deposit;
    addTransaction("deposit" , deposit);
    alert("deposit successful");
    break;




    case"2":
      if(bankaccount.status==="closed"){
        alert("Account is closed");
        break;
    } let Withdraw =Number(prompt("Enter your withdraw  amount"));
    if(isNaN(Withdraw) || Withdraw <=0){
        alert("invalid amount");
        break;
    }
    if(Withdraw> bankaccount.balance){
        alert("insuficient balance");
    }

    else{
        bankaccount.balance -=Withdraw;
        addTransaction("withdraw", Withdraw);
        alert("withdraw successful");
    }
    break;


    case"3":
    alert("current balance" +bankaccount.balance);
    break;






    case"4":
    console.log("transaction history");
    console.table(bankaccount.transactionhistory);
    break;






    case"5":
    calcuateInterest();
    break;




    case"6":
    let confirmClose=confirm("Are you want to close account?");

     if(confirmClose){
        bankaccount.status="close";
        alert("account closed")
     }
     break;




     case"7":

     alert("Preparing account summary");

       setTimeout(() => {
        console.log("==final account summary==");
        console.log(bankaccount);
        
        
       }, 1000);

       running=false;
       break;
       default:
        alert("invalid option. try again");


    
  

    }
    
}