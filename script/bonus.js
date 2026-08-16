document.getElementById('bonus-btn').addEventListener('click', function () {
  //1- get the promo code
  const code = getValueFormInput('bonus-code').trim().toUpperCase();

  //2- valid promo codes
  const bonusMap = {
    BONUS100: 100,
    BONUS200: 200,
    PAYOO500: 500,
  };

  //3- invalid code
  if (!bonusMap[code]) {
    showToast('Invalid promo code', 'error');
    return;
  }

  //4- valid code, add bonus to balance and record transaction
  const bonus = bonusMap[code];
  setBalance(getBalance() + bonus);
  addTransaction({ type: 'bonus', amount: bonus, meta: `Code ${code}` });
  showToast(`$${bonus} bonus claimed`, 'success');
});
