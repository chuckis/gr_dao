"use client";
import { useMemo } from "react";
import { ConnectionProvider, WalletProvider } from "@solana/wallet-adapter-react";
import { WalletModalProvider, WalletMultiButton } from "@solana/wallet-adapter-react-ui";
import { PhantomWalletAdapter, SolflareWalletAdapter } from "@solana/wallet-adapter-wallets";
import { clusterApiUrl, PublicKey } from "@solana/web3.js";
import { Button } from "@solana/wallet-adapter-react-ui/lib/types/Button";

require("@solana/wallet-adapter-react-ui/styles.css");

export default function HomePage() {
  const endpoint = useMemo(() => clusterApiUrl("devnet"), []);
  const wallets = useMemo(() => [new PhantomWalletAdapter(), new SolflareWalletAdapter()], []);

  const programId = new PublicKey("9vPZgViZF72PjzJkdQMMdxUKTkpzziszwnhy4eiMuxw");

  return (
    <ConnectionProvider endpoint={endpoint}>
      <WalletProvider wallets={wallets} autoConnect>
        <WalletModalProvider>
          <main className="flex flex-col items-center justify-center min-h-screen gap-6 p-8">
            <h1 className="text-3xl font-bold text-center">🌱 Grassroots DAO</h1>
            <WalletMultiButton />
            <p className="text-gray-500">
              Connected program: <span className="font-mono">{programId.toBase58()}</span>
            </p>
            <Button>
            <button
  className="px-4 py-2 text-white bg-green-600 rounded-xl hover:bg-green-700 transition"
  onClick={async () => {
    if (!wallet.connected) return alert("Please connect your wallet first!");
    try {
      const tx = new Transaction().add(
        SystemProgram.transfer({
          fromPubkey: wallet.publicKey!,
          toPubkey: programId,
          lamports: 1000, // просто тестовый перевод (0.000001 SOL)
        })
      );
      const signature = await wallet.sendTransaction(tx, connection);
      alert(`✅ Transaction sent!\n${signature}`);
    } catch (err) {
      console.error(err);
      alert("❌ Error sending transaction");
    }
  }}
>
  Interact with DAO
</button>
</Button>

          </main>
        </WalletModalProvider>
      </WalletProvider>
    </ConnectionProvider>
  );
}
