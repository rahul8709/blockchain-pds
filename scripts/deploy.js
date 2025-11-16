import hre from "hardhat";
const { ethers } = hre;

async function main() {
  console.log("🚀 Deploying PDS...");

  const PDS = await ethers.getContractFactory("PDS");
  const pds = await PDS.deploy();

  await pds.waitForDeployment();

  console.log("✅ PDS deployed at:", pds.target);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
