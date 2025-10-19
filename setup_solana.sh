#!/bin/bash

# or setup binaries directly (ubuntu 24.04+):
# sh -c "$(curl -sSfL https://release.solana.com/v1.18.17/install)"

set -e

echo "=== Step 1: Remove old Solana binaries ==="
rm -f ~/.cargo/bin/solana*
sudo rm -f /usr/local/bin/solana*

echo "=== Step 2: Install dependencies ==="
sudo apt update
sudo apt install -y git build-essential clang cmake pkg-config libssl-dev libudev-dev

echo "=== Step 3: Install Rust (latest stable) ==="
curl --proto '=https' --tlsv1.2 -sSf https://sh.rustup.rs | sh -s -- -y
source $HOME/.cargo/env
rustup update stable
rustup default stable
rustc --version
cargo --version

echo "=== Step 4: Clone Solana repo ==="
cd $HOME
rm -rf solana
git clone https://github.com/solana-labs/solana.git
cd solana
git checkout v1.18.17   # можно заменить на последнюю стабильную

echo "=== Step 5: Build Solana from source ==="
cargo clean
cargo build --release

echo "=== Step 6: Add Solana binaries to PATH ==="
sudo ln -sf $(pwd)/target/release/solana /usr/local/bin/solana
sudo ln -sf $(pwd)/target/release/solana-test-validator /usr/local/bin/solana-test-validator
sudo ln -sf $(pwd)/target/release/solana-keygen /usr/local/bin/solana-keygen

echo "=== Step 7: Verify installation ==="
solana --version
solana-test-validator --version
solana-keygen --version

echo "✅ Solana CLI and test validator are ready!"

