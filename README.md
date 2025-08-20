# Voting Smart Contract

This project contains a simple **Voting Smart Contract** deployed on the blockchain.

The Voting contract allows users to vote for predefined proposals. Each address can only vote once. 
The contract keeps track of votes and allows querying the winning proposal at any time.

## Deployment Information
- **Contract Name**: Voting
- **Deployed Address**: `0x5C9031Cbe2B61c1443cd26b7521f9A5380529F09`

## Usage

1. **Vote**
   - Call the `vote(uint proposalIndex)` function with the index of the proposal you want to vote for.
   - Each address can only vote once.

2. **Get Winning Proposal**
   - Call `getWinningProposal()` to view the description and vote count of the proposal currently winning.

## Example Proposals at Deployment
- Alice
- Bob
- Charlie

---

✅ Deployed successfully using Hardhat.

