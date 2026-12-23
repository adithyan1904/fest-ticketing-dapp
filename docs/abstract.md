# Project Abstract

## Fest Ticketing & Anti-Scalping dApp

**Hackathon:** IIT Hyderabad Blockchain Hackathon – Elan & nVision 2027

### Abstract

Traditional event ticketing systems face challenges such as ticket scalping, counterfeit tickets, unauthorized resale, and duplicate entry. These problems affect genuine attendees and create difficulties for event organizers in maintaining a secure ticketing process.

To address these challenges, we propose the Fest Ticketing & Anti-Scalping dApp, a blockchain-based ticketing solution that uses Non-Fungible Tokens (NFTs) to represent event tickets.

The system uses an ERC-721 smart contract developed in Solidity. Each ticket is represented by a unique NFT, and the smart contract enforces a fixed ticket price limit to help prevent unauthorized resale above the permitted amount. Blockchain technology provides transparent and verifiable records of ticket ownership and transactions.

For event entry, the application incorporates QR-code-based ticket verification. A time-limited QR code is intended to be generated for ticket holders and scanned by authorized personnel at the event entrance. The scanner communicates with the smart contract to verify ticket validity and record successful usage, helping prevent duplicate entry.

The proposed application consists of three major components: a Solidity-based smart contract, a React-based ticket purchasing interface, and a QR-code scanning interface for event verification.

By combining blockchain technology, NFT ticketing, smart-contract-based price enforcement, and QR-code verification, the project aims to improve ticket security, transparency, and reliability while reducing ticket fraud and scalping.

### Technologies Used

- Solidity
- Ethereum-compatible blockchain
- ERC-721 NFT Standard
- Hardhat
- React.js
- JavaScript
- Ethers.js
- QR Code Technology

### Expected Outcome

A decentralized ticketing application that enables secure NFT-based ticket issuance, controlled ticket pricing, and reliable ticket verification at event entrances.
