import { parseUnits } from "ethers";
import { network } from "hardhat";
const { ethers } = await network.connect();

async function main() {

    const initial = parseUnits("1000000",18); // 1 million tokens with 18 decimals

    const Token = await ethers.getContractFactory("FlixToken");
    const token = await Token.deploy(initial);
    await token.waitForDeployment();

    console.log(`FlixToken deployed to ${token.target}`);
}

main().catch((error) => {
    console.error(error);
    process.exit(1);
});