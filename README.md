# Finova 💳

### A Modern Full-Stack Digital Wallet Application

Finova is a fintech web application built with **Next.js, TypeScript, MongoDB, and Paystack**. It provides a digital wallet experience where users can manage their wallet, add funds, transfer money to other Finova users, review transactions, and initiate bank withdrawals.

Built as a full-stack portfolio project, Finova demonstrates practical authentication, REST API development, database transactions, payment integration, transaction PIN security, and responsive user interface design.

> 🚧 **Project status:** Actively developed. Some features and payment workflows are still being improved.

## 📸 Application Preview

<!-- Replace this image with your actual dashboard screenshot. -->

![Finova Dashboard](./public/screenshots/dashboard.png)

*The Finova dashboard provides an overview of the wallet and recent financial activity.*

## ✨ Features

### 🔐 Authentication and Account Security

- User registration and login
- Password hashing with bcrypt
- JWT-based authentication
- HTTP-only authentication cookies
- Email verification
- Protected dashboard and API routes
- Transaction PIN setup and validation
- Failed PIN attempt limits and temporary locking

<!-- Add an authentication screenshot if available. -->

![Finova Authentication](./public/screenshots/security.png)

### 💰 Digital Wallet

- Automatic wallet creation
- Wallet balance display in Nigerian naira (NGN)
- Wallet balance updates following supported transactions
- Add-money workflow
- Wallet transaction records

![Finova Wallet Dashboard](./public/screenshots/dashboard.png)

### 💳 Add Money

- Paystack payment integration
- Payment initialization
- Payment verification
- Wallet crediting following successful payment verification
- Deposit transaction records

![Finova Add Money](./public/screenshots/add-money.png)

### 🔄 Send Money

- Transfer money to another Finova user
- Recipient lookup
- Sender balance validation
- Prevention of self-transfers
- Transaction PIN verification
- MongoDB transactions for related wallet updates
- Transaction references and records

![Finova Send Money](./public/screenshots/send-money.png)

### 🏦 Withdraw Money

- Nigerian bank selection
- Bank account number entry
- Account name resolution
- Withdrawal amount validation
- Wallet balance validation
- Transaction PIN verification
- Withdrawal transaction records and status handling

![Finova Withdrawals](./public/screenshots/withdraw.png)

*Automated bank payouts depend on the withdrawal processing and payment-provider integration being completed and verified.*

### 📊 Transaction History

- Credit and debit transaction records
- Transaction references
- Transaction status tracking
- Recent transactions grouped by date
- Transaction details
- Deposit, transfer, and withdrawal activity

![Finova Transaction History](./public/screenshots/transactions.png)

### 🔔 Notifications and Dashboard UI

- Notification dropdown
- Unread notification counts
- Mark-as-read functionality
- Responsive dashboard layout
- Mobile-friendly navigation
- Toast notifications
- Loading and error states
- Reusable shadcn/ui components
- Lucide icons and Tailwind CSS styling

![Finova Notifications](./public/screenshots/notifications.png)

## 🛠️ Tech Stack

| Category | Technologies |
|---|---|
| Frontend | Next.js, React, TypeScript |
| Styling | Tailwind CSS, shadcn/ui |
| Icons | Lucide React |
| Notifications | Sonner |
| Backend | Next.js App Router, Route Handlers, REST APIs |
| Authentication | JWT, HTTP-only cookies, bcrypt |
| Database | MongoDB, MongoDB Atlas |
| ODM | Mongoose |
| Payments | Paystack |
| Development | Git, GitHub, VS Code |

## 🏗️ Application Architecture

Finova uses the Next.js App Router for both its frontend and backend API endpoints.

```text
User
  |
  v
Next.js Frontend
  |
  v
API Route Handlers
  |
  +--> Authentication and Authorization
  |
  +--> Input Validation
  |
  +--> Business Logic
  |
  +--> Database Operations
  |
  +--> Payment Provider Integration
  |
  v
MongoDB / Paystack
  |
  v
API Response
  |
  v
Frontend Update
```

## 💸 How Financial Operations Work

### Add Money Flow

```text
User enters an amount
        |
        v
Payment initialization API
        |
        v
Paystack Checkout
        |
        v
Payment verification
        |
        v
Verified payment processed
        |
        v
Wallet credited and transaction recorded
```

The server must verify payment status and reference before crediting a wallet. A frontend redirect alone is not proof that a payment succeeded.

### Send Money Flow

```text
Sender enters recipient and amount
        |
        v
Validate recipient and transaction PIN
        |
        v
Check sender wallet balance
        |
        v
MongoDB transaction
        |
        +--> Debit sender wallet
        |
        +--> Credit recipient wallet
        |
        +--> Record transaction activity
        |
        v
Commit database transaction
```

Using a database transaction helps ensure related wallet updates succeed together or are rolled back together.

### Withdrawal Flow

```text
User selects a bank
        |
        v
Resolve account name
        |
        v
Enter amount and transaction PIN
        |
        v
Validate account, amount, and balance
        |
        v
Create withdrawal transaction
        |
        v
Process withdrawal according to its status
```

Actual bank payouts require a completed, tested payout integration and appropriate reconciliation and failure-handling logic.

## 🔒 Security Considerations

Security is an important part of Finova's development.

- Passwords are hashed before storage.
- JWT authentication uses HTTP-only cookies.
- Protected API routes enforce authentication.
- API inputs and financial amounts are validated.
- Transaction PINs are verified on the server.
- PIN attempts can be limited to reduce brute-force attempts.
- Wallet transfers use MongoDB transactions where supported.
- Payment verification is performed on the server.
- API credentials and database connection strings are stored in environment variables.

**Important:** These measures do not, by themselves, establish that the application is production-ready. Financial applications also need comprehensive authorization checks, idempotent payment processing, reconciliation, audit logs, monitoring, fraud prevention, and thorough security testing.

Never commit `.env.local` or expose private API keys in client-side code.

## 📁 Project Structure

```text
finova/
├── public/
│   └── screenshots/
│       ├── dashboard.png
│       ├── add-money.png
│       ├── send-money.png
│       ├── withdraw.png
│       ├── transactions.png
│       ├── security.png
│       └── notifications.png
│
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   ├── users/
│   │   │   ├── wallet/
│   │   │   ├── transactions/
│   │   │   ├── transfer/
│   │   │   ├── payments/
│   │   │   ├── banks/
│   │   │   └── withdraw/
│   │   │
│   │   ├── dashboard/
│   │   │   ├── add-money/
│   │   │   ├── send-money/
│   │   │   ├── withdraw/
│   │   │   └── transactions/
│   │   │
│   │   ├── login/
│   │   ├── signup/
│   │   └── page.tsx
│   │
│   ├── components/
│   ├── dbConfig/
│   ├── helpers/
│   └── models/
│
├── .env.local
├── .gitignore
├── package.json
└── README.md
```

*This is a simplified overview. Your actual folders and API routes may differ as development continues.*

## ⚙️ Getting Started

### Prerequisites

Before running Finova, make sure you have:

- Node.js and npm installed
- A MongoDB database or MongoDB Atlas account
- A Paystack account and appropriate API keys for payment testing

### 1. Clone the repository

Replace `YOUR_GITHUB_USERNAME` with your GitHub username.

```bash
git clone https://github.com/YOUR_GITHUB_USERNAME/finova.git
cd finova
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Create a `.env.local` file in the project root:

```env
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_long_random_secret

PAYSTACK_SECRET_KEY=your_paystack_secret_key
PAYSTACK_PUBLIC_KEY=your_paystack_public_key
```

Use the exact environment variable names expected by your implementation. If your code uses different names, update this example to match.

Keep all secret keys private and use Paystack's test credentials when testing payments.

### 4. Start the development server

```bash
npm run dev
```

Open the local URL shown in your terminal. It is commonly:

```text
http://localhost:3000
```

If port 3000 is already occupied, Next.js may start on another port, such as `3001`.

## 🧪 Development Status

Finova is being developed incrementally. The table below describes the intended areas of the project; individual workflows should be tested before being described as production-ready.

| Feature | Status |
|---|---|
| Registration and login | Implemented; ongoing testing |
| Email verification | Implemented; ongoing testing |
| Wallet | Implemented; ongoing testing |
| Add money | Integrated; payment-flow testing required |
| Send money | Implemented; ongoing testing |
| Transaction history | Implemented; ongoing testing |
| Transaction PIN | Implemented; ongoing testing |
| Notifications | Implemented; ongoing testing |
| Withdrawal | Under development and testing |
| Automated bank payouts | Integration and verification required |
| Airtime, data, and bill payments | Planned |
| Admin dashboard | Planned |

## 🧠 What This Project Demonstrates

Finova provides practical experience with:

- Full-stack application development
- Next.js App Router and server-side API routes
- React and TypeScript
- REST API design
- Authentication and authorization
- Password hashing and cookie-based sessions
- MongoDB data modeling with Mongoose
- Atomic database transactions
- Payment gateway integration
- Financial validation and transaction states
- Error handling and API responses
- Third-party API integration
- Responsive user interface development
- Git and GitHub project management

## ⚠️ Disclaimer

Finova is a personal development and portfolio project. It is not represented as a licensed financial service or a production-ready platform for holding or transferring real customer funds.

Any commercial launch would require appropriate regulatory and compliance review, security assessments, payment-provider approval, reliable reconciliation, fraud prevention, monitoring, and additional operational safeguards.

## 👨‍💻 Author

**Ahmad Muhammad Tijjani**

Aspiring Full-Stack Developer focused on building practical web applications using React, Next.js, TypeScript, MongoDB, REST APIs, and authentication.

- GitHub: [Ahmad-Teejay](https://github.com/Ahmad-Teejay)
- LinkedIn: [Ahmad Muhammad Tijjani](https://www.linkedin.com/in/ahmad-muhammad-tijjani-87410b30a/)

## 📌 Project Status

Finova is actively being developed and improved.

The goal is to build a stronger full-stack fintech portfolio project while gaining practical experience in backend architecture, database transactions, payment integration, application security, and real-world software development.

If you find the project interesting, feel free to explore the repository and follow its progress.
