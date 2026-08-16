const transactionHistory = [];

const typeLabels = {
  'add-money': 'Add Money',
  cashout: 'Cashout',
  transfer: 'Transfer Money',
  'pay-bill': 'Pay Bill',
  bonus: 'Get Bonus',
};

const typeIcons = {
  'add-money': 'fa-arrow-down',
  cashout: 'fa-arrow-up',
  transfer: 'fa-right-left',
  'pay-bill': 'fa-file-invoice-dollar',
  bonus: 'fa-gift',
};

function addTransaction({ type, amount, meta }) {
  transactionHistory.push({ type, amount, meta, time: new Date() });
  renderTransactions();
}

function renderTransactions() {
  const list = document.getElementById('transaction-list');
  const empty = document.getElementById('transaction-empty');
  if (!list) return;

  if (transactionHistory.length === 0) {
    list.innerHTML = '';
    empty.classList.remove('hidden');
    return;
  }

  empty.classList.add('hidden');
  list.innerHTML = transactionHistory
    .map((t) => {
      const sign = t.type === 'add-money' || t.type === 'bonus' ? '+' : '-';
      const color = sign === '+' ? 'text-success' : 'text-error';
      return `<div class="card bg-base-100 w-full shadow rounded-2xl">
        <div class="card-body py-4 flex-row items-center gap-3">
          <div class="w-10 h-10 rounded-full bg-base-200 grid place-items-center">
            <i class="fa-solid ${typeIcons[t.type]}"></i>
          </div>
          <div class="flex-1">
            <h3 class="font-bold">${typeLabels[t.type]}</h3>
            <p class="text-xs text-neutral/50">${t.meta} &bull; ${t.time.toLocaleString()}</p>
          </div>
          <p class="font-bold ${color}">${sign}$${t.amount}</p>
        </div>
      </div>`;
    })
    .reverse()
    .join('');
}
