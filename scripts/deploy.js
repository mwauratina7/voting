const hre = require("hardhat");

async function main() {
  console.log("Deploying Voting...");

  // Example proposals
  const proposalNames = ["Alice", "Bob", "Charlie"];

  const Voting = await hre.ethers.getContractFactory("Voting");
  const voting = await Voting.deploy(proposalNames);

  await voting.waitForDeployment();

  console.log(`Voting deployed to: ${voting.target}`);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
