---
title: "Authenticated secure messaging protocol (Python)"
date: 2026-07-28
summary: "A simulated end-to-end encrypted chat between Alice and Bob, with a signed key exchange, AES-GCM encryption, replay protection, and an attacker you can control to try to break it."
status: done
difficulty: intermediate
tags: [python, cryptography, security]
repo: https://github.com/Jawlt/Crypto-Demo
---

## What it is
A security course assignment: design a secure messaging protocol between two people, Alice and Bob, and prove it holds up against an attacker. It runs as a local simulation, so there's no real network. Messages travel over a fake "insecure channel" that an attacker can tamper with.

I turned it into an interactive terminal demo where you play all three roles: Alice, Bob and the attacker.

## The demo
- **Secure handshake:** Alice and Bob each send a fresh key signed with their long-term identity key. Each checks the other's signature, and both derive the same session keys.

- **Send messages:** type a message as Alice or Bob. It goes onto the channel encrypted, and gets decrypted when delivered.
![Handshake and a normal message](images/secure-messaging/secure-messaging.png)

- **Attack it:** while a message is in transit, the attacker can:
  - **Flip a bit** of the encrypted message → rejected
  - **Tamper with the header** (like the sequence number) → rejected
  - **Replay** an old message → rejected as already seen
![Tampering and replay attacks](images/secure-messaging/secure-messaging-1.png)

- **Man-in-the-middle demo:** runs the same key exchange *without* signatures, to show an attacker (Mallory) can sit in the middle and read everything. That's exactly why the real handshake signs its keys.
![Man-in-the-middle demo](images/secure-messaging/secure-messaging-2.png)

## How it works
- **Proving who you are:** Ed25519 signatures.
 
- **Agreeing on a shared secret:** X25519 (Diffie-Hellman).
 
- **Turning that secret into keys:** HKDF-SHA256.
 
- **Encrypting and tamper-proofing messages:** AES-256-GCM.
 
- **Tamper detection:** AES-GCM adds a tag that covers both the message and its header. Change one bit and decryption fails.
 
- **Replay protection:** every message has a sequence number, and a number seen before gets rejected.
 
- **Forward secrecy:** the one-time keys are deleted right after the handshake. Even if a long-term key leaks later, old messages stay safe.
 
## What I built
- `crypto_utils.py`: every call into the `cryptography` library, with no protocol logic.
 
- `party.py`: Alice and Bob (one class), with the handshake, sending, receiving and replay checks.
 
- `channel.py`: the simulated insecure network and the message formats.
 
- `attacks.py`: the attacker's tampering functions and the man-in-the-middle demo.
 
- `main.py`: the interactive menu.
 
## What I learned
- How a real secure-messaging handshake fits together: signatures, Diffie-Hellman, key derivation and encryption.
 
- Why each piece is needed, shown by breaking the protocol when a piece is missing (the man-in-the-middle demo).
 
- Using authenticated encryption (AES-GCM) so tampering is caught, not just hidden.
 