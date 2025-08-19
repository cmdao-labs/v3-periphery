import 'hardhat-typechain'
import '@nomiclabs/hardhat-ethers'
import '@nomiclabs/hardhat-waffle'
import '@nomicfoundation/hardhat-verify'
import 'hardhat-watcher'

const LOW_OPTIMIZER_COMPILER_SETTINGS = {
  version: '0.7.6',
  settings: {
    optimizer: {
      enabled: true,
      runs: 2_000,
    },
    metadata: {
      bytecodeHash: 'none',
    },
  },
}

const LOWEST_OPTIMIZER_COMPILER_SETTINGS = {
  version: '0.7.6',
  settings: {
    optimizer: {
      enabled: true,
      runs: 1_000,
    },
    metadata: {
      bytecodeHash: 'none',
    },
  },
}

const DEFAULT_COMPILER_SETTINGS = {
  version: '0.7.6',
  settings: {
    optimizer: {
      enabled: true,
      runs: 1_000_000,
    },
    metadata: {
      bytecodeHash: 'none',
    },
  },
}

export default {
  networks: {
    'jbc': { url: 'https://rpc-l1.jibchain.net' },
    'kub': { url: 'https://rpc.bitkubchain.io' },
    'tkub': { url: 'https://rpc-testnet.bitkubchain.io' },
    'tmonad': { url: 'https://testnet-rpc.monad.xyz' },
  },
  etherscan: {
    apiKey: {
      'jbc': 'empty',
      'kub': 'empty',
      'tkub': 'empty',
      'tmonad': 'empty'
    },
    customChains: [
      {
        network: "jbc",
        chainId: 8899,
        urls: {
          apiURL: "https://exp.jibchain.net/api",
          browserURL: "https://exp.jibchain.net"
        }
      },
      {
        network: "kub",
        chainId: 96,
        urls: {
          apiURL: "https://www.kubscan.com/api",
          browserURL: "https://www.kubscan.com"
        }
      },
      {
        network: "tkub",
        chainId: 25925,
        urls: {
          apiURL: "https://testnet.kubscan.com/api",
          browserURL: "https://www.kubscan.com"
        }
      },
      {
        network: "tmonad",
        chainId: 10143,
        urls: {
          apiURL: "https://api.socialscan.io/monad-testnet/v1/explorer/command_api/contract",
          browserURL: "https://testnet.monadexplorer.com"
        }
      }
    ]
  },
  solidity: {
    compilers: [DEFAULT_COMPILER_SETTINGS],
    overrides: {
      'contracts/NonfungiblePositionManager.sol': LOW_OPTIMIZER_COMPILER_SETTINGS,
      'contracts/test/MockTimeNonfungiblePositionManager.sol': LOW_OPTIMIZER_COMPILER_SETTINGS,
      'contracts/test/NFTDescriptorTest.sol': LOWEST_OPTIMIZER_COMPILER_SETTINGS,
      'contracts/NonfungibleTokenPositionDescriptor.sol': LOWEST_OPTIMIZER_COMPILER_SETTINGS,
      'contracts/libraries/NFTDescriptor.sol': LOWEST_OPTIMIZER_COMPILER_SETTINGS,
    },
  },
  watcher: {
    test: {
      tasks: [{ command: 'test', params: { testFiles: ['{path}'] } }],
      files: ['./test/**/*'],
      verbose: true,
    },
  },
}
