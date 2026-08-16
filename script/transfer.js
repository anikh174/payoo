document.getElementById('transfer-btn').addEventListener('click', function () {
  //1- get the recipient number
  const recipientNumber = getValueFormInput('transfer-number');
  if (recipientNumber.length !== 11) {
    showToast('Invalid recipient number', 'error');
    return;
  }

  //2- get the amount
  const amount = Number(getValueFormInput('transfer-amount'));
  if (amount <= 0) {
    showToast('Enter a valid amount', 'error');
    return;
  }

  //3- get the pin verify
  const pin = getValueFormInput('transfer-pin');
  if (pin !== '1234') {
    showToast('Invalid PIN', 'error');
    return;
  }

  //4- get the current balance and check sufficient funds
  const currentBalance = getBalance();
  if (currentBalance - amount < 0) {
    showToast('Insufficient balance', 'error');
    return;
  }

  //5- set balance and record transaction
  setBalance(currentBalance - amount);
  addTransaction({
    type: 'transfer',
    amount,
    meta: `To ${recipientNumber}`,
  });
  showToast(`$${amount} sent to ${recipientNumber}`, 'success');
});
