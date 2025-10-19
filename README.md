# Grassroots DAO — Solana (Anchor) template


## Требования
- solana-cli
- rust + cargo
- node >= 18, npm
- avm/anchor (Anchor CLI)


## Быстрый старт (devnet)


1. Установить и настроить Solana:
```bash
solana config set --url https://api.devnet.solana.com
solana airdrop 2 <YOUR_KEYPAIR_PUBKEY>

Установить зависимости и собрать

npm install
cd programs/grassroots_dao
cargo build-bpf # или anchor build из корня
cd ../..
anchor build

Развернуть Anchor program (devnet)

anchor deploy

Создать Mint и назначить PDA как mint authority (скрипт)

npm run create-mint

Использовать скрипт reward:

npm run reward <RECIPIENT_PUBKEY> <AMOUNT>
```

## Примечание

В production: проверять права, безопасность CPI, snapshot балансов или использовать SPL Governance.