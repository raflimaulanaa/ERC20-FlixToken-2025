// SPDX-License-Identifier: MIT
pragma solidity ^0.8.28;

import "@openzeppelin/contracts/token/ERC20/ERC20.sol";
import "@openzeppelin/contracts/token/ERC20/extensions/ERC20Permit.sol";

contract FlixToken is ERC20, ERC20Permit {
    constructor(uint initialSupply) ERC20("Flix Token", "FLIX") ERC20Permit("Flix Token") {
        _mint(msg.sender, initialSupply);
    }
}