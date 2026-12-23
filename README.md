# Fest Ticketing & Anti-Scalping dApp

A blockchain-based ticketing system designed to prevent ticket scalping, counterfeit tickets, and duplicate event entry.

**Developed for:** IIT Hyderabad Blockchain Hackathon – Elan & nVision 2027

---

## 1. Overview

The Fest Ticketing & Anti-Scalping dApp is a decentralized ticketing application that uses blockchain technology and Non-Fungible Tokens (NFTs) to provide secure and transparent event ticketing.

Each ticket is represented as a unique ERC-721 NFT. Smart contracts enforce a fixed ticket price limit, while QR-code verification enables ticket validation at the event entrance.

The project aims to make event ticketing more secure, transparent, and resistant to fraudulent activities.

## 2. Problem Statement

Traditional ticketing systems face several challenges:

- **Ticket Scalping:** Tickets are purchased and resold at excessively high prices.
- **Counterfeit Tickets:** Fake tickets can be distributed to unsuspecting buyers.
- **Duplicate Entry:** The same ticket may be presented multiple times.
- **Lack of Transparency:** Buyers have limited ways to independently verify ticket authenticity.

## 3. Proposed Solution

Our solution combines blockchain technology, NFT-based tickets, and QR-code verification.

The system provides:

1. NFT-based ticket issuance using the ERC-721 standard.
2. Smart-contract enforcement of a fixed ticket price.
3. Unique digital ownership records.
4. QR-code-based ticket verification at the entrance.
5. One-time ticket usage tracking to prevent duplicate entry.

## 4. Key Features

- **NFT Tickets:** Every ticket is represented by a unique ERC-721 token.
- **Fixed Price Cap:** The smart contract enforces a maximum ticket payment of 0.01 MATIC.
- **Blockchain Verification:** Ticket validity can be checked through the smart contract.
- **One-Time Usage:** Used tickets cannot be successfully marked as unused or accepted again.
- **QR Code Verification:** QR codes are intended to facilitate ticket validation at the event entrance.
- **Transparent Transactions:** Ticket transactions are recorded on the blockchain.

## 5. Technology Stack

| Technology | Purpose |
|---|---|
| Solidity | Smart contract development |
| ERC-721 | NFT ticket standard |
| OpenZeppelin | Secure contract libraries |
| Hardhat | Smart contract development and testing |
| JavaScript | Application development |
| React | Frontend development |
| Ethers.js | Blockchain interaction |
| QR Code | Ticket verification |

## 6. System Architecture

The application consists of three main components:

**1. Smart Contract**

The Solidity smart contract manages NFT ticket creation, payment validation, ticket verification, and usage tracking.

**2. Ticket Purchasing Interface**

The React web application will allow users to connect their wallets, purchase tickets, and access their ticket QR codes.

**3. QR Scanner**

The gate verification interface will scan QR codes and communicate with the smart contract to validate tickets and record their usage.

### Application Workflow

1. User connects a cryptocurrency wallet.
2. User purchases an NFT ticket.
3. Smart contract validates the payment and mints the ticket.
4. The application generates a time-limited QR code.
5. Event staff scan the QR code.
6. The ticket is checked against the smart contract.
7. A valid ticket is marked as used.
8. Subsequent attempts to use the same ticket are rejected.

## 7. Smart Contract Details

**Contract Name:** TicketNFT

**Token Name:** FestTicket

**Token Symbol:** FTK

**Token Standard:** ERC-721

**Price Cap:** 0.01 MATIC

### Main Functions

| Function | Description |
|---|---|
| `mint(address to)` | Mints a new NFT ticket after payment validation. |
| `verifyTicket(uint256 tokenId)` | Checks whether a ticket exists and has not been used. |
| `markUsed(uint256 tokenId)` | Marks a valid, unused ticket as used. |
| `withdraw()` | Allows the contract owner to withdraw collected funds. |

## 8. Project Setup and Installation

### Prerequisites

- Node.js and npm
- Git
- MetaMask or another compatible wallet (for frontend interaction)
- A code editor such as Visual Studio Code

### Step 1: Clone the Repository

```bash
git clone https://github.com/adithyan1904/fest-ticketing-dapp.git
```

### Step 2: Navigate to the Project

```bash
cd fest-ticketing-dapp
```

### Step 3: Install Dependencies

```bash
npm install
```

## 9. Running the Smart Contract

### Compile the Contract

```bash
npx hardhat compile
```

### Run the Test Suite

```bash
npx hardhat test
```

### Start the Local Blockchain

```bash
npx hardhat node
```

The local Hardhat network uses Chain ID `31337`.

*Note: Deployment and frontend execution instructions will be added after the corresponding components and deployment configuration are finalized.*

## 10. Testing

The smart contract test suite contains 12 test cases covering:

- Contract deployment.
- NFT name and symbol.
- Price cap validation.
- Successful ticket minting.
- Insufficient payment rejection.
- Excessive payment rejection.
- Ticket verification.
- Ticket usage tracking.
- Duplicate usage rejection.
- Invalid ticket verification.
- Owner withdrawal.
- Unauthorized withdrawal rejection.

**Smart contract testing:** 12 test cases reported passing by the development team.

## 11. Team Members

| Name | Responsibility |
|---|---|
| Adithyan | Smart Contract Development and Deployment |
| Ayush | React Frontend Development |
| Sahana | QR Scanner Development |
| Suhas | Documentation and Demo |

## 12. Project Links

- **GitHub Repository:** https://github.com/adithyan1904/fest-ticketing-dapp
- **Deployed Application:** To be added.
- **Demo Video:** To be added.

## 13. Future Improvements

- Integration with additional blockchain networks.
- Improved QR-code security and real-time validation.
- Enhanced event organizer dashboard.
- Improved wallet integration.
- Scalable ticket management for large events.

## 14. Conclusion

The Fest Ticketing & Anti-Scalping dApp demonstrates how blockchain technology can improve traditional event ticketing systems. By combining NFT-based ticket ownership, smart-contract-enforced pricing, and QR-code verification, the project aims to reduce ticket fraud, discourage scalping, and provide a more reliable event entry experience.

---

**Developed for IIT Hyderabad Blockchain Hackathon – Elan & nVision 2027.**
