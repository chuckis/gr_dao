import { execSync } from "child_process";

try {
  console.log("anchor build...");
  execSync("anchor build", { stdio: "inherit" });
  console.log("anchor deploy...");
  execSync("anchor deploy", { stdio: "inherit" });
  console.log("Deployed. Update Anchor.toml programmes.devnet if needed.");
} catch (e) {
  console.error(e);
}