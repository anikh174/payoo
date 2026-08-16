document.getElementById('cashout-btn').addEventListener('click', function () {
  //1- get the agent number
  const cashoutNumber = getValueFormInput('cashout-number');
  if (cashoutNumber.length !== 11) {
    showToast('Invalid agent number', 'error');
    return;
  }

  //2- get the amount
  const cashoutAmount = Number(getValueFormInput('cashout-amount'));
  if (cashoutAmount <= 0) {
    showToast('Enter a valid amount', 'error');
    return;
  }

  //3- get the pin verify
  const pin = getValueFormInput('cashout-pin');
  if (pin !== '1234') {
    showToast('Invalid PIN', 'error');
    return;
  }

  //4- calculate new balance
  const currentBalance = getBalance();
  const newBalance = currentBalance - cashoutAmount;
  if (newBalance < 0) {
    showToast('Insufficient balance', 'error');
    return;
  }

  //5- set balance and record transaction
  setBalance(newBalance);
  addTransaction({
    type: 'cashout',
    amount: cashoutAmount,
    meta: `Agent ${cashoutNumber}`,
  });
  showToast(`$${cashoutAmount} cashed out`, 'success');
});
