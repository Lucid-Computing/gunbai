//! The ERC-8551 claim of a market verdict (docs/SPEC.md § 2). Every guest computes its public value with this
//! crate, so SP1 and ZisK cannot disagree on a digest. `fixtures/claim-vector.json` ties it to the Solidity
//! library and to the app.
#![no_std]

use tiny_keccak::{Hasher, Keccak};

const CLAIM_TYPE: &[u8] = b"InferenceClaim(bytes32 modelCommitment,bytes32 inputCommitment,bytes32 outputCommitment,bytes32 policyCommitment,bytes32 context)";
const CONTEXT_TYPE: &[u8] =
    b"InferenceActionContext(uint256 chainId,address consumer,bytes32 actionId)";

/// Ethereum keccak256 over the concatenation of `parts`.
pub fn keccak256(parts: &[&[u8]]) -> [u8; 32] {
    let mut hasher = Keccak::v256();
    for part in parts {
        hasher.update(part);
    }
    let mut out = [0; 32];
    hasher.finalize(&mut out);
    out
}

/// The judge's answer. The byte value is the `output` that `settleAction` takes.
#[derive(Clone, Copy, Debug, PartialEq, Eq)]
#[repr(u8)]
pub enum Verdict {
    Yes = 1,
    No = 2,
    Invalid = 3,
}

impl Verdict {
    pub fn output_commitment(self) -> [u8; 32] {
        keccak256(&[&[self as u8]])
    }
}

/// `InferenceClaims.actionContext` for a market contract on `chain_id`.
pub fn action_context(chain_id: u64, market: &[u8; 20], action_id: &[u8; 32]) -> [u8; 32] {
    let mut chain = [0; 32];
    chain[24..].copy_from_slice(&chain_id.to_be_bytes());
    keccak256(&[
        &keccak256(&[CONTEXT_TYPE]),
        &chain,
        &[0; 12],
        market,
        action_id,
    ])
}

/// ERC-8551 `InferenceClaim`.
#[derive(Clone, Copy, Debug)]
pub struct Claim {
    pub model_commitment: [u8; 32],
    pub input_commitment: [u8; 32],
    pub output_commitment: [u8; 32],
    pub policy_commitment: [u8; 32],
    pub context: [u8; 32],
}

impl Claim {
    /// `InferenceClaims.hashClaim`: the 32 bytes a guest commits.
    pub fn digest(&self) -> [u8; 32] {
        keccak256(&[
            &keccak256(&[CLAIM_TYPE]),
            &self.model_commitment,
            &self.input_commitment,
            &self.output_commitment,
            &self.policy_commitment,
            &self.context,
        ])
    }
}

#[cfg(test)]
mod tests {
    extern crate std;
    use super::*;
    use serde_json::Value;

    fn bytes<const N: usize>(v: &Value) -> [u8; N] {
        let s = v.as_str().unwrap().strip_prefix("0x").unwrap();
        hex::decode(s).unwrap().try_into().unwrap()
    }

    #[test]
    fn matches_the_shared_vector() {
        let v: Value =
            serde_json::from_str(include_str!("../../../fixtures/claim-vector.json")).unwrap();
        let context = action_context(
            v["chainId"].as_u64().unwrap(),
            &bytes(&v["market"]),
            &bytes(&v["actionId"]),
        );
        assert_eq!(context, bytes(&v["context"]));

        let verdicts = [Verdict::Yes, Verdict::No, Verdict::Invalid];
        assert_eq!(v["verdicts"].as_array().unwrap().len(), verdicts.len());
        for (i, verdict) in verdicts.into_iter().enumerate() {
            let want = &v["verdicts"][i];
            assert_eq!([verdict as u8], bytes(&want["output"]));
            let claim = Claim {
                model_commitment: bytes(&v["modelCommitment"]),
                input_commitment: bytes(&v["inputCommitment"]),
                output_commitment: verdict.output_commitment(),
                policy_commitment: bytes(&v["policyCommitment"]),
                context,
            };
            assert_eq!(claim.output_commitment, bytes(&want["outputCommitment"]));
            assert_eq!(claim.digest(), bytes(&want["claimDigest"]));
        }
    }
}
