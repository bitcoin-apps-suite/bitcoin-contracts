# Contributing to Bitcoin Contracts

<a id="amendments"></a>
> **Amendments**
>
> 1. Amendment 1, 8 Dec 2026: The Bitcoin Corporation Ltd pays no dividends, revenue share or profit share to token holders, and our app tokens carry no equity, dividend, revenue or ownership rights. Lines that said otherwise are struck through.

## 🪙 Earn $bContracts Tokens for Your Contributions!

Thank you for your interest in contributing to Bitcoin Contracts! This document outlines how you can contribute and earn $bContracts tokens for your work.

## 📜 Contributor Agreement

By submitting a pull request to this repository, you agree that:

1. Your contribution becomes part of the open-source Bitcoin Contracts project
2. Your work will be licensed under the Open BSV License Version 4
3. You will receive $bContracts tokens as compensation for accepted contributions
4. The Bitcoin Corporation Ltd retains the right to use, modify, and distribute your contribution
5. You have the legal right to make the contribution

## 💰 Token Reward Structure

### Smart Contract Development
| Task | $bContracts Reward | Requirements |
|------|-------------------|--------------|
| Core Contract | 1000-2000 | New fundamental contract |
| Template Contract | 500-1000 | Reusable contract template |
| Feature Addition | 200-500 | New contract functionality |
| Integration Contract | 300-800 | Cross-contract integration |

### Security & Optimization
| Task | $bContracts Reward | Requirements |
|------|-------------------|--------------|
| Critical Bug Fix | 500-5000 | Security vulnerability fix |
| Transaction Optimization | 100-500 | Reduce transaction size/complexity |
| Security Audit | 1000-5000 | Professional audit report |
| Test Coverage | 50-200 | >80% coverage for contract |

### Documentation & Support
| Task | $bContracts Reward | Requirements |
|------|-------------------|--------------|
| Technical Docs | 50-200 | Comprehensive documentation |
| Tutorial/Guide | 100-300 | Step-by-step implementation guide |
| Code Comments | 20-50 | Inline documentation |
| README Updates | 10-30 | Meaningful improvements |

## 🚀 How to Contribute

### 1. Setup Your Environment
```bash
# Fork the repository on GitHub
git clone https://github.com/YOUR_USERNAME/bitcoin-contracts.git
cd bitcoin-contracts
npm install

# Add upstream remote
git remote add upstream https://github.com/bitcoin-corp/bitcoin-contracts.git
```

### 2. Create a Feature Branch
```bash
git checkout -b feature/your-feature-name
```

### 3. Make Your Changes
- Write clean, documented code
- Follow the coding standards (see below)
- Add tests for new functionality
- Update documentation as needed

### 4. Test Your Changes
```bash
# Run all tests
npm test

# Run specific test
npm test test/YourContract.test.js

# Check transaction size
npm run tx-report

# Lint your code
npm run lint
```

### 5. Commit Your Changes
```bash
# Use conventional commits
git commit -m "feat: add new atomic swap mechanism"
# or
git commit -m "fix: resolve overflow in token calculation"
# or
git commit -m "docs: update README with deployment instructions"
```

### 6. Push and Create Pull Request
```bash
git push origin feature/your-feature-name
```
Then create a pull request on GitHub.

## 📝 Coding Standards

### Solidity Style Guide
```solidity
// SPDX-License-Identifier: MIT
pragma solidity ^0.8.19;

/**
 * @title ContractName
 * @author Your Name
 * @notice Brief description
 * @dev Technical details for developers
 */
contract ContractName {
    // State variables
    uint256 public constant VERSION = 1;
    
    // Events
    event ActionPerformed(address indexed user, uint256 value);
    
    // Modifiers
    modifier onlyAuthorized() {
        require(authorized[msg.sender], "Not authorized");
        _;
    }
    
    // Functions (external, public, internal, private)
    function performAction(uint256 value) external onlyAuthorized {
        // Implementation
        emit ActionPerformed(msg.sender, value);
    }
}
```

### Best Practices
- ✅ Use latest Solidity version (^0.8.19)
- ✅ Include comprehensive NatSpec comments
- ✅ Transaction-efficient code (BSV tx fees are minimal but optimize for size)
- ✅ Follow checks-effects-interactions pattern
- ✅ Use OpenZeppelin contracts where applicable
- ✅ Include unit tests (>80% coverage)
- ✅ No compiler warnings
- ✅ Use meaningful variable names

## 🔄 Pull Request Process

1. **PR Title**: Use conventional commit format
   - `feat:` for new features
   - `fix:` for bug fixes
   - `docs:` for documentation
   - `test:` for tests
   - `refactor:` for code refactoring

2. **PR Description**: Include:
   - What changes were made
   - Why changes were necessary
   - Testing performed
   - Transaction size optimization (if applicable)
   - Expected $bContracts reward tier

3. **Review Process**:
   - Automated tests must pass
   - Code review by maintainers
   - Security review for critical contracts
   - Token reward assessment

4. **Token Distribution**:
   - Upon PR merge, GitHub Action triggers
   - Smart contract calculates reward
   - $bContracts sent to your wallet
   - Transaction hash posted in PR

## 🎯 Priority Areas

We especially need help with:

1. **Security Auditing** - Review existing contracts
2. **Transaction Optimization** - Reduce transaction size and complexity
3. **BSV-specific Features** - Leverage BSV's unlimited scaling
4. **DeFi Integrations** - Yield strategies, staking
5. **Testing** - Increase code coverage
6. **Documentation** - Tutorials and guides

## 💬 Communication

- **GitHub Issues**: Bug reports and feature requests
- **Discussions**: General questions and ideas
- **Discord**: [Join our Discord](https://discord.gg/bitcoincorp) (coming soon)
- **Twitter**: [@BitcoinCorpLtd](https://twitter.com/bitcoincorpltd)

## 🏆 Recognition

Top contributors will receive:
- Additional $bContracts bonuses
- Recognition in README
- Early access to new features
- Governance voting power
- Invitation to core team

## ⚖️ Code of Conduct

- Be respectful and inclusive
- Provide constructive feedback
- Help others learn and grow
- Focus on what's best for the project
- No spam or self-promotion

## 🔐 Security

If you discover a security vulnerability:
1. **DO NOT** open a public issue
2. Email security@thebitcoincorporation.com
3. Include detailed description and proof of concept
4. Receive up to 5000 $bContracts for critical findings

## 📊 Token Wallet Setup

To receive $bContracts tokens:

1. **Add Your Wallet**: Include in your GitHub profile bio
2. **Or in PR**: Add wallet address in PR description
3. **Format**: `Wallet: 0x...` or `BSV: ...`

## 🚀 Getting Started

Ready to contribute? Here are good first issues:

- [ ] Add test coverage for AtomicSwap.sol
- [ ] Optimize gas in TokenFactory.sol
- [ ] Document DeveloperContract.sol
- [ ] Create integration tests
- [ ] Add deployment scripts

## 📈 Your Impact

Every contribution makes Bitcoin Contracts better ~~and earns you ownership in the ecosystem. Your code doesn't just help the project - it makes you a stakeholder in the Bitcoin Corporation ecosystem.~~ [[A1]](#amendments)

~~**Welcome to Open Source 2.0 - where contributors are owners!**~~ [[A1]](#amendments)

---

© 2025 The Bitcoin Corporation Ltd  
Company No. 16735102 | England and Wales