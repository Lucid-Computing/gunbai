---
name: record-measurement
description: Record, check or quote a performance, cost, gas or size number. Use when a benchmark finishes, when a number is about to go into the README, the app, a post or a pull request, or when someone reports a figure in chat.
---

# Record a measurement

`docs/MEASUREMENTS.md` is the only place a number starts. Everything else copies from it.

1. **Pick the status honestly.** Measured: you ran it from this repository. Cited: you opened the public page and read it there. Reported: someone told us. Derived: computed from other rows, with the formula shown.
2. **For a measured number, record all of this:**
   - the value with its unit, and how many runs (median and range if more than one);
   - the commit, the exact command, and the input (small or full-size, which request);
   - tool versions, hardware (CPU or GPU model, count, memory) and date;
   - what the number leaves out, such as setup, queueing, calldata or base gas.
3. **For gas, name the scope:** a whole transaction or one call, on which network or fork block, with which compiler settings.
4. **For cost, separate price from work.** Give the resource used and the price paid, with its date.
5. **Compare like with like.** Same FlashProve commit, same request, same machine where possible. Step counts from two ZisK versions are not comparable without saying so.
6. **Keep the bad runs.** A failed or slow run is a row too.
7. **Before it goes public:** the status is Measured or Cited, the conditions sit next to the number, and whoever measured it agrees.
