document.getElementById("transfer-btn").addEventListener("click", function () {
  //1- get the recipient number
  const recipientNumber = getValueFormInput("transfer-number");
  if (recipientNumber.length !== 11) {
    alert("Invalid recipient number");
    return;
  }

  //2- get the amount, valid, convert to number
  const amount = Number(getValueFormInput("transfer-amount"));
  if (amount <= 0) {
    alert("Invalid Amount");
    return;
  }

  //3- get the current balance and check sufficient funds
  const currentBalance = getBalance();
  if (currentBalance - amount < 0) {
    alert("Insufficient Balance");
    return;
  }

  //4- get the pin verify
  const pin = getValueFormInput("transfer-pin");
  if (pin !== "1234") {
    alert("Invalid Pin");
    return;
  }

  //5- true, set balance and record transaction
  setBalance(currentBalance - amount);
  addTransaction({ type: "transfer", amount, meta: `To ${recipientNumber}` });
  alert("Transfer successful");
});
