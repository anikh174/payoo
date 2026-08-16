document.getElementById('add-money-btn').addEventListener('click', function () {
  //1- get bank
  const bankAccount = getValueFormInput('add-money-bank');
  if (bankAccount === 'Select Bank') {
    showToast('Please select a bank', 'error');
    return;
  }

  //2- get bank account number
  const accNo = getValueFormInput('add-money-number');
  if (accNo.length !== 11) {
    showToast('Invalid bank account number', 'error');
    return;
  }

  //3- get amount
  const amount = Number(getValueFormInput('add-money-amount'));
  if (amount <= 0) {
    showToast('Enter a valid amount', 'error');
    return;
  }

  //4- get pin verify
  const pin = getValueFormInput('add-money-pin');
  if (pin !== '1234') {
    showToast('Invalid PIN', 'error');
    return;
  }

  //5- calculate new balance and record transaction
  const currentBalance = getBalance();
  const newBalance = currentBalance + amount;
  setBalance(newBalance);
  addTransaction({
    type: 'add-money',
    amount,
    meta: `${bankAccount} • ${accNo}`,
  });
  showToast(`$${amount} added from ${bankAccount}`, 'success');
});
