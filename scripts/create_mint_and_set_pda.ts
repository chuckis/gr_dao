import * as anchor from "@coral-xyz/anchor";
import { PublicKey, Keypair, SystemProgram } from "@solana/web3.js";
import { createMint, getOrCreateAssociatedTokenAccount, setAuthority, AuthorityType, TOKEN_PROGRAM_ID } from "@solana/spl-token";

async function main() {
  const provider = anchor.AnchorProvider.env();
  anchor.setProvider(provider);
  const connection = provider.connection;
  const payer = provider.wallet.payer as Keypair;

  // Создать mint
  const decimals = 6;
  const mint = await createMint(connection, payer, payer.publicKey, null, decimals);
  console.log("Created mint:", mint.toBase58());

  // Вычислить PDA dao (как в программе) — seeds: ["dao", authority]
  const authority = payer.publicKey; // мы используем локальную авторизацию при initialize
  const [daoPda, bump] = await PublicKey.findProgramAddress([
    Buffer.from("dao"),
    authority.toBuffer(),
  ], new PublicKey(process.env.ANCHOR_PROGRAM_ID!));

  console.log("DAO PDA:", daoPda.toBase58(), "bump:", bump);

  // Set mint authority to PDA
  await setAuthority(connection, payer, mint, payer.publicKey, AuthorityType.MintTokens, daoPda, [/* daoPda as signer not possible offchain */]);
  console.log("Set mint authority to PDA (note: using setAuthority offchain with PDA requires signature; see README for manual step)");
}

main().catch(console.error);