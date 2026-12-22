// SPDX-License-Identifier: Apache-2.0
pragma solidity ^0.8.28;

import {Test} from "forge-std/Test.sol";
import {stdJson} from "forge-std/StdJson.sol";
import {InferenceClaim, InferenceClaims} from "erc-8551/VerifiableInference.sol";
import {Verdict, Verdicts} from "../src/Verdict.sol";

/// @notice Checks the shared claim vector against ERC-8551's own library. The Rust and TypeScript tests check the
///         same file, so the contract, the guests and the app cannot disagree on a digest without a red test.
contract ClaimVectorTest is Test {
    using stdJson for string;

    string internal json;
    InferenceClaim internal base;

    function setUp() public {
        json = vm.readFile("../fixtures/claim-vector.json");
        vm.chainId(json.readUint(".chainId"));
        base = InferenceClaim({
            modelCommitment: json.readBytes32(".modelCommitment"),
            inputCommitment: json.readBytes32(".inputCommitment"),
            outputCommitment: bytes32(0),
            policyCommitment: json.readBytes32(".policyCommitment"),
            context: InferenceClaims.actionContext(json.readAddress(".market"), json.readBytes32(".actionId"))
        });
    }

    function test_ContextMatchesVector() public view {
        assertEq(base.context, json.readBytes32(".context"));
    }

    function test_DigestsMatchVector() public view {
        checkVerdict(0, "YES", Verdict.Yes);
        checkVerdict(1, "NO", Verdict.No);
        checkVerdict(2, "INVALID", Verdict.Invalid);
    }

    function checkVerdict(uint256 index, string memory name, Verdict verdict) internal view {
        string memory key = string.concat(".verdicts[", vm.toString(index), "]");
        assertEq(json.readString(string.concat(key, ".verdict")), name);
        bytes memory output = Verdicts.encode(verdict);
        assertEq(output, json.readBytes(string.concat(key, ".output")));

        InferenceClaim memory claim = base;
        claim.outputCommitment = keccak256(output);
        assertEq(claim.outputCommitment, json.readBytes32(string.concat(key, ".outputCommitment")));
        assertEq(InferenceClaims.hashClaim(claim), json.readBytes32(string.concat(key, ".claimDigest")));
    }

    // Negative control: a claim made for one market action or chain is not the claim for another.
    function test_ContextBindsMarketActionAndChain() public {
        address market = json.readAddress(".market");
        bytes32 actionId = json.readBytes32(".actionId");
        assertNotEq(InferenceClaims.actionContext(address(0xdead), actionId), base.context);
        assertNotEq(InferenceClaims.actionContext(market, bytes32(uint256(actionId) + 1)), base.context);
        vm.chainId(1);
        assertNotEq(InferenceClaims.actionContext(market, actionId), base.context);
    }

    function test_DecodeRoundTrips() public pure {
        for (uint8 v = 1; v <= uint8(type(Verdict).max); v++) {
            assertEq(uint8(Verdicts.decode(Verdicts.encode(Verdict(v)))), v);
        }
    }

    // Negative control: only the three one-byte verdicts decode. The edge cases are explicit: a fuzzer rarely draws them.
    function test_DecodeRejectsEverythingElse() public {
        expectRejected("");
        expectRejected(hex"00");
        expectRejected(hex"04");
        expectRejected(hex"ff");
        expectRejected(hex"0101");
    }

    function test_EncodeRejectsNone() public {
        vm.expectRevert(abi.encodeWithSelector(Verdicts.UnsupportedVerdict.selector, bytes(hex"00")));
        this.encode(Verdict.None);
    }

    function expectRejected(bytes memory output) internal {
        vm.expectRevert(abi.encodeWithSelector(Verdicts.UnsupportedVerdict.selector, output));
        this.decode(output);
    }

    function encode(Verdict verdict) external pure returns (bytes memory) {
        return Verdicts.encode(verdict);
    }

    function decode(bytes memory output) external pure returns (Verdict) {
        return Verdicts.decode(output);
    }
}
