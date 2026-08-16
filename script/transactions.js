const transactionHistory = [];

const typeConfig = {
  'add-money': {
    label: 'Add Money',
    icon: 'fa-arrow-down',
    chip: 'bg-emerald-100 text-emerald-600',
    sign: '+',
  },
  cashout: {
    label: 'Cashout',
    icon: 'fa-arrow-up',
    chip: 'bg-rose-100 text-rose-500',
    sign: '-',
  },
  transfer: {
    label: 'Transfer Money',
    icon: 'fa-right-left',
    chip: 'bg-sky-100 text-sky-600',
    sign: '-',
  },
  'pay-bill': {
    label: 'Pay Bill',
    icon: 'fa-file-invoice-dollar',
    chip: 'bg-violet-100 text-violet-600',
    sign: '-',
  },
  bonus: {
    label: 'Get Bonus',
    icon: 'fa-gift',
    chip: 'bg-amber-100 text-amber-600',
    sign: '+',
  },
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
      const cfg = typeConfig[t.type] || typeConfig['add-money'];
      return `
        <div class="flex items-center gap-3 bg-white border border-slate-100 rounded-2xl p-4 shadow-sm hover:shadow-md transition-shadow">
          <div class="w-11 h-11 rounded-xl ${cfg.chip} grid place-items-center shrink-0">
            <i class="fa-solid ${cfg.icon}"></i>
          </div>
          <div class="flex-1 min-w-0">
            <h3 class="font-semibold text-sm text-slate-800">${cfg.label}</h3>
            <p class="text-xs text-slate-400 truncate">${t.meta} • ${t.time.toLocaleString()}</p>
          </div>
          <p class="font-bold text-sm ${cfg.chip.split(' ')[1]}">${cfg.sign}$${t.amount}</p>
        </div>`;
    })
    .reverse()
    .join('');
}
