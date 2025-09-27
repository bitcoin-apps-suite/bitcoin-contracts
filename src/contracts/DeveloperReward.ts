import {
    assert,
    ByteString,
    hash160,
    hash256,
    method,
    prop,
    PubKey,
    PubKeyHash,
    Sig,
    SmartContract,
    Utils
} from 'scrypt-ts'

/**
 * DeveloperReward Contract
 * Automatically distributes $bContracts tokens to developers when PRs are merged
 * Integrates with GitHub Actions to reward contributors
 */
export class DeveloperReward extends SmartContract {
    @prop()
    treasuryPubKey: PubKey

    @prop()
    githubOracle: PubKey  // Oracle that verifies GitHub PR merges

    @prop()
    readonly baseReward: bigint = 100n  // Base reward in $bContracts

    constructor(treasuryPubKey: PubKey, githubOracle: PubKey) {
        super(...arguments)
        this.treasuryPubKey = treasuryPubKey
        this.githubOracle = githubOracle
    }

    @method()
    public rewardContributor(
        contributorAddress: PubKeyHash,
        pullRequestId: ByteString,
        rewardMultiplier: bigint,
        oracleSig: Sig,
        treasurySig: Sig
    ) {
        // Verify the GitHub oracle confirms PR was merged
        assert(this.checkSig(oracleSig, this.githubOracle), 'Invalid oracle signature')
        
        // Verify treasury authorization
        assert(this.checkSig(treasurySig, this.treasuryPubKey), 'Invalid treasury signature')

        // Calculate reward based on contribution type
        // Multiplier determined by PR complexity (1x-50x)
        assert(rewardMultiplier >= 1n && rewardMultiplier <= 50n, 'Invalid multiplier')
        const rewardAmount = this.baseReward * rewardMultiplier

        // Build output sending tokens to contributor
        const contributorOutput = Utils.buildPublicKeyHashOutput(
            contributorAddress,
            rewardAmount
        )

        // Return remaining funds to treasury
        const remainingValue = this.ctx.utxo.value - rewardAmount
        const treasuryOutput = Utils.buildPublicKeyHashOutput(
            hash160(this.treasuryPubKey),
            remainingValue
        )

        const outputs = contributorOutput + treasuryOutput
        assert(this.ctx.hashOutputs == hash256(outputs), 'Invalid reward outputs')
    }

    @method()
    public refillTreasury(refillAmount: bigint, treasurySig: Sig) {
        // Allow treasury to add more tokens for rewards
        assert(this.checkSig(treasurySig, this.treasuryPubKey), 'Invalid treasury signature')
        
        const newBalance = this.ctx.utxo.value + refillAmount
        const output = this.buildStateOutput(newBalance)
        assert(this.ctx.hashOutputs == hash256(output), 'Invalid refill output')
    }
}