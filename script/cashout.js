document.getElementById("cashout-btn").addEventListener("click", function () {
  //1- get the agent number
  const cashoutNumber = getValueFormInput("cashout-number");
  if (cashoutNumber.length !== 11) {
    alert("invalid number");
    return;
  }

  //2- get the amount, valid, convert to number
  const cashoutAmount = getValueFormInput("cashout-amount");

  //4- calculate new balance
  const currentBalance = getBalance ();
  const newBalance = currentBalance - Number(cashoutAmount);
  if (newBalance < 0) {
    alert("Invalid Amount");
    return;
  }

  const pin = getValueFormInput("cashout-pin");
  if (pin === "1234") {
    alert("Cashout successful");
    setBalance(newBalance);
    addTransaction({
      type: "cashout",
      amount: Number(cashoutAmount),
      meta: `Agent ${cashoutNumber}`,
    });
  } else {
    alert("Invalid Pin");
    return;
  }
});

// document.getElementById('cashout-btn').addEventListener('click', function (){
//     //1- get the agent number
//     const cashoutNumberInput = document.getElementById('cashout-number');
//     const cashoutNumber = cashoutNumberInput.value;
//     console.log(cashoutNumber);

//     if(cashoutNumber.length != 11){
//         alert('Invalid Agent Number');
//         return;
//     }

//     //2- get the amount, valid, convert to number
//     const cashoutAmountInput = document.getElementById('cashout-amount');
//     const cashoutAmount = cashoutAmountInput.value;
//     console.log(cashoutAmount);

//     //3- get the current balance
//     const balanceElement = document.getElementById('balance');
//     const balance = balanceElement.innerText;
//     //console.log(balance);

//     //4- calculate new balance
//     const newBalance = Number(balance) - Number(cashoutAmount);
//     if(newBalance < 0){
//         alert('Invalid Amount');
//         return;
//     }
//     console.log(newBalance);

//     //5- get the pin verify
//     const cashoutPinInput = document.getElementById('cashout-pin');
//     const pin = cashoutPinInput.value;
//     if(pin === '1234'){
//         //5-1 true, show alert set Balance
//         alert('Cashout Successfull');

//         balanceElement.innerText = newBalance;
//         console.log(newBalance);
//     }

//     else{
//         //5-2 false, show error alert return
//         alert('Invalid Pin');
//         return;
//     }
// });
