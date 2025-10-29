const solc = require("solc"); // <- Add this line at the top


http: module.exports = {
  networks: {
    development: {
      host: "127.0.0.1",
      port: 8545,
      network_id: "*",
    },
  },

  compilers: {
    solc: {
      // Do NOT use "version" here
      // Instead specify this:
      custom: {
        // Load the solc module you installed
        require: "solc",
      },
    },
  },
};
