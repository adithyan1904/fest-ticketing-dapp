const { ethers } = require("hardhat");

async function main() {
  console.log("Deploying TicketNFT to:", process.env.HARDHAT_NETWORK || "hardhat");

  const TicketNFT = await ethers.getContractFactory("TicketNFT");
  const ticketNFT = await TicketNFT.deploy();
  await ticketNFT.waitForDeployment();

  const address = await ticketNFT.getAddress();
  const deployer = (await ethers.getSigners())[0];

  console.log("TicketNFT deployed to:", address);
  console.log("Deployer account:", deployer.address);

  console.log("\n--- Export ABI and address ---");
  const fs = require("fs");
  const path = require("path");

  // Read ABI from build artifacts
  const artifact = require(`../artifacts/contracts/TicketNFT.sol/TicketNFT.json`);
  const frontendDir = path.join(__dirname, "../frontend/src");
  fs.mkdirSync(frontendDir, { recursive: true });

  const contractsJson = {
    address: address,
    abi: artifact.abi,
  };

  fs.writeFileSync(
    path.join(frontendDir, "contracts.json"),
    JSON.stringify(contractsJson, null, 2)
  );
  console.log("ABI and address written to frontend/src/contracts.json");
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
