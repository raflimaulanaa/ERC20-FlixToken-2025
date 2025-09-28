import { buildModule } from "@nomicfoundation/hardhat-ignition/modules";

export default buildModule("FlixTokenModule", (m) => {
    const flixToken = m.contract("FlixToken");

    m.call(flixToken, "mint", [m.getAccount(0),1000n]);

    return { flixToken };
});