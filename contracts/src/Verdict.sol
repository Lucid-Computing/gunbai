// SPDX-License-Identifier: Apache-2.0
pragma solidity ^0.8.28;

/// @notice The judge's answer on one market question. `None` is never a valid answer.
enum Verdict {
    None, // 0
    Yes, // 1
    No, // 2
    Invalid // 3: the question cannot be resolved from the evidence.
}

/// @title Verdicts
/// @notice The verdict's wire format: `output` in ERC-8551's `settleAction` is one byte, the enum value.
///         `outputCommitment` is `keccak256(output)`. Mirrored in prover/claim and app/src/lib/claim.ts.
library Verdicts {
    error UnsupportedVerdict(bytes output);

    /// @notice Reads `output`, and reverts on anything but one byte holding Yes, No or Invalid.
    function decode(bytes memory output) internal pure returns (Verdict) {
        if (output.length != 1) revert UnsupportedVerdict(output);
        uint8 value = uint8(output[0]);
        if (value == 0 || value > uint8(type(Verdict).max)) revert UnsupportedVerdict(output);
        return Verdict(value);
    }

    /// @notice The byte string `settleAction` takes for `verdict`.
    function encode(Verdict verdict) internal pure returns (bytes memory output) {
        output = abi.encodePacked(uint8(verdict));
        if (verdict == Verdict.None) revert UnsupportedVerdict(output);
    }
}
