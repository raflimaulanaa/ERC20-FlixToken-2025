# FlixToken (ERC-20)

Welcome to **FlixToken** 🎉 – my personal project to learn and build a real ERC-20 token using **Solidity**, **Hardhat**, and **OpenZeppelin**.  
This project is part of my blockchain developer portfolio to demonstrate my ability to create, test, deploy, and verify smart contracts on Ethereum.

---

## 🚀 Project Overview

FlixToken is an ERC-20 token that follows the Ethereum standard.  
Key features include:

- ✅ Built with [OpenZeppelin](https://openzeppelin.com/) ERC-20 implementation  
- ✅ Supports `ERC20Permit` for gasless approvals (EIP-2612)  
- ✅ Fully tested with [Hardhat](https://hardhat.org/) and Mocha/Chai  
- ✅ Deployed and verified on **Sepolia Testnet**  

---

## 📂 Tech Stack

- **Solidity** `^0.8.28`  
- **Hardhat** (development environment)  
- **Ethers.js** (deployment & interaction)  
- **TypeScript** (scripts & tests)  
- **OpenZeppelin Contracts** (security & standards)  

---

## 🔨 Installation & Setup

### Clone the repo and install dependencies:
```bash

git clone https://github.com/raflimaulanaa/ERC20-FlixToken-2025.git
npm install @openzeppelin/contracts
npm install dotenv
```

### Create a .env file:
```bash

SEPOLIA_RPC_URL="https://eth-sepolia.g.alchemy.com/v2/your-api-key"
PRIVATE_KEY="your-wallet-private-key"
ETHERSCAN_API_KEY="your-etherscan-key"
```

### 🧪 Testing
Run the test suite:
```bash
npx hardhat test
```

### 📜 Deployment
Deploy to Sepolia Testnet:
```bash
npx hardhat run scripts/deploy.ts --network sepolia
```
### 📜 Contract Verification
The FlixToken smart contract has been successfully verified on Blockscout (Sepolia Testnet).
This proves the transparency and validity of the deployed contract.

🔗 [View Verified Contract on Blockscout]( https://eth-sepolia.blockscout.com/address/0x3A53c0163532703B3ef052D569C5BDb7Ce1181FE#code) 

👨‍💻 About Me
Hi! I’m Rafli Maulana, an aspiring blockchain developer passionate about smart contract development and decentralized applications.
This project is part of my journey to build a strong Web3 portfolio.

📩 Feel free to reach out on
- [LinkedIn](https://www.linkedin.com/in/rafli-maulana-49548b386?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app) 
- [X](https://x.com/rflimauln?t=OBLI8gQfZAxP_ptQNIbrSQ&s=09) 
- check out my other projects here on GitHub.

⭐ If you find this project interesting, don’t forget to star this repo!