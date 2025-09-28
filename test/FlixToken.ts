import { expect } from "chai";
import { parseUnits } from "ethers";
import { network } from "hardhat";

const { ethers } = await network.connect();

describe("FlixToken", function () {
  it("mints initial supply to deployer", async function () {
    const [deployer] = await ethers.getSigners();
    const initial = parseUnits("1000000",18);

    const Token = await ethers.getContractFactory("FlixToken");
    const token = await Token.deploy(initial);
    await token.waitForDeployment();

    const bal = await token.balanceOf(deployer.address);
    expect(bal).to.equal(initial);
  });
});
