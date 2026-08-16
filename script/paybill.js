document.getElementById("pay-bill-btn").addEventListener("click", function () {
  //1- get the biller
  const biller = getValueFormInput("pay-bill-biller");
  if (biller === "Select Biller") {
    alert("Please select a biller");
    return;
  }

  //2- get the bill account number
  const billNumber = getValueFormInput("pay-bill-number");
  if (billNumber.length !== 11) {
    alert("Invalid bill account number");
    return;
  }

  //3- get the amount, valid, convert to number
  const amount = Number(getValueFormInput("pay-bill-amount"));
  if (amount <= 0) {
    alert("Invalid Amount");
    return;
  }

  //4- get the current balance and check sufficient funds
  const currentBalance = getBalance();
  if (currentBalance - amount < 0) {
    alert("Insufficient Balance");
    return;
  }

  //5- get the pin verify
  const pin = getValueFormInput("pay-bill-pin");
  if (pin !== "1234") {
    alert("Invalid Pin");
    return;
  }

  //6- true, set balance and record transaction
  setBalance(currentBalance - amount);
  addTransaction({
    type: "pay-bill",
    amount,
    meta: `${biller} &bull; ${billNumber}`,
  });
  alert(`Bill paid to ${biller}`);
});
