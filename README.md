# BTG Pactual Fund Management System

Angular 17+ single-page application for managing fund subscriptions and transactions.

## 🎥 Demo en Video

[![Video Demo](https://img.youtube.com/vi/pX6dyVEdaDo/maxresdefault.jpg)](https://youtu.be/pX6dyVEdaDo)

**[Ver demo completo en YouTube](https://youtu.be/pX6dyVEdaDo)**

## Features

- View available investment funds (FPV/FIC)
- Subscribe to funds with minimum amount validation
- Cancel fund subscriptions
- View transaction history
- Choose notification method (email/SMS)
- Real-time balance tracking

## Tech Stack

- **Angular 17+** with standalone components
- **TypeScript** in strict mode
- **Angular Signals** for state management
- **Tailwind CSS** for styling
- **Reactive Forms** for validation
- **RxJS** for async operations

## Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn

### Installation

# Install dependencies
npm install

# Start development server
npm start

Navigate to `http://localhost:4200/`

### Build

# Production build
npm run build

Build artifacts will be stored in the `dist/` directory.

## Project Structure

```
src/
├── app/
│   ├── core/                   # Core application logic
│   │   ├── models/
│   │   │   ├── fund.model.ts              # Fund interface and types
│   │   │   ├── transaction.model.ts       # Transaction interface and types
│   │   │   ├── user.model.ts              # User interface
│   │   │   └── subscription.model.ts      # Subscription interface
│   │   └── services/
│   │       ├── fund.service.ts            # Fund state management with signals
│   │       ├── user.service.ts            # User balance management with signals
│   │       └── transaction.service.ts     # Transaction management with mock async
│   │
│   ├── features/               # Feature modules
│   │   ├── funds/
│   │   │   ├── components/
│   │   │   │   ├── fund-card.component.ts          # Presentational fund card
│   │   │   │   └── subscription-form.component.ts  # Subscription modal form
│   │   │   └── funds-list.component.ts             # Smart container component
│   │   └── transactions/
│   │       ├── components/
│   │       │   └── transaction-item.component.ts   # Presentational transaction item
│   │       └── transaction-history.component.ts    # Smart container component
│   │
│   ├── shared/                 # Shared resources
│   │   ├── components/
│   │   │   ├── alert.component.ts          # Alert/notification component
│   │   │   └── loading-spinner.component.ts # Loading state component
│   │   └── pipes/
│   │       └── cop-currency.pipe.ts        # Colombian peso currency formatter
│   │
│   ├── app.component.ts        # Root component with navigation
│   ├── app.routes.ts           # Lazy-loaded route configuration
│   └── app.config.ts           # Application configuration
│
├── assets/                     # Static assets (images, fonts, etc.)
├── index.html                  # HTML entry point
├── main.ts                     # Application bootstrap
└── styles.css                  # Global Tailwind CSS styles
```

## Key Technical Decisions

### State Management
- **Angular Signals** for reactive state (no NgRx)
- Services with `signal()` and `computed()` for derived state
- Readonly signals exposed from services

### Component Architecture
- **Smart/Dumb Pattern**:
  - Smart components (containers): `funds-list`, `transaction-history`
  - Dumb components (presentational): `fund-card`, `subscription-form`, `transaction-item`
- All components are **standalone** (no NgModules)
- Use `inject()` instead of constructor injection

### Routing
- Lazy-loaded routes using `loadComponent()`
- Two main routes: `/funds` and `/transactions`
- Default redirect to `/funds`

### Forms & Validation
- **Reactive Forms** with custom validators
- Real-time validation feedback
- Conditional validators based on user balance and fund minimum

### Mock Data
- Services simulate async operations with `delay(800)`
- Initial balance: COP $500,000
- 5 pre-configured funds with varying minimums and categories

### Styling
- **Tailwind CSS** utility-first approach
- Custom BTG brand colors defined in `tailwind.config.js`
- Responsive design (mobile-first)
- Custom component classes in `@layer components`

### TypeScript
- **Strict mode** enabled
- All types explicitly defined
- No `any` types used
- Interfaces for all data models

## User Flow

1. User starts with COP $500,000 balance
2. Browse available funds with minimum investment requirements
3. Subscribe to funds (validates balance and minimum amount)
4. Select notification preference (email or SMS)
5. View real-time balance updates
6. Cancel subscriptions to free up funds
7. Review complete transaction history

## Available Funds

| Fund | Min Amount | Category |
|------|------------|----------|
| FPV_BTG_PACTUAL_RECAUDADORA | $75,000 | FPV |
| FPV_BTG_PACTUAL_ECOPETROL | $125,000 | FPV |
| DEUDAPRIVADA | $50,000 | FIC |
| FDO-ACCIONES | $250,000 | FIC |
| FPV_BTG_PACTUAL_DINAMICA | $100,000 | FPV |

## Development Notes

- All code written in English
- Smart/dumb component pattern
- Services use `inject()` instead of constructor injection
- Mock data with simulated async delays (800ms)
- Fully responsive design
- Loading states and error handling throughout