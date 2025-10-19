import * as anchor from "@coral-xyz/anchor";
import { PublicKey, Keypair } from "@solana/web3.js";
import { getAssociatedTokenAddress, TOKEN_PROGRAM_ID } from "@solana/spl-token";

const DAO_PUBKEY = new PublicKey(process.env.DAO_PUBKEY!);
const MINT_PUBKEY = new PublicKey(process.env.MINT_PUBKEY!);

async function main() {
  const provider = anchor.AnchorProvider.env();
  anchor.setProvider(provider);
  const program = anchor.workspace.GrassrootsDao as anchor.Program;

  const recipient = new PublicKey(process.argv[2]);
  const amount = parseInt(process.argv[3] || "1000", 10);

  const recipientAta = await getAssociatedTokenAddress(MINT_PUBKEY, recipient);

  const tx = await program.methods
    .reward(new anchor.BN(amount))
    .accounts({
      dao: DAO_PUBKEY,
      mint: MINT_PUBKEY,
      daoSigner: DAO_PUBKEY, // PDA — убедись, что PDA подписывает (в программе это PDA)
      recipientAta,
      tokenProgram: TOKEN_PROGRAM_ID,
    })
    .rpc();

  console.log("Reward tx:", tx);
}

main().catch(console.error);