document.getElementById('pay-bill-btn').addEventListener('click', function () {
  //1- get the biller
  const biller = getValueFormInput('pay-bill-biller');
  if (biller === 'Select Biller') {
    showToast('Please select a biller', 'error');
    return;
  }

  //2- get the bill account number
  const billNumber = getValueFormInput('pay-bill-number');
  if (billNumber.length !== 11) {
    showToast('Invalid bill account number', 'error');
    return;
  }

  //3- get the amount
  const amount = Number(getValueFormInput('pay-bill-amount'));
  if (amount <= 0) {
    showToast('Enter a valid amount', 'error');
    return;
  }

  //4- get the pin verify
  const pin = getValueFormInput('pay-bill-pin');
  if (pin !== '1234') {
    showToast('Invalid PIN', 'error');
    return;
  }

  //5- get the current balance and check sufficient funds
  const currentBalance = getBalance();
  if (currentBalance - amount < 0) {
    showToast('Insufficient balance', 'error');
    return;
  }

  //6- set balance and record transaction
  setBalance(currentBalance - amount);
  addTransaction({
    type: 'pay-bill',
    amount,
    meta: `${biller} • ${billNumber}`,
  });
  showToast(`$${amount} paid to ${biller}`, 'success');
});
