/**
 * src/pages/units/Unit2Content.jsx
 * Unit II — Cryptography & Network Security Fundamentals
 * Native JSX — no dangerouslySetInnerHTML
 */

import {
  SectionLabel,
  QuestionCard,
  Label,
  BodyText,
  Grid,
  Card,
  Step,
  Bullet,
  Hr,
  Mono,
  Note,
  Table,
  Flow,
} from "../../components/unit/UnitPrimitives.jsx";

export default function Unit2Content() {
  return (
    <div>
      <SectionLabel>Part A — Repeated questions (high priority)</SectionLabel>

      {/* Q1 */}
      <QuestionCard
        id="u2q1"
        badge="Q1"
        badgeVariant="rep"
        marks="2 marks"
        marksVariant="m2"
        title="Define Cryptography. What are the goals of cryptography?"
      >
        <Label>Definition</Label>
        <BodyText>
          Cryptography is the science and art of transforming readable data
          (plaintext) into an unreadable form (ciphertext) and back, ensuring
          secure communication in the presence of adversaries. It involves
          techniques for encrypting and decrypting messages.
        </BodyText>
        <Label>Goals of Cryptography</Label>
        <Grid cols={3}>
          <Card title="Confidentiality">
            Ensures only authorized parties can read the message. Achieved via
            encryption (AES, RSA).
          </Card>
          <Card title="Integrity">
            Ensures data has not been altered in transit. Achieved via hash
            functions and MACs.
          </Card>
          <Card title="Authentication">
            Verifies the identity of the sender. Achieved via digital signatures
            and certificates.
          </Card>
          <Card title="Non-Repudiation">
            Prevents sender from denying they sent a message. Achieved via
            digital signatures with public key crypto.
          </Card>
          <Card title="Key Exchange">
            Allows two parties to securely establish a shared key over an
            insecure channel (Diffie-Hellman).
          </Card>
          <Card title="Availability (indirect)">
            Encryption-protected systems are more resilient as attackers cannot
            easily alter data or inject commands.
          </Card>
        </Grid>
      </QuestionCard>

      {/* Q2 */}
      <QuestionCard
        id="u2q2"
        badge="Q2"
        badgeVariant="rep"
        marks="4 marks"
        marksVariant="m4"
        title="Differentiate between Symmetric Key and Asymmetric Key Cryptography. Give examples."
      >
        <Table
          headers={["Feature", "Symmetric Key", "Asymmetric Key"]}
          rows={[
            [
              "Keys used",
              "Single shared secret key for both encryption and decryption",
              "Key pair: public key (encrypt) and private key (decrypt)",
            ],
            [
              "Speed",
              "Very fast — suitable for bulk data encryption",
              "Slow — computationally expensive; used for small data / key exchange",
            ],
            [
              "Key distribution",
              "Key must be securely shared beforehand (key distribution problem)",
              "Public key can be freely distributed; private key is kept secret",
            ],
            [
              "Scalability",
              "Poor — n parties need n(n-1)/2 keys",
              "Better — each party only needs one key pair",
            ],
            [
              "Security model",
              "Security depends on key secrecy",
              "Security depends on mathematical hardness (factoring, DLP)",
            ],
            [
              "Examples",
              "AES, DES, 3DES, RC4, Blowfish",
              "RSA, ECC, DSA, Diffie-Hellman",
            ],
            [
              "Use cases",
              "File encryption, disk encryption, bulk data transfer",
              "TLS handshake, digital signatures, email (PGP), key exchange",
            ],
          ]}
        />
        <Note>
          In practice, hybrid encryption is used: asymmetric crypto exchanges a
          symmetric key, then symmetric crypto encrypts the actual data. This
          gives both security and speed. (TLS uses this approach.)
        </Note>
      </QuestionCard>

      {/* Q3 */}
      <QuestionCard
        id="u2q3"
        badge="Q3"
        badgeVariant="rep"
        marks="4 marks"
        marksVariant="m4"
        title="Explain the DES (Data Encryption Standard) algorithm. What are its weaknesses?"
      >
        <Label>DES Overview</Label>
        <BodyText>
          DES is a symmetric block cipher developed by IBM and adopted as a
          federal standard in 1977. It encrypts 64-bit blocks of data using a
          56-bit key, using a Feistel network structure with 16 rounds.
        </BodyText>
        <Label>DES Process</Label>
        <Step n={1}>
          Initial Permutation (IP): 64-bit plaintext is permuted according to a
          fixed table.
        </Step>
        <Step n={2}>
          16 Feistel Rounds: Block is split into L (left) and R (right) 32-bit
          halves. Each round: L(i) = R(i-1); R(i) = L(i-1) XOR F(R(i-1), K(i))
          where F is the round function and K(i) is the round subkey.
        </Step>
        <Step n={3}>
          The round function F involves: Expansion E (32→48 bits), XOR with
          round key, 8 S-box substitutions (48→32 bits), P-box permutation.
        </Step>
        <Step n={4}>
          16 subkeys (48 bits each) are derived from the 56-bit master key using
          PC-1, circular shifts, and PC-2 permutations.
        </Step>
        <Step n={5}>
          Final Permutation (IP⁻¹): Inverse of initial permutation applied to
          produce 64-bit ciphertext.
        </Step>
        <Label>Weaknesses of DES</Label>
        <Grid cols={2}>
          <Card title="Short Key Length (56 bits)">
            Only 2⁵⁶ ≈ 7.2 × 10¹⁶ possible keys. In 1999, DES was brute-forced
            in 22 hours by the EFF's Deep Crack machine. Completely insecure
            today.
          </Card>
          <Card title="64-bit Block Size">
            Small block size leads to birthday paradox issues — after 2³² blocks
            (~4 GB), patterns may emerge allowing attacks.
          </Card>
          <Card title="Weak and Semi-Weak Keys">
            Certain key values produce only 1 or 4 distinct subkeys instead of
            16, making encryption trivially weak.
          </Card>
          <Card title="Deprecated">
            NIST formally withdrew DES in 2005. Replaced by AES (Advanced
            Encryption Standard) with 128/192/256-bit keys.
          </Card>
        </Grid>
        <Note>
          Triple DES (3DES) applies DES three times (Encrypt-Decrypt-Encrypt)
          with different keys, giving 112-bit effective security. Still used in
          legacy banking systems but deprecated by NIST in 2023.
        </Note>
      </QuestionCard>

      {/* Q4 */}
      <QuestionCard
        id="u2q4"
        badge="Q4"
        badgeVariant="rep"
        marks="4 marks"
        marksVariant="m4"
        title="Explain AES (Advanced Encryption Standard). Why is it preferred over DES?"
      >
        <Label>AES Overview</Label>
        <BodyText>
          AES is a symmetric block cipher standardized by NIST in 2001,
          replacing DES. It operates on 128-bit blocks and supports three key
          lengths: 128-bit (10 rounds), 192-bit (12 rounds), and 256-bit (14
          rounds). Based on the Rijndael algorithm by Daemen and Rijmen.
        </BodyText>
        <Label>AES Structure — Each Round Contains:</Label>
        <Grid cols={2}>
          <Card title="SubBytes">
            Each byte of the 4×4 state matrix is replaced by another byte using
            the AES S-box (non-linear substitution for confusion).
          </Card>
          <Card title="ShiftRows">
            Rows of the state matrix are cyclically shifted left by 0, 1, 2, and
            3 positions respectively (provides diffusion).
          </Card>
          <Card title="MixColumns">
            Each column of the state matrix is multiplied by a fixed polynomial
            over GF(2⁸) — further diffuses bits across columns.
          </Card>
          <Card title="AddRoundKey">
            Each byte is XORed with a byte from the round key derived from the
            key schedule (Key expansion using Rijndael key schedule).
          </Card>
        </Grid>
        <Label>AES vs DES Comparison</Label>
        <Table
          headers={["Feature", "DES", "AES"]}
          rows={[
            ["Block size", "64 bits", "128 bits"],
            ["Key size", "56 bits (insecure)", "128, 192, or 256 bits"],
            [
              "Number of rounds",
              "16 Feistel rounds",
              "10, 12, or 14 SPN rounds",
            ],
            [
              "Structure",
              "Feistel Network",
              "Substitution-Permutation Network (SPN)",
            ],
            [
              "Security status",
              "Broken — deprecated 2005",
              "Secure — current standard",
            ],
            [
              "Speed (hardware)",
              "Slower on modern hardware",
              "Very fast; native CPU instructions (AES-NI)",
            ],
            [
              "Attacks known",
              "Brute-force in <1 day",
              "No practical attack; best known is 4× faster than brute force (negligible)",
            ],
          ]}
        />
      </QuestionCard>

      {/* Q5 */}
      <QuestionCard
        id="u2q5"
        badge="Q5"
        badgeVariant="rep"
        marks="4 marks"
        marksVariant="m4"
        title="Explain the RSA algorithm with a numerical example."
      >
        <Label>RSA Key Generation</Label>
        <Step n={1}>
          Choose two large prime numbers p and q (in practice, 2048 bits each).
        </Step>
        <Step n={2}>
          Compute n = p × q (modulus). n is used in both public and private
          keys.
        </Step>
        <Step n={3}>Compute Euler's totient φ(n) = (p-1)(q-1).</Step>
        <Step n={4}>
          Choose public exponent e: 1 &lt; e &lt; φ(n) and gcd(e, φ(n)) = 1.
          Common choice: e = 65537.
        </Step>
        <Step n={5}>
          Calculate private exponent d: d = e⁻¹ mod φ(n) using Extended
          Euclidean Algorithm.
        </Step>
        <Step n={6}>
          Public key: (e, n) — share this. Private key: (d, n) — keep secret.
          Discard p, q, φ(n).
        </Step>
        <Label>Numerical Example (small values)</Label>
        <Mono>{`p = 61, q = 53
n = p × q = 61 × 53 = 3233
φ(n) = (61-1)(53-1) = 60 × 52 = 3120
e = 17  (gcd(17, 3120) = 1 ✓)
d = 17⁻¹ mod 3120 = 2753  (because 17 × 2753 = 46801 = 15 × 3120 + 1)

Public key:  (e=17, n=3233)
Private key: (d=2753, n=3233)

Encrypt message M=65:
C = M^e mod n = 65^17 mod 3233 = 2790

Decrypt ciphertext C=2790:
M = C^d mod n = 2790^2753 mod 3233 = 65 ✓`}</Mono>
        <Note>
          RSA security relies on the difficulty of factoring n = p × q into p
          and q when n is very large (2048+ bits). If factored, the private key
          can be derived. Quantum computers (Shor's algorithm) threaten RSA.
        </Note>
      </QuestionCard>

      {/* Q6 */}
      <QuestionCard
        id="u2q6"
        badge="Q6"
        badgeVariant="rep"
        marks="4 marks"
        marksVariant="m4"
        title="Explain the Diffie-Hellman Key Exchange algorithm with an example."
      >
        <Label>Purpose</Label>
        <BodyText>
          Diffie-Hellman (DH) is a key exchange protocol that allows two parties
          to establish a shared secret key over an insecure public channel
          without ever transmitting the key itself. Published by Whitfield
          Diffie and Martin Hellman in 1976 — first public key cryptography
          concept.
        </BodyText>
        <Label>Algorithm Steps</Label>
        <Step n={1}>
          Alice and Bob publicly agree on a large prime p and a primitive root g
          (generator). (p and g are public.)
        </Step>
        <Step n={2}>
          Alice chooses secret integer a, computes A = g^a mod p, and sends A to
          Bob.
        </Step>
        <Step n={3}>
          Bob chooses secret integer b, computes B = g^b mod p, and sends B to
          Alice.
        </Step>
        <Step n={4}>
          Alice computes shared key: K = B^a mod p = (g^b)^a mod p = g^(ab) mod
          p.
        </Step>
        <Step n={5}>
          Bob computes shared key: K = A^b mod p = (g^a)^b mod p = g^(ab) mod p.
        </Step>
        <Step n={6}>
          Both arrive at the same shared secret K = g^(ab) mod p without ever
          transmitting it!
        </Step>
        <Label>Numerical Example</Label>
        <Mono>{`Public values: p = 23, g = 5

Alice: a = 6 (secret)
       A = 5^6 mod 23 = 15625 mod 23 = 8  → sends 8 to Bob

Bob:   b = 15 (secret)
       B = 5^15 mod 23 = 30517578125 mod 23 = 19  → sends 19 to Alice

Alice: K = 19^6 mod 23 = 47045881 mod 23 = 2
Bob:   K = 8^15 mod 23 = 35184372088832 mod 23 = 2 ✓

Shared Secret = 2`}</Mono>
        <Note>
          An eavesdropper who sees p=23, g=5, A=8, B=19 cannot compute K without
          solving the Discrete Logarithm Problem (computationally infeasible for
          large values). DH is vulnerable to MITM attacks — use authenticated DH
          (certificates) in practice.
        </Note>
      </QuestionCard>

      {/* Q7 */}
      <QuestionCard
        id="u2q7"
        badge="Q7"
        badgeVariant="rep"
        marks="4 marks"
        marksVariant="m4"
        title="What are Hash Functions? Explain MD5 and SHA. Compare them."
      >
        <Label>Hash Functions</Label>
        <BodyText>
          A cryptographic hash function takes an input of arbitrary length and
          produces a fixed-length output (hash/digest/fingerprint). Properties:
          Deterministic (same input = same hash), Fast computation, Pre-image
          resistance (can't find input from hash), Collision resistance (can't
          find two inputs with same hash), Avalanche effect (small change =
          completely different hash).
        </BodyText>
        <Table
          headers={["Feature", "MD5", "SHA-1", "SHA-256 (SHA-2)"]}
          rows={[
            [
              "Output size",
              "128 bits (32 hex chars)",
              "160 bits (40 hex chars)",
              "256 bits (64 hex chars)",
            ],
            ["Rounds", "64", "80", "64"],
            ["Block size", "512 bits", "512 bits", "512 bits"],
            ["Speed", "Very fast", "Fast", "Moderate"],
            [
              "Status",
              "Broken — collision attacks demonstrated (2004)",
              "Broken — SHAttered attack (2017)",
              "Currently secure",
            ],
            [
              "Use today",
              "Only checksums/non-security file verification",
              "Deprecated in TLS",
              "TLS 1.3, SSH, code signing, git commits",
            ],
          ]}
        />
        <Label>Applications</Label>
        <Grid cols={2}>
          <Card title="Password Storage">
            Passwords are stored as hashes (never plaintext). bcrypt, scrypt, or
            Argon2 (not MD5/SHA-1) with salt to prevent rainbow table attacks.
          </Card>
          <Card title="Data Integrity">
            File download checksums, git commits, blockchain (SHA-256 in
            Bitcoin), software signing (code integrity).
          </Card>
          <Card title="Digital Signatures">
            Hash the message first, then sign the hash (much faster than signing
            raw data). RSA-SHA256, ECDSA-SHA256.
          </Card>
          <Card title="HMAC">
            Hash-based Message Authentication Code — combines hash with secret
            key to provide both integrity and authentication.
          </Card>
        </Grid>
      </QuestionCard>

      {/* Q8 */}
      <QuestionCard
        id="u2q8"
        badge="Q8"
        badgeVariant="rep"
        marks="4 marks"
        marksVariant="m4"
        title="What is a Digital Signature? How does it work? What are its applications?"
      >
        <Label>Digital Signature Overview</Label>
        <BodyText>
          A digital signature is an electronic equivalent of a handwritten
          signature, providing authentication, integrity, and non-repudiation
          for digital messages or documents. Based on asymmetric cryptography —
          the signer uses their private key, and verification uses their public
          key.
        </BodyText>
        <Label>How Digital Signatures Work</Label>
        <Step n={1}>
          <strong>Signing (Sender side):</strong> Sender computes hash of the
          message: H = Hash(M).
        </Step>
        <Step n={2}>
          Sender encrypts the hash with their private key: S = E(privKey, H). S
          is the digital signature.
        </Step>
        <Step n={3}>
          Sender transmits both M (message) and S (signature) to receiver.
        </Step>
        <Step n={4}>
          <strong>Verification (Receiver side):</strong> Receiver decrypts
          signature using sender's public key: H' = D(pubKey, S).
        </Step>
        <Step n={5}>Receiver independently computes: H = Hash(M).</Step>
        <Step n={6}>
          If H' == H, the signature is valid — message is authentic and
          unmodified.
        </Step>
        <Note>
          Only the sender's private key could have produced S. Since the private
          key is secret, no one else could have signed it → Non-repudiation. If
          M was changed in transit, H' ≠ H → Integrity protection.
        </Note>
        <Label>Applications</Label>
        <Grid cols={3}>
          <Card title="Email Security">
            S/MIME and PGP use digital signatures to authenticate email senders
            and ensure message integrity.
          </Card>
          <Card title="Code Signing">
            Software companies sign executables and updates so OS can verify
            authenticity before installation.
          </Card>
          <Card title="SSL/TLS">
            Web server presents a certificate signed by a trusted CA. Browser
            verifies the CA's digital signature to establish trust.
          </Card>
          <Card title="Legal Documents">
            e-Signing platforms (DocuSign, Adobe Sign) use digital signatures
            that are legally binding in many jurisdictions.
          </Card>
          <Card title="Blockchain">
            Bitcoin/Ethereum transactions are signed with ECDSA to prove
            ownership and prevent unauthorized transfers.
          </Card>
          <Card title="PKI">
            Foundation of Public Key Infrastructure — CAs digitally sign
            certificates to establish a chain of trust.
          </Card>
        </Grid>
      </QuestionCard>

      <SectionLabel>Part B — New K-Scheme questions</SectionLabel>

      {/* NQ1 */}
      <QuestionCard
        id="u2nq1"
        badge="NQ1"
        badgeVariant="new"
        marks="4 marks"
        marksVariant="m4"
        title="Explain Block Cipher modes of operation: ECB, CBC, CFB, OFB. When would you use each?"
      >
        <BodyText>
          Block ciphers like AES encrypt fixed-size blocks. When encrypting data
          larger than one block, a mode of operation defines how successive
          blocks are handled.
        </BodyText>
        <Table
          headers={["Mode", "Full Name", "How it works", "Weakness/Use case"]}
          rows={[
            [
              "ECB",
              "Electronic Codebook",
              "Each block encrypted independently with same key. Same plaintext block → same ciphertext block.",
              "INSECURE — reveals patterns (identical blocks → identical ciphertext). Never use for real data.",
            ],
            [
              "CBC",
              "Cipher Block Chaining",
              "Each plaintext block is XORed with the previous ciphertext block before encryption. Requires IV (initialization vector).",
              "Secure; cannot parallelize encryption. Used in SSL/TLS (legacy), file encryption.",
            ],
            [
              "CFB",
              "Cipher Feedback",
              "Operates as a stream cipher — encrypts the IV, XORs with plaintext to produce ciphertext. Previous ciphertext fed back.",
              "No padding needed; error propagates. Used for streaming data.",
            ],
            [
              "OFB",
              "Output Feedback",
              "Like CFB but feeds back the output of the cipher (not the ciphertext). Keystream is generated independently.",
              "Bit errors do not propagate. Used in noisy channels (satellite). But IV must be unique.",
            ],
          ]}
        />
        <Note>
          Modern recommendation: Use AES-GCM (Galois/Counter Mode) which
          provides both encryption and authentication in a single pass. CTR mode
          is also widely used for its parallelizability.
        </Note>
      </QuestionCard>

      {/* NQ2 */}
      <QuestionCard
        id="u2nq2"
        badge="NQ2"
        badgeVariant="new"
        marks="4 marks"
        marksVariant="m4"
        title="What is Public Key Infrastructure (PKI)? Explain its components and how it works."
      >
        <Label>PKI Overview</Label>
        <BodyText>
          Public Key Infrastructure (PKI) is a framework of policies, processes,
          technologies, and standards for managing digital certificates and
          public-key encryption to enable secure electronic transfer of
          information over networks.
        </BodyText>
        <Label>PKI Components</Label>
        <Grid cols={2}>
          <Card title="Certificate Authority (CA)">
            Trusted third party that issues, signs, and revokes digital
            certificates. Root CAs are self-signed; intermediate CAs are signed
            by Root CAs. Examples: DigiCert, Let's Encrypt, Comodo.
          </Card>
          <Card title="Registration Authority (RA)">
            Offloads certificate enrollment tasks from the CA. Verifies the
            identity of certificate requestors before forwarding requests to the
            CA for signing.
          </Card>
          <Card title="Digital Certificate (X.509)">
            Electronic document binding a public key to an entity. Contains:
            subject name, public key, issuer (CA) name, validity period, serial
            number, CA's digital signature.
          </Card>
          <Card title="Certificate Revocation List (CRL)">
            List of certificates that have been revoked before their expiry date
            (e.g., due to key compromise). OCSP is the modern online alternative
            for real-time revocation checking.
          </Card>
          <Card title="Certificate Store">
            Local repository on client/server where trusted CA certificates are
            stored. Browser trusts websites whose certificates chain back to a
            trusted root CA in this store.
          </Card>
          <Card title="Key Escrow">
            Optional: Copies of private keys stored securely by a trusted third
            party for recovery purposes. Used in enterprise environments.
          </Card>
        </Grid>
        <Label>How PKI enables HTTPS</Label>
        <Step n={1}>
          Website generates a key pair and submits a Certificate Signing Request
          (CSR) to a CA.
        </Step>
        <Step n={2}>
          CA verifies domain ownership and signs the certificate with its
          private key.
        </Step>
        <Step n={3}>
          Website installs the signed certificate on its server.
        </Step>
        <Step n={4}>
          Browser connects: server presents its certificate. Browser verifies
          the CA's signature using the CA's public key (pre-installed in
          browser's trust store).
        </Step>
        <Step n={5}>
          If valid, browser trusts the server's public key and proceeds with TLS
          handshake.
        </Step>
      </QuestionCard>
    </div>
  );
}
