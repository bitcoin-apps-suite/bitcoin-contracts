# Bitcoin Contracts

<a id="amendments"></a>
> **Amendments**
>
> 1. Amendment 1, 8 Dec 2026: The Bitcoin Corporation Ltd pays no dividends, revenue share or profit share to token holders, and our app tokens carry no equity, dividend, revenue or ownership rights. Lines that said otherwise are struck through.
> 2. Amendment 2, 8 Dec 2026: Nothing on this page is an offer of shares or an investment. Investment in bCorp is by private placement only.

## Smart Contract Infrastructure for the Bitcoin Corporation Multi-Token Ecosystem

[![License: Open BSV](https://img.shields.io/badge/License-Open%20BSV-blue.svg)](LICENSE)
[![Token: $bContracts](https://img.shields.io/badge/Token-$bContracts-orange.svg)](docs/TOKENOMICS.md)
[![Company: Bitcoin Corporation Ltd](https://img.shields.io/badge/Company-Bitcoin%20Corp-green.svg)](https://thebitcoincorporation.com)

## 📜 Legal Notice

**Copyright (c) 2025 The Bitcoin Corporation Ltd**  
**UK Company Number: 16735102**  
**Registered in England and Wales**

This repository contains smart contracts that form the economic backbone of the Bitcoin OS ecosystem. By contributing to this repository, you agree to the terms outlined in our [Contributor Agreement](CONTRIBUTING.md).

## 🪙 Earn $bContracts Tokens

Contributors to this repository earn **$bContracts tokens** ~~- representing ownership in the smart contract infrastructure that powers the entire Bitcoin Corporation ecosystem.~~ [[A1]](#amendments)

### Token Rewards
| Contribution Type | $bContracts Reward | Description |
|------------------|-------------------|-------------|
| New Contract Template | 500-2000 | Create reusable contract templates |
| Security Audit | 1000-5000 | Find and fix security vulnerabilities |
| Gas Optimization | 100-500 | Optimize contract efficiency |
| Bug Fix | 50-200 | Fix contract bugs |
| Documentation | 20-100 | Improve contract documentation |
| Test Coverage | 50-200 | Add comprehensive tests |

## 🏗️ Repository Structure (BSV/sCrypt)

```
bitcoin-contracts/
├── src/
│   ├── contracts/                # BSV/sCrypt smart contracts
│   │   ├── TokenFactory.ts      # Creates new app tokens
│   │   ├── AtomicSwap.ts        # Token exchange mechanism
│   │   ├── DeveloperReward.ts   # Auto-rewards for contributors
│   │   ├── Treasury.ts          # Treasury management
│   │   └── AppToken.ts          # Template for app tokens
│   ├── oracles/                  # External data providers
│   │   └── GitHubOracle.ts      # Verifies PR merges
│   └── utils/                    # Helper functions
│       └── TokenUtils.ts        # Token manipulation helpers
├── scripts/                      # Deployment and integration
├── test/                         # Contract tests
├── dist/                         # Compiled contracts
└── docs/                         # Documentation
```

## 🎯 Purpose

These BSV smart contracts enable:

1. **Automated Token Distribution** - Contributors get tokens instantly upon PR merge
2. **Multi-Token Economy** - Each app has its own token ($bMusic, $bWriter, etc.)
3. **Atomic Swaps** - Trustless exchange between any tokens in the ecosystem
4. ~~**Revenue Sharing** - Automatic distribution of profits to token holders~~ [[A1]](#amendments)
5. **Decentralized Governance** - Token holders control the ecosystem
6. **Unlimited Scaling** - Leveraging BSV's unbounded block size
7. **Minimal Transaction Costs** - BSV's ultra-low fees enable micro-transactions

## 💻 Quick Start

### Prerequisites
- Node.js >= 18
- Git
- BSV wallet (for receiving tokens)
- sCrypt CLI tools

### Installation
```bash
git clone https://github.com/bitcoin-corp/bitcoin-contracts.git
cd bitcoin-contracts
npm install
```

### Development
```bash
# Install dependencies
npm install

# Compile sCrypt contracts
npm run compile

# Run tests
npm test

# Generate private key for deployment
npm run genprivkey

# Deploy to BSV testnet
npm run deploy
```

## 📊 Token Economics

### $bContracts Token
- **Purpose**: Governance ~~and revenue share from all contracts~~ [[A1]](#amendments)
- **Total Supply**: 1,000,000,000 (1 billion) tokens
- **Distribution**: Automated via GitHub Actions from treasury
- ~~**Revenue**: 5% of all token swaps go to $bContracts holders~~ [[A1]](#amendments)
- ~~**Scarcity**: Fixed supply ensures value appreciation~~ [[A2]](#amendments)

### Exchange Hierarchy
```
$bCorp (Master) 
    ↓
$bOS (Platform)
    ↓
$bContracts (Infrastructure)
    ↓
App Tokens ($bMusic, $bWriter, etc.)
```

## 🤝 Contributing

We welcome contributions! Here's how to earn $bContracts:

1. **Fork** this repository
2. **Create** your feature branch (`git checkout -b feature/AmazingContract`)
3. **Commit** your changes (`git commit -m 'Add AmazingContract'`)
4. **Push** to the branch (`git push origin feature/AmazingContract`)
5. **Open** a Pull Request
6. **Receive** $bContracts tokens upon merge!

See [CONTRIBUTING.md](CONTRIBUTING.md) for detailed guidelines.

## 🔐 Security

- All contracts are open source for transparency
- Security audits rewarded with bonus tokens
- Bug bounty program: Up to 5000 $bContracts
- Multi-sig deployment process
- Upgradeable proxy pattern for fixes

## 📈 Roadmap

### Phase 1: Foundation (Q1 2025)
- [x] Repository setup
- [ ] Core contracts implementation
- [ ] $bContracts token deployment
- [ ] GitHub Actions integration

### Phase 2: Integration (Q2 2025)
- [ ] Deploy all app tokens
- [ ] Atomic swap implementation
- [ ] ~~Revenue sharing contracts~~ [[A1]](#amendments)
- [ ] DAO governance launch

### Phase 3: Ecosystem (Q3-Q4 2025)
- [ ] Cross-chain bridges
- [ ] Advanced DeFi features
- [ ] Staking mechanisms
- [ ] Yield generation

## 📜 License

This project is licensed under the **Open BSV License Version 4** - see the [LICENSE](LICENSE) file for details.

### Key License Terms
- ✅ **Open Source**: All contracts must remain open source
- ✅ **Attribution**: Credit The Bitcoin Corporation Ltd
- ✅ **Token Rights**: Contributors earn $bContracts tokens
- ✅ **Commercial Use**: Allowed with attribution
- ❌ **Closed Forks**: Cannot make proprietary versions

## 🔗 Links

- **Organization**: [github.com/bitcoin-corp](https://github.com/bitcoin-corp)
- **Main OS**: [github.com/bitcoin-corp/bitcoin-os](https://github.com/bitcoin-corp/bitcoin-os)
- **Website**: [bitcoin-os.vercel.app](https://bitcoin-os.vercel.app)
- **Company**: [The Bitcoin Corporation Ltd](https://thebitcoincorporation.com)
- **Token Dashboard**: Coming Soon

## 👥 Team

- **The Bitcoin Corporation Ltd** - Project Owner
- **Contributors** - $bContracts token holders
- **You** - Future contributor and token holder!

## ⚖️ Legal Disclaimer

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND. The Bitcoin Corporation Ltd shall not be liable for any damages arising from the use of these contracts. Users are responsible for their own security audits and due diligence.

By using these contracts, you acknowledge that:
1. Tokens have no guaranteed value
2. Smart contracts may contain bugs
3. You use at your own risk
4. Regulatory compliance is your responsibility

## 🚀 Join the Revolution

**Every line of code = $bContracts tokens**  
~~**Every contribution = Ownership**~~ [[A1]](#amendments)  
~~**Every developer = Shareholder**~~ [[A1]](#amendments)

This is not just open source.  
This is **Open Source 2.0** ~~- where developers are owners.~~ [[A1]](#amendments)

---

**© 2025 The Bitcoin Corporation Ltd - Building the future of Bitcoin**  
**Company No. 16735102 | England and Wales**