# LumenEstate Monorepo

Real estate management platform on Stellar/Soroban, managed with Turborepo.

## Structure

```
lumenestate-monorepo/
├── apps/
│   ├── frontend/        # Next.js 14 + Tailwind — user dashboard
│   └── backend/         # Node.js + Express + TypeScript — REST API
├── contracts/
│   └── lumenestate/     # Soroban smart contract (Rust)
├── packages/
│   ├── types/           # Shared TypeScript interfaces
│   └── ui/              # Shared React components
├── turbo.json
└── package.json
```

## Getting Started

### Prerequisites
- Node.js ≥ 18
- Rust + `soroban-cli` (`cargo install --locked soroban-cli`)

### Install dependencies
```bash
npm install
```

### Run all apps in dev mode
```bash
npm run dev
```

### Build all apps
```bash
npm run build
```

## Apps

| App | Port | Description |
|-----|------|-------------|
| frontend | 3000 | Next.js dashboard |
| backend | 4000 | Express REST API |

## Smart Contract

```bash
# Build
cd contracts/lumenestate
cargo build --target wasm32-unknown-unknown --release

# Test
cargo test

# Deploy to testnet
soroban contract deploy \
  --wasm target/wasm32-unknown-unknown/release/lumenestate_contract.wasm \
  --network testnet
```

## API Endpoints

| Method | Path | Description |
|--------|------|-------------|
| GET | /health | Health check |
| GET | /api/users | List users |
| GET | /api/users/:id | Get user |
| GET | /api/properties | List properties |
| GET | /api/properties/:id | Get property |
