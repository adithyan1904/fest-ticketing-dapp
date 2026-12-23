# Demo Video Script
## Fest Ticketing & Anti-Scalping dApp

**Target Duration:** 3–5 Minutes

### 1. Introduction (0:00–0:35)

Hello everyone. We are presenting our project, Fest Ticketing & Anti-Scalping dApp, developed for the IIT Hyderabad Blockchain Hackathon – Elan & nVision 2027.

Traditional ticketing systems face problems such as ticket scalping, fake tickets, and duplicate entry.

Our project uses blockchain technology and NFTs to make event ticketing more secure and transparent.

### 2. Project Explanation (0:35–1:15)

Our application represents event tickets as unique NFTs using the ERC-721 standard.

We have developed a Solidity smart contract that manages ticket creation, payment validation, and ticket usage.

The contract also enforces a fixed ticket price limit to help prevent unauthorized resale above the permitted price.

### 3. Ticket Purchase Demonstration (1:15–2:00)

Now let us demonstrate the ticket purchasing process.

First, we open our React-based web application and connect our cryptocurrency wallet.

Next, we select the ticket and complete the purchase.

The smart contract validates the payment and issues the NFT ticket.

We can then access our ticket through the application.

### 4. QR Code Demonstration (2:00–2:45)

After purchasing the ticket, the application generates a QR code associated with the ticket.

The QR code is designed to remain valid for a limited period.

At the event entrance, authorized personnel use our scanner application to scan the QR code.

The application checks the ticket's validity through the smart contract.

### 5. Duplicate Entry Prevention (2:45–3:30)

Once a valid ticket is scanned, the system records that the ticket has been used.

If someone attempts to scan the same ticket again, the application rejects the duplicate entry.

This helps prevent multiple entries using the same ticket.

### 6. Technologies and Conclusion (3:30–4:15)

Our project uses Solidity, the ERC-721 standard, Hardhat, React, JavaScript, Ethers.js, and QR-code technology.

By combining blockchain-based ticket ownership, smart-contract-enforced pricing, and QR-code verification, our solution aims to make event ticketing more secure and transparent.

Thank you for watching our demonstration.

**Note:** Record each demonstration section only after verifying that the corresponding feature works in the final application.
