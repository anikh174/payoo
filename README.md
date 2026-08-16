# Payoo MFS

A modern, mobile-first **Mobile Financial Services (MFS)** web app built with vanilla JavaScript, Tailwind CSS, and Font Awesome. It simulates a digital wallet with a premium fintech-style UI.

## Live Demo

<p align="center">
  <a href="https://payoo-steel.vercel.app">https://payoo-steel.vercel.app</a>
</p>

## Features

- **Secure Login** — mobile number + 4-digit PIN, with a password visibility toggle
- **Available Balance** — premium gradient balance card with a privacy toggle to hide/show your balance
- **Add Money** — load money from a bank (DBBL, IBBL, City Bank)
- **Cashout** — withdraw cash via an agent
- **Transfer Money** — send money to any 11-digit mobile number
- **Get Bonus** — claim bonuses with promo codes (`BONUS100`, `BONUS200`, `PAYOO500`)
- **Pay Bill** — pay Electricity, Water, Gas, or Internet bills
- **Transactions** — in-app history with colored type chips, amounts, and timestamps
- **Toast notifications** — modern feedback messages instead of browser alerts

## Demo Credentials

| Field          | Value         |
| -------------- | ------------- |
| Mobile Number  | `01518953763` |
| 4 Digit Pin    | `1234`        |

## Getting Started

No build step is required — open `index.html` in a browser (or serve the folder with any static server).

```bash
# e.g. with Python
python -m http.server 8080
# then visit http://localhost:8080
```

## Tech Stack

- HTML / CSS / JavaScript (vanilla, no framework)
- [Tailwind CSS](https://tailwindcss.com) (browser CDN)
- [Font Awesome](https://fontawesome.com) icons
- [Google Fonts](https://fonts.google.com) — Outfit

## Project Structure

```
payoo/
├── index.html            # Login page
├── home.html             # Dashboard, services, and forms
├── assets/               # Logo and icons
└── script/
    ├── machine.js        # Shared helpers (balance, toggles, toasts, view switching)
    ├── login.js          # Authentication logic
    ├── transactions.js   # Transaction history store + rendering
    ├── addMoney.js       # Add money feature
    ├── cashout.js        # Cashout feature
    ├── transfer.js       # Transfer money feature
    ├── bonus.js          # Get bonus feature
    └── paybill.js        # Pay bill feature
```

## How It Works

1. Sign in with the demo credentials on `index.html`.
2. On `home.html`, choose a service from the grid or the bottom navigation.
3. Fill in the details (recipient/agent/bill number, amount, and your PIN).
4. On success, your balance updates instantly and the transaction is recorded — viewable under **Transactions**.

> All data is in-memory (per session). Refreshing the page resets the balance and history to the defaults.
