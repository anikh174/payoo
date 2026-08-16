//machine id -> input value
function getValueFormInput(id) {
  const input = document.getElementById(id);
  return input.value;
}

//machine ->balance
function getBalance() {
  const balanceElement = document.getElementById('balance');
  return Number(balanceElement.innerText);
}

//machine value -> set balance
function setBalance(value) {
  const balanceElement = document.getElementById('balance');
  balanceElement.innerText = value;
  const toggle = document.getElementById('toggle-balance');
  if (toggle) toggle.dataset.value = value;
}

//machine id > hide all > show id
function showOnly(id) {
  const sections = document.querySelectorAll('.service-section');
  sections.forEach((section) => section.classList.add('hidden'));

  const selected = document.getElementById(id);
  if (selected) selected.classList.remove('hidden');

  document.querySelectorAll('.nav-item').forEach((btn) => {
    if (btn.dataset.target === id) btn.classList.add('nav-active');
    else btn.classList.remove('nav-active');
  });

  if (id === 'transactions' && typeof renderTransactions === 'function') {
    renderTransactions();
  }
}

//toast notification
function showToast(message, type = 'success') {
  let container = document.getElementById('toast-container');
  if (!container) {
    container = document.createElement('div');
    container.id = 'toast-container';
    document.body.appendChild(container);
  }

  const icons = {
    success: 'fa-circle-check',
    error: 'fa-circle-xmark',
    info: 'fa-circle-info',
  };

  const toast = document.createElement('div');
  toast.className = `toast-item ${type}`;
  toast.innerHTML = `<i class="fa-solid ${icons[type] || icons.info} toast-icon"></i><span>${message}</span>`;
  container.appendChild(toast);

  requestAnimationFrame(() => toast.classList.add('show'));
  setTimeout(() => {
    toast.classList.remove('show');
    setTimeout(() => toast.remove(), 350);
  }, 3000);
}

//pin visibility toggle
document.querySelectorAll('.toggle-pin').forEach((btn) => {
  btn.addEventListener('click', function () {
    const input = document.getElementById(this.dataset.target);
    const isPassword = input.type === 'password';
    input.type = isPassword ? 'text' : 'password';
    this.innerHTML = isPassword
      ? '<i class="fa-solid fa-eye-slash"></i>'
      : '<i class="fa-solid fa-eye"></i>';
  });
});

//balance visibility toggle
const toggleBalance = document.getElementById('toggle-balance');
if (toggleBalance) {
  toggleBalance.addEventListener('click', function () {
    const balanceEl = document.getElementById('balance');
    if (this.dataset.hidden === 'true') {
      balanceEl.innerText = this.dataset.value;
      this.dataset.hidden = 'false';
      this.innerHTML = '<i class="fa-solid fa-eye"></i>';
    } else {
      this.dataset.value = balanceEl.innerText;
      balanceEl.innerText = '••••';
      this.dataset.hidden = 'true';
      this.innerHTML = '<i class="fa-solid fa-eye-slash"></i>';
    }
  });
}
