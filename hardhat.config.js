require("@nomicfoundation/hardhat-toolbox");

module.exports = {
  solidity: {
    version: "0.8.27",
    settings: {
      evmVersion: "cancun",
    },
  },
  networks: {
    hardhat: {
      chainId: 31337,
    },
    // Polygon Amoy testnet (current Polygon testnet; Mumbai/Goerli are sunset)
    amoy: {
      url: process.env.POLYGON_AMOY_URL || "https://amoy.polygonscan.com",
      accounts: process.env.PRIVATE_KEY ? [process.env.PRIVATE_KEY] : [],
    },
  },
};
