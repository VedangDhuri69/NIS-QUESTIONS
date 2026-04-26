/**
 * src/pages/units/Unit3Content.jsx
 * Unit III — Complete Solutions
 * Cryptography — All questions solved by mark allocation.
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
} from "../../components/unit/UnitPrimitives.jsx";

export default function Unit3Content() {
  return (
    <div>
      <SectionLabel>Part A — Repeated questions (high priority)</SectionLabel>

      {/* Q18 */}
      <QuestionCard
        id="u3q18"
        badge="Q18"
        badgeVariant="rep"
        marks="2 marks"
        marksVariant="m2"
        title="Define: (i) Cryptography (ii) Cryptanalysis (iii) Cryptology"
      >
        <Grid cols={3}>
          <Card title="Cryptography">
            The art and science of transforming readable plaintext into unintelligible ciphertext and back, using keys and algorithms. Goal: secure communication.
          </Card>
          <Card title="Cryptanalysis">
            The science of breaking codes — obtaining the meaning of encrypted data without access to the secret key. Methods: brute force, known-plaintext, chosen-plaintext attacks.
          </Card>
          <Card title="Cryptology">
            The broader science combining Cryptography (designing secure systems) and Cryptanalysis (breaking them). Cryptology = Cryptography + Cryptanalysis.
          </Card>
        </Grid>
      </QuestionCard>

      {/* Q19 */}
      <QuestionCard
        id="u3q19"
        badge="Q19"
        badgeVariant="rep"
        marks="4 marks"
        marksVariant="m4"
        title="Explain Steganography technique with a suitable example."
      >
        <Label>Definition</Label>
        <BodyText>
          Steganography (from Greek: "covered writing") is the art and science of hiding a secret message within an ordinary file so that the very existence of the communication is concealed. Unlike cryptography — which scrambles a message so it cannot be read — steganography hides the message so it cannot even be detected.
        </BodyText>
        <Hr />
        <Label>Process</Label>
        <Step n={1}>
          <strong>Choose a carrier file:</strong> A normal-looking file — e.g., a digital image (JPEG/PNG), audio (MP3), or video.
        </Step>
        <Step n={2}>
          <strong>Embed using LSB technique:</strong> The least significant bit of each pixel's color value is replaced with one bit of the secret message. This change is imperceptible to the human eye.
        </Step>
        <Step n={3}>
          <strong>Transmit:</strong> The modified file (stego object) is sent through normal channels. It looks like an ordinary image to anyone who sees it.
        </Step>
        <Step n={4}>
          <strong>Decode:</strong> The recipient uses the same tool and key to extract the hidden message.
        </Step>
        <Hr />
        <Label>Example</Label>
        <BodyText>
          A spy sends a 1000×1000 pixel photograph of a sunset. Hidden inside the LSBs of the blue channel of each pixel is a secret message. The image looks completely normal. Only the receiver who knows the extraction algorithm can retrieve the hidden text.
        </BodyText>
        <Table
          headers={["Feature", "Cryptography", "Steganography"]}
          rows={[
            ["Goal", "Makes the message unreadable", "Hides the existence of the message"],
            ["Output", "Ciphertext (obviously encrypted)", "Stego media (looks like normal file)"],
            ["If discovered", "Cannot be read without key", "Secret data becomes accessible"]
          ]}
        />
      </QuestionCard>

      {/* Q20 */}
      <QuestionCard
        id="u3q20"
        badge="Q20"
        badgeVariant="rep"
        marks="4 marks"
        marksVariant="m4"
        title="Differentiate between Symmetric and Asymmetric Key Cryptography (any four points)."
      >
        <Table
          headers={["Feature", "Symmetric Key", "Asymmetric Key"]}
          rows={[
            ["Keys used", "Same single key for both encryption and decryption (secret key)", "Two different keys — public key (encrypt) and private key (decrypt)"],
            ["Speed", "Very fast — suitable for bulk data encryption", "Slower — computationally intensive"],
            ["Key distribution", "Major problem — key must be shared securely before communication", "Not a problem — public key can be shared openly"],
            ["Key management", "N(N-1)/2 keys needed for N users — grows rapidly", "Each user needs only one key pair; scales well"],
            ["Digital signatures", "Cannot be directly used for digital signatures", "Can be used for digital signatures"],
            ["Examples", "DES, Triple-DES, AES, IDEA, Blowfish", "RSA, Diffie-Hellman, ECC, DSA"]
          ]}
        />
      </QuestionCard>

      {/* Q21 */}
      <QuestionCard
        id="u3q21"
        badge="Q21"
        badgeVariant="rep"
        marks="4 marks"
        marksVariant="m4"
        title='Explain Caesar Cipher with example. Convert plain text using Caesar Cipher with shift 4: "CERTIFICATE"'
      >
        <Label>Definition and formula</Label>
        <BodyText>
          Caesar Cipher replaces each letter in the plaintext with a letter K positions further down the alphabet.
        </BodyText>
        <Mono>
{`Encryption : C = (P + K) mod 26
Decryption : P = (C - K + 26) mod 26
where a=0, b=1 ... z=25, K = shift (key)`}
        </Mono>
        <Label>Example — Shift of 4: "CERTIFICATE"</Label>
        <Mono>
{`C(2)+4=6→G   E(4)+4=8→I   R(17)+4=21→V   T(19)+4=23→X   I(8)+4=12→M
F(5)+4=9→J   I(8)+4=12→M  C(2)+4=6→G    A(0)+4=4→E    T(19)+4=23→X  E(4)+4=8→I

Plaintext  : C  E  R  T  I  F  I  C  A  T  E
Ciphertext : G  I  V  X  M  J  M  G  E  X  I`}
        </Mono>
        <Label>Demerits</Label>
        <Bullet>Only 25 possible keys — brute force attack is trivial.</Bullet>
        <Bullet>Both encryption and decryption algorithms are publicly known.</Bullet>
        <Bullet>The language of plaintext is easily recognizable after brute force.</Bullet>
      </QuestionCard>

      {/* Q22 */}
      <QuestionCard
        id="u3q22"
        badge="Q22"
        badgeVariant="rep"
        marks="4 marks"
        marksVariant="m4"
        title="Write an algorithm for Simple Columnar Transposition technique and explain with example."
      >
        <Label>Definition</Label>
        <BodyText>
          Simple Columnar Transposition is a transposition cipher where plaintext is written row-by-row into a grid of fixed column width, and read column-by-column in an order defined by a numeric key. Letters are not changed — only their positions are rearranged.
        </BodyText>
        <Label>Algorithm</Label>
        <Step n={1}>Decide the number of columns (key length).</Step>
        <Step n={2}>Write the plaintext horizontally across columns, row by row. Pad with X if last row is incomplete.</Step>
        <Step n={3}>Number columns according to the numeric key order.</Step>
        <Step n={4}>Read off columns vertically in the order given by the key to form the ciphertext.</Step>
        <Label>Example — "NETWORK SECURITY", Key: 6 3 2 5 1 4, 6 columns</Label>
        <Mono>
{`Key:     6  3  2  5  1  4
Row 1:   N  E  T  W  O  R
Row 2:   K  S  E  C  U  R
Row 3:   I  T  Y  _  _  _

Read in key order:
Col 1(K=1): O U _   Col 2(K=2): T E Y   Col 3(K=3): E S T
Col 4(K=4): R R _   Col 5(K=5): W C _   Col 6(K=6): N K I

Ciphertext: OU_ + TEY + EST + RR + WC + NKI → OUTEYESTRRWCNKI`}
        </Mono>
        <Note>
          Transposition ciphers are easily recognized because the ciphertext has the same letter frequency distribution as the plaintext — only letter positions change.
        </Note>
      </QuestionCard>

      {/* Q23 */}
      <QuestionCard
        id="u3q23"
        badge="Q23"
        badgeVariant="rep"
        marks="4 marks"
        marksVariant="m4"
        title="Describe digital signature technique using message digest. Explain creation and verification."
      >
        <Label>What is a digital signature?</Label>
        <BodyText>
          A digital signature proves the authenticity, integrity, and non-repudiation of a message. It is formed by hashing the message and encrypting the hash with the sender's private key.
        </BodyText>
        <Hr />
        <Label>Creation (sender's side)</Label>
        <Step n={1}><strong>Hash the message:</strong> Input message M into hash function (e.g., SHA-256) → produces fixed-length digest H(M).</Step>
        <Step n={2}><strong>Encrypt the hash:</strong> Sender encrypts H(M) with their private key: Signature S = E(PRa, H(M)).</Step>
        <Step n={3}><strong>Transmit:</strong> Send both original message M and signature S to receiver.</Step>
        <Label>Verification (receiver's side)</Label>
        <Step n={4}><strong>Hash received message:</strong> Receiver applies same hash to received M → H(M).</Step>
        <Step n={5}><strong>Decrypt signature:</strong> Receiver decrypts S using sender's public key → H'(M) = D(PUa, S).</Step>
        <Step n={6}><strong>Compare:</strong> If H(M) == H'(M) → signature valid. Any mismatch means message was altered or signature forged.</Step>
        <Grid cols={2}>
          <Card title="Authentication">Proves message came from the claimed sender — only they have the private key.</Card>
          <Card title="Integrity">Any modification to the message changes the hash, invalidating the signature.</Card>
          <Card title="Non-repudiation">Sender cannot deny sending — only they could have encrypted the hash with their private key.</Card>
          <Card title="Types">Direct (communicating parties only, public key based) and Arbitrated (trusted third-party arbiter verifies and forwards).</Card>
        </Grid>
      </QuestionCard>

      {/* Q24 */}
      <QuestionCard
        id="u3q24"
        badge="Q24"
        badgeVariant="rep"
        marks="6 marks"
        marksVariant="m6"
        title="Describe DES algorithm with suitable diagram."
      >
        <Label>Overview</Label>
        <BodyText>
          DES (Data Encryption Standard) is a symmetric key block cipher (NIST, 1977). Encrypts 64-bit blocks using a 56-bit key. Uses both substitution (S-boxes) and transposition (P-boxes) — called a product cipher. Same algorithm and key used for encryption and decryption.
        </BodyText>
        <Grid cols={3}>
          <Card title="Block size">64 bits input and output</Card>
          <Card title="Key size">64-bit input; 56 effective bits</Card>
          <Card title="Rounds">16 rounds, each with a 48-bit subkey</Card>
        </Grid>
        <Label>DES encryption steps</Label>
        <Step n={1}><strong>Initial Permutation (IP):</strong> 64-bit plaintext bits are rearranged per a fixed IP table. Bit 58 becomes bit 1, etc. Done for hardware optimization.</Step>
        <Step n={2}><strong>Key generation:</strong> 64-bit key → 56-bits (every 8th parity bit discarded) → split into two 28-bit halves C0, D0 → circular left shift each round → PC-2 permutation → 48-bit subkey Ki per round.</Step>
        <Step n={3}><strong>16 Feistel rounds:</strong> Permuted 64 bits split into L0 (32 bits) and R0 (32 bits). Each round: Li = Ri-1 and Ri = Li-1 XOR F(Ri-1, Ki).</Step>
        <Step n={4}><strong>F-function:</strong> (a) Expand Ri-1 from 32→48 bits. (b) XOR with 48-bit subkey Ki. (c) Split into 8 groups of 6 bits → pass through 8 S-boxes → each produces 4 output bits = 32 bits total. (d) Permute 32 bits through P-box.</Step>
        <Step n={5}><strong>32-bit swap:</strong> After round 16, swap halves → pre-output R16L16.</Step>
        <Step n={6}><strong>Inverse IP (IP⁻¹):</strong> Apply inverse permutation to pre-output → 64-bit ciphertext.</Step>
        <Label>Advantages and disadvantages</Label>
        <Grid cols={2}>
          <Card title="Advantages">56-bit key: 70 quadrillion possible values. Well-tested. Same hardware for encrypt and decrypt (Feistel property).</Card>
          <Card title="Disadvantages">56-bit key now too short — brute force possible. Susceptible to differential and linear cryptanalysis. Has weak keys (e.g., all-zero key). Superseded by AES.</Card>
        </Grid>
        <Note>
          Triple DES (3DES) fix: C = EK3(DK2(EK1(P))) — three DES passes with different keys. Provides 112-168 bit effective strength. Used in PGP and S/MIME.
        </Note>
      </QuestionCard>

      {/* Q25 */}
      <QuestionCard
        id="u3q25"
        badge="Q25"
        badgeVariant="rep"
        marks="4 marks"
        marksVariant="m4"
        title="Describe PGP (Pretty Good Privacy) with suitable diagram."
      >
        <Label>What is PGP?</Label>
        <BodyText>
          PGP is a widely used email security protocol providing confidentiality, authentication, compression, and email compatibility using a hybrid combination of symmetric and asymmetric cryptography. Developed by Phil Zimmermann in 1991.
        </BodyText>
        <Label>PGP services</Label>
        <Grid cols={2}>
          <Card title="Authentication">Sender hashes message (SHA/MD5), encrypts hash with private key → digital signature. Receiver verifies with sender's public key.</Card>
          <Card title="Confidentiality">Message encrypted with one-time symmetric session key (CAST-128/IDEA/3DES). Session key encrypted with receiver's public key.</Card>
          <Card title="Compression">PGP compresses message (ZIP) after signing but before encrypting — reduces size and strengthens security.</Card>
          <Card title="Email compatibility">Binary output converted to radix-64 (Base64) ASCII so it can be sent via standard email systems.</Card>
        </Grid>
        <Label>PGP encryption process (sender → receiver)</Label>
        <Step n={1}>Sign message with sender's private key (digital signature).</Step>
        <Step n={2}>Compress message + signature using ZIP.</Step>
        <Step n={3}>Encrypt compressed data with one-time random session key (symmetric).</Step>
        <Step n={4}>Encrypt session key with receiver's public key (RSA/D-H).</Step>
        <Step n={5}>Convert both to Base64 and send via email.</Step>
        <Step n={6}>Receiver decrypts session key (private key) → decrypts message → decompresses → verifies signature.</Step>
        <Note>
          Why hybrid? Symmetric encryption (session key) is fast for bulk data. Asymmetric solves the key distribution problem for the session key. PGP gets the best of both.
        </Note>
      </QuestionCard>

      <SectionLabel>Part B — New K-Scheme questions (never previously asked)</SectionLabel>

      {/* NQ10 */}
      <QuestionCard
        id="u3nq10"
        badge="NQ10"
        badgeVariant="new"
        marks="4 marks"
        marksVariant="m4"
        title="Explain Playfair Cipher with example. Encrypt 'HELLO' using key 'MONARCHY'."
      >
        <Label>Definition</Label>
        <BodyText>
          Playfair Cipher is a digraph substitution cipher operating on pairs of letters using a 5×5 keyword matrix (I and J share one cell). Much harder to break than Caesar cipher because it encrypts letter pairs, defeating simple frequency analysis.
        </BodyText>
        <Label>5×5 Key matrix (Key: MONARCHY)</Label>
        <Mono>
{`M  O  N  A  R
C  H  Y  B  D
E  F  G  I  K
L  P  Q  S  T
U  V  W  X  Z

(Fill keyword letters first without repeats, then remaining alphabet. I and J share cell.)`}
        </Mono>
        <Label>Encryption rules</Label>
        <Step n={1}>Split plaintext into pairs. If both letters in a pair are the same, insert X between them. If odd total letters, add X at the end.</Step>
        <Step n={2}><strong>Same row:</strong> Replace each letter with the letter immediately to its right (wrapping around).</Step>
        <Step n={3}><strong>Same column:</strong> Replace each letter with the letter immediately below it (wrapping around).</Step>
        <Step n={4}><strong>Rectangle:</strong> Replace each letter with the letter in the same row but the column of the other letter of the pair.</Step>
        <Label>Example: Encrypt 'HELLO'</Label>
        <Mono>
{`HELLO → pairs: HE LX LO  (LL becomes LX — insert X between repeated letters)

Pair HE: H(1,1), E(2,0) → Rectangle: H→(1,0)=C, E→(2,1)=F → CF
Pair LX: L(3,0), X(3,3) → Same row: L→P, X→Z → PZ
Pair LO: L(3,0), O(0,1) → Rectangle: L→(3,1)=P, O→(0,0)=M → PM

Ciphertext: CF PZ PM`}
        </Mono>
      </QuestionCard>

      {/* NQ11 */}
      <QuestionCard
        id="u3nq11"
        badge="NQ11"
        badgeVariant="new"
        marks="4 marks"
        marksVariant="m4"
        title="Explain Vigenere Cipher with algorithm and example. Encrypt 'ATTACKATDAWN' using key 'LEMON'."
      >
        <Label>Definition</Label>
        <BodyText>
          Vigenere Cipher is a polyalphabetic substitution cipher that uses a keyword to determine the shift for each plaintext letter. Because different plaintext letters get different shifts based on the cycling keyword, frequency analysis is much harder than for Caesar cipher.
        </BodyText>
        <Label>Formula</Label>
        <Mono>
{`Encryption: Ci = (Pi + Ki) mod 26
Decryption: Pi = (Ci - Ki + 26) mod 26
(A=0, B=1 ... Z=25)`}
        </Mono>
        <Label>Example: Plaintext = ATTACKATDAWN, Key = LEMON</Label>
        <Mono>
{`Plaintext : A  T  T  A  C  K  A  T  D  A  W  N
Key (rept): L  E  M  O  N  L  E  M  O  N  L  E
P values  : 0  19 19  0  2 10  0 19  3  0 22 13
K values  : 11  4 12 14 13 11  4 12 14 13 11  4

C = (P+K) mod 26:
0+11=11→L  19+4=23→X  19+12=31→5→F  0+14=14→O  2+13=15→P  10+11=21→V
0+4=4→E   19+12=31→5→F  3+14=17→R  0+13=13→N  22+11=33→7→H  13+4=17→R

Ciphertext: L X F O P V E F R N H R`}
        </Mono>
      </QuestionCard>

      {/* NQ12 */}
      <QuestionCard
        id="u3nq12"
        badge="NQ12"
        badgeVariant="new"
        marks="4 marks"
        marksVariant="m4"
        title="Explain Vernam Cipher (One-Time Pad). Advantages, limitations, and example with 'HELLO' key 'XMCKL'."
      >
        <Label>Definition</Label>
        <BodyText>
          Vernam Cipher (One-Time Pad) is a theoretically unbreakable encryption scheme where plaintext is combined with a completely random key that is at least as long as the plaintext, used only once, and kept perfectly secret.
        </BodyText>
        <Label>Example: Plaintext = HELLO, Key = XMCKL</Label>
        <Mono>
{`P: H=7  E=4   L=11  L=11  O=14
K: X=23 M=12  C=2   K=10  L=11
C = (P+K) mod 26:
7+23=30→4→E   4+12=16→Q   11+2=13→N   11+10=21→V   14+11=25→Z
Ciphertext: E Q N V Z`}
        </Mono>
        <Grid cols={2}>
          <Card title="Advantages">Theoretically unbreakable when used correctly. No statistical relationship between plaintext and ciphertext. Both brute force and frequency analysis are useless.</Card>
          <Card title="Limitation 1: Key distribution">Key must be as long as the message and shared securely — as hard as sending the message itself securely.</Card>
          <Card title="Limitation 2: Key generation">Generating truly random keys of arbitrary length in large quantities is practically very difficult.</Card>
          <Card title="Limitation 3: Single use">If the same key is reused, the cipher can be broken by XOR-ing the two ciphertexts. One-time means one time only.</Card>
        </Grid>
      </QuestionCard>

      {/* NQ13 */}
      <QuestionCard
        id="u3nq13"
        badge="NQ13"
        badgeVariant="new"
        marks="4 marks"
        marksVariant="m4"
        title="Explain Railfence Cipher. Encrypt 'MEET ME AFTER TOMORROW' using 3 rails."
      >
        <Label>Definition</Label>
        <BodyText>
          Rail Fence Cipher is a transposition cipher where plaintext is written in a zigzag pattern across N rows (rails), then read row by row to form the ciphertext. Letters are not changed — only rearranged.
        </BodyText>
        <Label>Algorithm</Label>
        <Step n={1}>Write plaintext diagonally downward across N rails (key = number of rails).</Step>
        <Step n={2}>When the bottom rail is reached, write diagonally upward back to the top rail.</Step>
        <Step n={3}>Read each rail horizontally left to right, top rail first, then concatenate all rails.</Step>
        <Label>Example: "MEETMEAFTERTOMORROW" (no spaces), 3 rails</Label>
        <Mono>
{`Rail 0:  M . . T . . A . T . R  .  O  .  O  .  R  .  W
Rail 1:  . E . . M . . F . E .  T  .  M  .  R  .  O  .
Rail 2:  . . E . . E . . . . .  .  .  .  .  .  .  .  .

Rail 0 letters: M T A T R O O R W
Rail 1 letters: E M F E T M R O
Rail 2 letters: E E

Ciphertext: MTATROORW + EMFETMRO + EE = MTATROORWEMFETMROEE`}
        </Mono>
        <Note>
          Weakness: Very few possible keys (just the number of rails, typically 2–5). Easily broken by brute force. Ciphertext has the same letter frequency as plaintext.
        </Note>
      </QuestionCard>

      {/* NQ14 */}
      <QuestionCard
        id="u3nq14"
        badge="NQ14"
        badgeVariant="new"
        marks="6 marks"
        marksVariant="m6"
        title="Describe AES (Advanced Encryption Standard) algorithm. Compare DES and AES."
      >
        <Label>Overview of AES</Label>
        <BodyText>
          AES is a symmetric block cipher adopted by NIST in 2001 to replace DES. Based on the Rijndael algorithm. It is the most widely used symmetric encryption standard — used in Wi-Fi (WPA2), HTTPS, file encryption, and VPNs.
        </BodyText>
        <Grid cols={3}>
          <Card title="Block size">Fixed at 128 bits for all key sizes.</Card>
          <Card title="Key sizes">128-bit (10 rounds), 192-bit (12 rounds), 256-bit (14 rounds).</Card>
          <Card title="Structure">Substitution-Permutation Network (SPN) — not Feistel like DES.</Card>
        </Grid>
        <Label>AES — four operations per round</Label>
        <Step n={1}><strong>SubBytes:</strong> Each byte in the 4×4 state matrix is replaced using a fixed S-box (non-linear substitution). Provides confusion.</Step>
        <Step n={2}><strong>ShiftRows:</strong> Each row cyclically shifted left: row 0=no shift, row 1=1 byte, row 2=2 bytes, row 3=3 bytes. Provides diffusion.</Step>
        <Step n={3}><strong>MixColumns:</strong> Each column multiplied by a fixed polynomial in GF(2⁸). Further mixes data within each column.</Step>
        <Step n={4}><strong>AddRoundKey:</strong> State XORed with the round key derived from key expansion. This is where the key enters.</Step>
        <Table
          headers={["Feature", "DES", "AES"]}
          rows={[
            ["Year", "1977", "2001"],
            ["Block size", "64 bits", "128 bits"],
            ["Key sizes", "56 bits", "128, 192, or 256 bits"],
            ["Rounds", "16", "10 / 12 / 14"],
            ["Structure", "Feistel network", "SPN (Substitution-Permutation Network)"],
            ["Security", "Broken by brute force since 1999", "No known practical attacks"],
            ["Speed", "Slower on modern hardware", "Faster — designed for software and hardware efficiency"],
            ["Status today", "Obsolete", "Standard — TLS, Wi-Fi, file encryption, VPN"]
          ]}
        />
      </QuestionCard>

      {/* NQ15 */}
      <QuestionCard
        id="u3nq15"
        badge="NQ15"
        badgeVariant="new"
        marks="6 marks"
        marksVariant="m6"
        title="Explain RSA algorithm with example. Encrypt M=7 using public key (e=3, n=33)."
      >
        <Label>What is RSA?</Label>
        <BodyText>
          RSA is the most widely used asymmetric encryption algorithm. It relies on the mathematical difficulty of factoring large numbers — multiplying two large primes is easy, but factoring the product back into primes is computationally infeasible for large numbers.
        </BodyText>
        <Label>RSA key generation</Label>
        <Mono>
{`Step 1: Choose two primes: p=3, q=11
Step 2: n = p × q = 3 × 11 = 33
Step 3: φ(n) = (p-1)(q-1) = 2 × 10 = 20
Step 4: Choose e: gcd(e, φ(n))=1. Given e=3. gcd(3,20)=1 ✓
         Public key = (e=3, n=33)
Step 5: Find d: (d × e) mod φ(n) = 1
         d × 3 mod 20 = 1 → d=7 (since 7×3=21, 21 mod 20=1)
         Private key = (d=7, n=33)`}
        </Mono>
        <Label>Encryption and decryption</Label>
        <Mono>
{`Encryption (public key e=3, n=33):
  C = M^e mod n = 7^3 mod 33 = 343 mod 33 = 13
  Ciphertext C = 13

Decryption (private key d=7, n=33):
  M = C^d mod n = 13^7 mod 33
  13^2 = 169 mod 33 = 4
  13^4 = 4^2 = 16
  13^7 = 16 × 4 × 13 mod 33 = 832 mod 33 = 7
  Plaintext M = 7 ✓ (matches original!)`}
        </Mono>
      </QuestionCard>

      {/* NQ16 */}
      <QuestionCard
        id="u3nq16"
        badge="NQ16"
        badgeVariant="new"
        marks="6 marks"
        marksVariant="m6"
        title="Explain Diffie-Hellman Key Exchange with example. What is MITM attack in the context of DH?"
      >
        <Label>What is Diffie-Hellman?</Label>
        <BodyText>
          Diffie-Hellman (1976) is a key exchange protocol that allows two parties to establish a shared secret key over an insecure channel without ever transmitting the key itself. Based on the discrete logarithm problem.
        </BodyText>
        <Label>Algorithm</Label>
        <Step n={1}>Both agree publicly on a prime q and generator g (known to everyone).</Step>
        <Step n={2}>Alice picks private key XA, computes YA = g^XA mod q, sends YA to Bob.</Step>
        <Step n={3}>Bob picks private key XB, computes YB = g^XB mod q, sends YB to Alice.</Step>
        <Step n={4}>Alice computes K = YB^XA mod q. Bob computes K = YA^XB mod q. Both get the same shared secret K = g^(XA·XB) mod q.</Step>
        <Label>Numerical example: q=23, g=5</Label>
        <Mono>
{`Alice: XA=6 → YA = 5^6 mod 23 = 8     (sends 8 to Bob)
Bob:   XB=15→ YB = 5^15 mod 23 = 19    (sends 19 to Alice)

Alice: K = 19^6 mod 23 = 2
Bob:   K = 8^15 mod 23 = 2 ✓

Eavesdropper sees: q=23, g=5, YA=8, YB=19 — cannot compute K
without solving the discrete logarithm problem.`}
        </Mono>
        <Label>MITM attack on Diffie-Hellman</Label>
        <BodyText>
          DH is vulnerable to MITM because it does not authenticate who you are exchanging keys with. Mallory intercepts Alice's YA, substitutes their own YM to Bob. Mallory also intercepts Bob's YB, substitutes their own YM' to Alice. Alice shares secret K1 with Mallory. Bob shares secret K2 with Mallory. Mallory reads and re-encrypts all messages between them.
        </BodyText>
        <Note>
          Solution: DH must be combined with authentication (digital certificates) to prevent MITM attacks. This is exactly how TLS/HTTPS works.
        </Note>
      </QuestionCard>

      {/* NQ17 */}
      <QuestionCard
        id="u3nq17"
        badge="NQ17"
        badgeVariant="new"
        marks="4 marks"
        marksVariant="m4"
        title="Explain Hash Functions. State features of a good hash function. Compare MD5 and SHA."
      >
        <Label>What is a hash function?</Label>
        <BodyText>
          A hash function takes an input of any length and produces a fixed-length output (hash/digest/fingerprint). Hash functions are one-way — it is computationally infeasible to reverse the process. Used in digital signatures, password storage, and data integrity verification.
        </BodyText>
        <Label>Features of a good hash function</Label>
        <Grid cols={2}>
          <Card title="One-way (pre-image resistance)">Given hash H, computationally infeasible to find M such that hash(M) = H.</Card>
          <Card title="Avalanche effect">A single bit change in input produces a drastically different hash output.</Card>
          <Card title="Collision resistance">Computationally infeasible to find two different messages M1 and M2 such that hash(M1) = hash(M2).</Card>
          <Card title="Fixed output + deterministic">Same message always produces same hash. Output length is always the same regardless of input size.</Card>
        </Grid>
        <Table
          headers={["Feature", "MD5", "SHA-1", "SHA-256"]}
          rows={[
            ["Output size", "128 bits", "160 bits", "256 bits"],
            ["Designed by", "Ron Rivest (1992)", "NSA (1995)", "NSA (2001)"],
            ["Security", "Broken — collision attacks found 2004. Not for security use.", "Weak — collisions demonstrated. Deprecated.", "Currently secure — no practical attacks."],
            ["Current use", "Checksums only (not security)", "Phased out", "TLS, digital signatures, certificates"]
          ]}
        />
      </QuestionCard>

    </div>
  );
}
