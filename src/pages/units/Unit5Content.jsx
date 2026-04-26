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

export default function Unit5Content() {
  return (
    <div>
      <SectionLabel>Part A — Repeated questions (high priority)</SectionLabel>

      {/* Q35 */}
      <QuestionCard
        id="u5q35"
        badge="Q35"
        badgeVariant="rep"
        marks="6 marks"
        marksVariant="m6"
        title="Explain step-by-step procedure of Kerberos with suitable diagram."
      >
        <Label>What is Kerberos?</Label>
        <BodyText>
          Kerberos is a network authentication protocol developed at MIT (Project Athena) that allows users, clients, and servers to authenticate themselves to each other over an insecure network using secret-key cryptography. It uses a trusted third party called the Key Distribution Center (KDC) to arbitrate between clients and servers. Passwords are encrypted and clients authenticate only once per session.
        </BodyText>
        <Label>Key components (terminology)</Label>
        <Grid cols={3}>
          <Card title="AS — Authentication Server">
            Verifies the user's identity (simple database lookup of user ID) and issues a Ticket-Granting Ticket (TGT). First point of contact for the client.
          </Card>
          <Card title="TGS — Ticket Granting Server">
            Receives the TGT from the client and issues a Service Ticket for a specific requested service. Usually runs on the same host as the KDC.
          </Card>
          <Card title="KDC — Key Distribution Center">
            The central trusted authority that houses both the AS and TGS. Issues tickets and manages all encryption keys.
          </Card>
          <Card title="TGT — Ticket Granting Ticket">
            A special ticket issued by the AS. Allows the client to obtain service tickets without re-authenticating to the KDC for 8 hours.
          </Card>
          <Card title="Service Ticket">
            A ticket issued by the TGS for a specific service. The client presents this to the service server to gain access.
          </Card>
          <Card title="Timestamp (8 hrs)">
            All tickets have an 8-hour expiry. After expiry the encryption key becomes useless, forcing re-authentication — protecting against replay attacks.
          </Card>
        </Grid>
        <Label>Step-by-step working of Kerberos (6 steps)</Label>
        <Step number="1">
          <strong>Client → AS (User ID):</strong> The client sends its User ID to the Authentication Server (AS). This is a simple plaintext request — no password is sent over the network.
        </Step>
        <Step number="2">
          <strong>AS → Client (TGT):</strong> The AS looks up the user ID in the database and verifies it. It creates a timestamp (8-hour expiry) and generates an encryption key. The AS sends back a Ticket-Granting Ticket (TGT) encrypted with the user's password-derived key. Only the legitimate user can decrypt it.
        </Step>
        <Step number="3">
          <strong>Client → TGS (TGT + service request):</strong> The user decrypts the TGT using their password. The client submits the TGT to the Ticket Granting Server (TGS) along with the name of the service they want to access.
        </Step>
        <Step number="4">
          <strong>TGS → Client (Service Ticket + encrypted key):</strong> The TGS validates the TGT and creates a new encrypted session key with a fresh timestamp. It issues a Service Ticket and sends back an encrypted key to the client.
        </Step>
        <Step number="5">
          <strong>Client → Service Server (Service Ticket + encrypted key):</strong> The client decrypts the received key to prove possession, then forwards the Service Ticket and their own encrypted key to the target service (e.g., file server, mail server).
        </Step>
        <Step number="6">
          <strong>Service Server → Client (Success):</strong> The service decrypts the key using its own secret key. If the timestamp is still valid (within 8 hours), the service contacts the KDC to receive a session key. The session key is returned to the client — mutual authentication is complete and secure communication begins.
        </Step>
        <Flow
          steps={[
            { label: "Client" },
            { label: "User ID" },
            { label: "AS" },
            { label: "TGT" },
            { label: "Client" },
            { label: "TGT + Request" },
            { label: "TGS" },
            { label: "Service Ticket" },
            { label: "Client" },
            { label: "Ticket + Key" },
            { label: "Service" },
          ]}
        />
        <Label>Kerberos requirements</Label>
        <Grid cols={2}>
          <Card title="Security">
            Strong enough to stop eavesdroppers — it is not a weak link in the authentication chain.
          </Card>
          <Card title="Reliability">
            Uses distributed server architecture — one server can back up another (fail-safe, graceful degradation).
          </Card>
          <Card title="Transparency">
            Users are not aware that authentication is taking place beyond providing their password once.
          </Card>
          <Card title="Scalability">
            Accepts and supports new clients and servers without redesign.
          </Card>
        </Grid>
      </QuestionCard>

      {/* Q36 */}
      <QuestionCard
        id="u5q36"
        badge="Q36"
        badgeVariant="rep"
        marks="6 marks"
        marksVariant="m6"
        title="Explain IP Sec (IPSec) security with help of diagram. Describe AH and ESP protocols."
      >
        <Label>What is IPSec?</Label>
        <BodyText>
          IP Security (IPSec) is a suite of protocols that provides security at the network layer of the IP protocol. It provides confidentiality, authentication, message integrity, and replay detection for IP packets. It can be added to both IPv4 and IPv6 via additional headers. The device implementing IPSec is called a security gateway (firewall or router).
        </BodyText>
        <Label>Applications of IPSec</Label>
        <Grid cols={2}>
          <Card title="VPN over Internet">
            Creates an encrypted virtual private network tunnel over the public Internet between two sites, reducing the cost of private leased lines.
          </Card>
          <Card title="Secure remote access">
            Remote employees can securely connect to the company's internal network over the Internet.
          </Card>
          <Card title="Extranet/Intranet">
            Secure communication with partner organizations and across different internal departments.
          </Card>
          <Card title="E-commerce security">
            Enhances security of electronic transactions at the IP layer, protecting all applications above it.
          </Card>
        </Grid>
        <Hr />
        <Label>IPSec Protocol 1 — AH (Authentication Header)</Label>
        <BodyText>
          AH provides data integrity, data origin authentication, and replay protection for IP packets. It creates a MAC (Message Authentication Code) over the entire packet using a shared secret key and attaches it as a header between the original IP header and the transport header.
        </BodyText>
        <Grid cols={2}>
          <Card title="What AH provides">
            Connectionless integrity (packet not altered). Data origin authentication (packet came from claimed sender). Anti-replay protection (sequence number field prevents replaying old packets).
          </Card>
          <Card title="What AH does NOT provide">
            Confidentiality — AH does not encrypt packet contents. The payload is readable by anyone who intercepts it. For encryption, ESP must be used.
          </Card>
        </Grid>
        <Label>AH header fields</Label>
        <Grid cols={3}>
          <Card title="Next Header">
            8-bit field identifying the type of header that immediately follows the AH.
          </Card>
          <Card title="SPI (Security Parameters Index)">
            32-bit value uniquely identifying the Security Association for this packet.
          </Card>
          <Card title="Sequence Number">
            32-bit counter incremented with each packet — used to detect and reject replayed packets.
          </Card>
          <Card title="Authentication Data">
            Variable-length field containing the Integrity Check Value (ICV) — the MAC computed over the packet.
          </Card>
          <Card title="AH Transport mode">
            AH header inserted between original IP header and TCP header. Authenticates IP payload and selected IP header fields.
          </Card>
          <Card title="AH Tunnel mode">
            Entire original packet authenticated. New outer IP header added. AH inserted between new IP header and original IP header.
          </Card>
        </Grid>
        <Hr />
        <Label>IPSec Protocol 2 — ESP (Encapsulating Security Payload)</Label>
        <BodyText>
          ESP provides confidentiality (encryption), data integrity, data origin authentication, and replay protection. It is more comprehensive than AH and is more commonly deployed because it provides both encryption and authentication in a single protocol.
        </BodyText>
        <Grid cols={2}>
          <Card title="What ESP provides">
            Confidentiality (packet payload is encrypted using 3DES, AES, IDEA, CAST, or Blowfish). Data integrity and origin authentication (optional). Anti-replay protection via sequence numbers. Limited traffic flow confidentiality.
          </Card>
          <Card title="ESP structure">
            SPI (32-bit) + Sequence Number + Payload Data (encrypted) + Padding + Padding Length + Next Header + Authentication Data. The payload, padding, padding length, and next header are all encrypted.
          </Card>
        </Grid>
        <Table
          headers={["Service", "AH", "ESP (encrypt only)", "ESP (encrypt + auth)"]}
          rows={[
            ["Access control", "✓", "✓", "–"],
            ["Integrity", "✓", "–", "✓"],
            ["Authentication", "✓", "–", "✓"],
            ["Confidentiality (encryption)", "✗", "✓", "✓"],
            ["Replay protection", "✓", "✓", "✓"],
            ["Traffic flow confidentiality", "–", "✓", "✓"],
          ]}
        />
        <Hr />
        <Label>IPSec modes</Label>
        <Grid cols={2}>
          <Card title="Transport mode">
            Protects the payload of an IP packet (TCP/UDP segment). Original IP header is retained. Used for end-to-end communication between two hosts.
          </Card>
          <Card title="Tunnel mode">
            Protects the entire original IP packet — it is encapsulated in a new IP packet with a new header. Used for VPNs between gateways (e.g., two company sites). Hides the original source and destination addresses.
          </Card>
        </Grid>
      </QuestionCard>

      {/* Q37 */}
      <QuestionCard
        id="u5q37"
        badge="Q37"
        badgeVariant="rep"
        marks="2 marks"
        marksVariant="m2"
        title="Classify the following cyber crimes: (i) Cyber Terrorism (ii) Cyber Stalking (iii) Copyright Infringement (iv) Email Harassment."
      >
        <BodyText>
          The Department of Justice classifies cyber crimes into three categories: crimes against the <strong>government</strong>, crimes against <strong>property</strong>, and crimes against <strong>individuals</strong>.
        </BodyText>
        <Table
          headers={["Cyber Crime", "Category", "Brief Explanation"]}
          rows={[
            [
              "Cyber Terrorism against a government organization",
              "Crime against Government",
              "Using computer networks to attack or disrupt government systems, infrastructure, or national security. Motivated by political, religious, or ideological goals. Classified as the most serious category — equivalent to terrorism.",
            ],
            [
              "Cyber Stalking",
              "Crime against Individuals",
              "Repeated online harassment of a specific victim through emails, messages, or social media. The victim is subjected to a barrage of online messages causing fear or distress. Targets an individual person.",
            ],
            [
              "Copyright Infringement",
              "Crime against Property",
              "Illegally downloading, copying, or distributing copyrighted material (music, movies, software, books) without permission. Violates Intellectual Property Rights (IPR). A form of online theft of intellectual property.",
            ],
            [
              "Email Harassment",
              "Crime against Individuals",
              "Sending threatening, abusive, or obscene emails repeatedly to a specific person with intent to cause distress, fear, or harm. Directed at and harms an individual victim.",
            ],
          ]}
        />
      </QuestionCard>

      {/* Q38 */}
      <QuestionCard
        id="u5q38"
        badge="Q38"
        badgeVariant="rep"
        marks="6 marks"
        marksVariant="m6"
        title="Describe ITIL framework with different stages / Describe COBIT framework with neat diagram."
      >
        <Label>ITIL — IT Infrastructure Library</Label>
        <BodyText>
          ITIL (Information Technology Infrastructure Library) is a globally recognized framework designed to standardize the selection, planning, delivery, and maintenance of IT services within a business. It helps organizations offer services in a quality-driven and cost-effective way. ITIL 4 (latest version) was published in February 2019.
        </BodyText>
        <Label>Goals of ITIL</Label>
        <Bullet>Improve efficiency and achieve predictable, consistent service delivery.</Bullet>
        <Bullet>Enable IT departments to act as a business service partner, not just back-end support.</Bullet>
        <Bullet>Align IT department actions and expenses to business needs and adapt as the business grows.</Bullet>
        <Label>ITIL Service Lifecycle — 5 stages</Label>
        <Grid cols={2}>
          <Card title="1. Service Strategy">
            Defines why a service should be offered and how it creates value for the business. Activities: Service Portfolio Management, Financial Management, Demand Management. Goal: align IT services with business objectives.
          </Card>
          <Card title="2. Service Design">
            Designs new or changed services for deployment. Covers: Availability Management, Capacity Management, IT Service Continuity, Information Security Management, Service Level Management.
          </Card>
          <Card title="3. Service Transition">
            Manages the change process — testing, building, and deploying new or changed services into the live environment without disrupting existing services. Includes Change Management, Release and Deployment Management.
          </Card>
          <Card title="4. Service Operation">
            Day-to-day management and delivery of IT services. Includes Incident Management (restore normal service), Problem Management (find root cause), Event Management, Request Fulfillment, Access Management.
          </Card>
          <Card title="5. Continual Service Improvement (CSI)">
            Continuously evaluates and improves the quality and efficiency of IT services using the Plan-Do-Check-Act (PDCA) model. Identifies improvement opportunities from all lifecycle stages.
          </Card>
        </Grid>
        <Flow
          steps={[
            { label: "Service Strategy", bg: "#E1F5EE" },
            { label: "Service Design", bg: "#E6F1FB" },
            { label: "Service Transition", bg: "#EEEDFE" },
            { label: "Service Operation", bg: "#FAEEDA" },
            { label: "CSI", bg: "#FAECE7" },
          ]}
        />
        <Hr />
        <Label>COBIT — Control Objectives for Information and Related Technologies</Label>
        <BodyText>
          COBIT is an IT management and governance framework developed by ISACA (Information Systems Audit and Control Association) in 1996. It helps businesses develop, organize, and implement strategies around information management and governance. It was originally designed for IT auditors and has evolved into a comprehensive governance framework.
        </BodyText>
        <Label>COBIT domains (5 key areas in COBIT 5)</Label>
        <Grid cols={2}>
          <Card title="Evaluate, Direct and Monitor (EDM)">
            Governance domain. Sets direction and monitors compliance with governance objectives. Senior leadership ensures IT creates value and manages risk.
          </Card>
          <Card title="Align, Plan and Organize (APO)">
            IT strategy, enterprise architecture, risk management, and portfolio management. Ensures IT aligns with the organization's overall business strategy.
          </Card>
          <Card title="Build, Acquire and Implement (BAI)">
            Managing programs, projects, IT changes, and acquiring solutions to implement and integrate into business processes.
          </Card>
          <Card title="Deliver, Service and Support (DSS)">
            Operational management — managing IT operations, security services, incidents, problems, and continuity. Ensures services are delivered and supported effectively.
          </Card>
          <Card title="Monitor, Evaluate and Assess (MEA)">
            Monitors performance, evaluates compliance with internal and external requirements, and assesses whether IT governance is working.
          </Card>
        </Grid>
        <Table
          headers={["Feature", "ITIL", "COBIT"]}
          rows={[
            ["Full name", "IT Infrastructure Library", "Control Objectives for Information and Related Technologies"],
            ["Developed by", "UK Government (CCTA), now Axelos", "ISACA (Information Systems Audit and Control Association)"],
            ["Focus", "IT Service Management — how to deliver IT services efficiently", "IT Governance and Management — how to govern and control IT"],
            ["Primary users", "IT service delivery teams, IT managers", "IT auditors, risk managers, senior IT leadership"],
            ["Goal", "Best-practice delivery of IT services", "Ensure IT creates value, manages risk, and meets compliance requirements"],
          ]}
        />
      </QuestionCard>

      {/* Q39 */}
      <QuestionCard
        id="u5q39"
        badge="Q39"
        badgeVariant="rep"
        marks="4 marks"
        marksVariant="m4"
        title="Describe working principle of SMTP (Simple Mail Transfer Protocol)."
      >
        <Label>What is SMTP?</Label>
        <BodyText>
          SMTP (Simple Mail Transfer Protocol) is the standard network protocol used for sending email messages between servers on the Internet. It operates on a request-response model and is responsible for mail transfer and delivery — it defines how email is transmitted from the sender's mail server to the recipient's mail server.
        </BodyText>
        <Label>SMTP characteristics</Label>
        <Bullet>SMTP is a push protocol — the sender's server initiates the connection and pushes the message to the receiving server.</Bullet>
        <Bullet>SMTP operates on port 25 (default) or port 587 (for authenticated email submission). SMTPS (secure) uses port 465.</Bullet>
        <Bullet>SMTP attempts to provide reliable service but does not guarantee delivery recovery from failure — it is a best-effort delivery protocol.</Bullet>
        <Bullet>SMTP only transfers text (ASCII) — it cannot natively transfer binary files, images, or attachments. MIME extensions solve this limitation.</Bullet>
        <Label>How SMTP works (step by step)</Label>
        <Step number="1">
          <strong>User composes email:</strong> The user writes the email in a Mail User Agent (MUA) like Outlook, Gmail, etc. and clicks Send.
        </Step>
        <Step number="2">
          <strong>MUA → Sender SMTP server:</strong> The MUA submits the email to the sender's SMTP server (Mail Submission Agent) on port 587 using SMTP commands.
        </Step>
        <Step number="3">
          <strong>DNS lookup:</strong> The sender's SMTP server performs a DNS MX (Mail Exchange) record lookup for the recipient's domain to find the recipient's mail server address.
        </Step>
        <Step number="4">
          <strong>TCP connection:</strong> The sender's server opens a TCP connection on port 25 to the recipient's SMTP server and performs an SMTP handshake (EHLO/HELO command).
        </Step>
        <Step number="5">
          <strong>SMTP dialogue:</strong> Key SMTP commands exchanged: MAIL FROM (specifies sender), RCPT TO (specifies recipient), DATA (followed by the full email message headers and body), QUIT (end session).
        </Step>
        <Step number="6">
          <strong>Message stored in mailbox:</strong> The recipient's SMTP server accepts the message and stores it in the recipient's mailbox. The recipient retrieves it using POP3 or IMAP protocols.
        </Step>
        <Label>SMTP limitations (why MIME is needed)</Label>
        <Grid cols={2}>
          <Card title="ASCII-only">
            SMTP can only transmit 7-bit ASCII text. Cannot natively transmit binary files, images, audio, video, or non-English characters.
          </Card>
          <Card title="Size limits">
            SMTP servers may reject messages over a certain size. Large attachments may be blocked by server policies.
          </Card>
          <Card title="No built-in security">
            Original SMTP sends emails in plain text — vulnerable to eavesdropping. SMTPS and STARTTLS add encryption. PGP, S/MIME add end-to-end encryption.
          </Card>
          <Card title="No authentication (original)">
            Original SMTP had no sender authentication, enabling email spoofing. Modern extensions (SPF, DKIM, DMARC) address this.
          </Card>
        </Grid>
      </QuestionCard>

      {/* Q40 */}
      <QuestionCard
        id="u5q40"
        badge="Q40"
        badgeVariant="rep"
        marks="6 marks"
        marksVariant="m6"
        title="Explain DOS (Denial of Service) attack with neat diagram."
      >
        <Label>What is a Denial of Service (DoS) attack?</Label>
        <BodyText>
          A Denial of Service (DoS) attack is a type of cyber attack that makes a computer system, network, or online service unavailable to its intended users by overwhelming it with a flood of illegitimate requests or traffic — exhausting its resources so it cannot respond to legitimate users. DoS attacks target Availability — one of the three core CIA security principles.
        </BodyText>
        <Label>How DoS works</Label>
        <Step number="1">
          <strong>SYN Flood (most common form):</strong> The attacker sends a massive number of TCP SYN (connection initiation) packets to the target server with spoofed source IP addresses. The server responds with SYN-ACK packets and waits for the final ACK to complete each handshake. Since the spoofed source IPs do not respond, the server's half-open connection queue fills up completely — no new legitimate connections can be established.
        </Step>
        <Step number="2">
          <strong>Bandwidth exhaustion:</strong> The attacker sends enormous volumes of traffic (UDP floods, ICMP ping floods) to saturate the target's network bandwidth, making the service unreachable even if the server itself is still functioning.
        </Step>
        <Step number="3">
          <strong>Resource exhaustion:</strong> Sending requests that consume excessive CPU or memory (e.g., complex database queries, repeated authentication attempts) — depleting server resources until it crashes or slows to a halt.
        </Step>
        <Label>DDoS — Distributed Denial of Service</Label>
        <BodyText>
          A DDoS attack is a more powerful variant of DoS where the attacker uses a botnet — a network of thousands of compromised computers (called zombies or bots) — to simultaneously flood the target from many different IP addresses. This makes it much harder to block because there is no single attacker IP to filter.
        </BodyText>
        <Flow
          steps={[
            { label: "Attacker (C&C)", bg: "#FAECE7" },
            { label: "commands" },
            { label: "Botnet (1000s of zombies)", bg: "#FAEEDA" },
            { label: "flood" },
            { label: "Target Server", bg: "#f0eeea" },
            { label: "unavailable" },
            { label: "Legitimate Users ✗", bg: "#E6F1FB" },
          ]}
        />
        <Label>Types of DoS attacks</Label>
        <Grid cols={2}>
          <Card title="SYN Flood">
            Exploits TCP three-way handshake. Attacker sends thousands of SYN packets without completing the handshake. Server's connection table fills up — no new connections possible.
          </Card>
          <Card title="Ping of Death">
            Sends ICMP packets larger than the maximum allowed size (65,535 bytes). The oversized packet causes the target system to crash or reboot when it tries to reassemble the fragments.
          </Card>
          <Card title="Smurf Attack">
            Attacker sends ICMP ping requests to a network broadcast address with the victim's IP as the spoofed source. All hosts on the network reply to the victim, overwhelming it.
          </Card>
          <Card title="UDP Flood">
            Sends a flood of UDP packets to random ports. The target checks for applications on each port, finds none, responds with ICMP "Destination Unreachable" — consuming CPU and bandwidth.
          </Card>
        </Grid>
        <Label>Prevention of DoS attacks</Label>
        <Bullet>Rate limiting — restrict the number of requests from a single IP per second.</Bullet>
        <Bullet>SYN cookies — a technique to avoid exhausting connection tables during SYN floods.</Bullet>
        <Bullet>Firewalls and IDS/IPS — detect and block flood traffic patterns in real time.</Bullet>
        <Bullet>CDN and load balancing — distribute traffic across multiple servers so no single server is overwhelmed.</Bullet>
        <Bullet>Anti-spoofing — ISP-level filtering of packets with forged source IP addresses (BCP38).</Bullet>
      </QuestionCard>

      {/* Q41 */}
      <QuestionCard
        id="u5q41"
        badge="Q41"
        badgeVariant="rep"
        marks="6 marks"
        marksVariant="m6"
        title="Explain Public Key Infrastructure (PKI) with example."
      >
        <Label>What is PKI?</Label>
        <BodyText>
          Public Key Infrastructure (PKI) is a complete framework of hardware, software, people, policies, and procedures required to create, manage, distribute, use, store, and revoke digital certificates and manage public-key encryption. PKI establishes trust by binding a person's or organization's identity to their public key through a trusted third party called the Certificate Authority (CA). PKI enables secure communication, authentication, digital signatures, and non-repudiation at internet scale.
        </BodyText>
        <Label>Key components of PKI</Label>
        <Grid cols={2}>
          <Card title="Certificate Authority (CA)">
            The trusted third party that issues, authenticates, stores, and revokes digital certificates. Analogous to a passport-issuing government authority. A Root CA is the highest-trusted CA in the hierarchy. Signs its own certificate (self-signed).
          </Card>
          <Card title="Registration Authority (RA)">
            Acts as an intermediary for the CA. Verifies the identity of certificate applicants before the CA issues a certificate. In large organizations, the CA may delegate identity verification to the RA.
          </Card>
          <Card title="Digital Certificate (X.509)">
            An electronic document binding an identity to a public key, digitally signed by the CA. Contains: Version, Serial Number, Issuer (CA) name, Validity period, Subject name, Subject's public key, CA's digital signature.
          </Card>
          <Card title="Certificate Repository">
            A publicly accessible directory (like LDAP or an online database) where issued certificates and Certificate Revocation Lists (CRLs) are published for anyone to verify.
          </Card>
          <Card title="CRL — Certificate Revocation List">
            A periodically published list of certificates that have been revoked before their expiry date (due to key compromise, organization closure, etc.). All users must check the latest CRL when verifying a certificate.
          </Card>
          <Card title="Key Management">
            PKI manages the full lifecycle: key generation, distribution, storage, backup, recovery, updating, expiration, and revocation. Users must store their private keys securely.
          </Card>
        </Grid>
        <Label>PKI CA hierarchy</Label>
        <BodyText>
          PKI uses a tree-like certification hierarchy. The Root CA is at the top — self-signed. Sub-CAs (subordinate CAs) have certificates signed by the Root CA. End entities (users, servers) have certificates signed by the appropriate Sub-CA. When verifying a certificate, the verifier traces the chain from the certificate back up to the Root CA — this is called a certificate chain.
        </BodyText>
        <Flow
          steps={[
            { label: "Root CA (self-signed)", bg: "#E1F5EE" },
            { label: "Sub-CA", bg: "#E6F1FB" },
            { label: "End-entity certificate", bg: "#EEEDFE" },
          ]}
        />
        <Label>PKI benefits</Label>
        <Grid cols={2}>
          <Card title="Confidential communication">
            Only the intended recipient (with the matching private key) can decrypt messages encrypted with their public key.
          </Card>
          <Card title="Authentication">
            Certificates prove that a public key belongs to the claimed entity — prevents impersonation and MITM attacks.
          </Card>
          <Card title="Data integrity">
            Digital signatures (using PKI keys) prove that data has not been altered since it was signed.
          </Card>
          <Card title="Non-repudiation">
            The sender cannot deny signing a document — only they possess the private key that created the signature.
          </Card>
        </Grid>
        <Label>Real-world example — HTTPS (TLS/SSL)</Label>
        <Step number="1">
          You visit https://www.sbi.co.in. Your browser requests SBI's digital certificate.
        </Step>
        <Step number="2">
          The server sends its X.509 certificate — containing SBI's public key, signed by a trusted CA (e.g., DigiCert).
        </Step>
        <Step number="3">
          Your browser verifies DigiCert's signature on the certificate using DigiCert's public key (pre-installed in your OS/browser as a trusted Root CA).
        </Step>
        <Step number="4">
          If valid and not expired or revoked, the browser accepts the certificate. A symmetric session key is established using the public key — all subsequent communication is encrypted. The padlock icon appears.
        </Step>
      </QuestionCard>

      {/* Q42 */}
      <QuestionCard
        id="u5q42"
        badge="Q42"
        badgeVariant="rep"
        marks="4 marks"
        marksVariant="m4"
        title="Explain Email security using S/MIME or PEM. / Describe working of PEM email security."
      >
        <Label>S/MIME — Secure/Multipurpose Internet Mail Extensions</Label>
        <BodyText>
          S/MIME is a security enhancement to the MIME Internet email format standard. It provides authentication (digital signatures), message integrity, and confidentiality (encryption) for email messages. It is built on MIME which allows non-ASCII data (images, audio, video, binary files) to be transmitted via SMTP.
        </BodyText>
        <Label>S/MIME functions</Label>
        <Grid cols={2}>
          <Card title="Enveloped data">
            Encrypted content of any type plus encrypted content-encryption keys for one or more recipients. Provides confidentiality.
          </Card>
          <Card title="Signed data">
            A digital signature is attached. Base64 encoding used. Can only be viewed by recipients with S/MIME capability.
          </Card>
          <Card title="Clear-signed data">
            A digital signature of the content is formed — only the signature is Base64 encoded. Recipients without S/MIME can read the message text (but cannot verify the signature).
          </Card>
          <Card title="Signed and enveloped data">
            Both signed and encrypted — provides confidentiality AND authentication simultaneously.
          </Card>
        </Grid>
        <Note>
          S/MIME uses X.509 digital certificates issued by a trusted CA. Both sender and receiver must have valid S/MIME certificates from the same or cross-trusted CA hierarchy.
        </Note>
        <Hr />
        <Label>PEM — Privacy Enhanced Mail</Label>
        <BodyText>
          PEM is an IETF standard for securing email communication in the Internet community. Defined in RFCs 1421–1424. It provides integrity, authenticity, non-repudiation, and optional confidentiality using symmetric cryptography. PEM uses X.509 certificates for public key management and supports a detailed certification hierarchy.
        </BodyText>
        <Label>PEM security services</Label>
        <Grid cols={2}>
          <Card title="Integrity">
            Ensures message has not been modified in transit using a MIC (Message Integrity Code).
          </Card>
          <Card title="Authenticity">
            Ensures message came from the indicated originator using digital signatures.
          </Card>
          <Card title="Non-repudiation">
            Message can be forwarded to a third party who can verify the identity of the originator.
          </Card>
          <Card title="Confidentiality (optional)">
            Message text is encrypted so only designated recipients can read it.
          </Card>
        </Grid>
        <Label>PEM message processing (3 steps)</Label>
        <Step number="1">
          <strong>Canonicalization:</strong> Message is converted to a uniform presentation syntax (SMTP-compatible 7-bit ASCII). Restricts input to 7-bit ASCII.
        </Step>
        <Step number="2">
          <strong>MIC computation and encryption:</strong> A Message Integrity Code (MIC) is calculated over the canonicalized message. The message is then optionally encrypted using a per-message symmetric key (if type is ENCRYPTED).
        </Step>
        <Step number="3">
          <strong>Encoding:</strong> The (optionally encrypted) message is encoded into a 6-bit restricted alphabet (printable ASCII) suitable for transmission via SMTP. MIC-CLEAR messages skip this encoding step.
        </Step>
        <Table
          headers={["Feature", "PGP", "S/MIME", "PEM"]}
          rows={[
            ["Key management", "Web of trust (peer-to-peer, no CA required)", "X.509 certificates from trusted CA", "X.509 certificates, formal certification hierarchy"],
            ["Encryption", "CAST-128 / IDEA / 3DES + RSA for key", "Various symmetric + RSA/D-H", "Symmetric encryption (optional)"],
            ["MIME support", "Yes (with Base64 encoding)", "Full native MIME support", "Limited — does not support multimedia MIME"],
            ["Compression", "ZIP before encryption", "No built-in compression", "No built-in compression"],
            ["Use today", "Widely used for personal/developer email", "Enterprise email standard", "Largely replaced by S/MIME and PGP"],
          ]}
        />
      </QuestionCard>

      <SectionLabel>Part B — New K-Scheme questions</SectionLabel>

      {/* NQ19 */}
      <QuestionCard
        id="u5nq19"
        badge="NQ19"
        badgeVariant="new"
        marks="6 marks"
        marksVariant="m6"
        title="Explain the need for Database Security. What is SQL Injection? Describe how it works and how it can be prevented."
      >
        <Label>Need for database security</Label>
        <BodyText>
          Databases are the most critical assets in modern organizations — they store customer records, financial data, passwords, intellectual property, and personally identifiable information (PII). Database security is the process of protecting databases from unauthorized access, misuse, and malicious attacks. Without proper security, attackers can read, modify, delete, or exfiltrate all stored data.
        </BodyText>
        <Label>What is SQL Injection?</Label>
        <BodyText>
          SQL Injection (SQLi) is the most widespread and dangerous database attack technique. An attacker inserts (injects) malicious SQL code into an input field of a web application — such as a login form or search box — causing the backend database to execute unintended SQL queries. The attack exploits the fact that the web application blindly concatenates user input into SQL statements without proper validation or sanitization.
        </BodyText>
        <Label>How SQL Injection works (step by step)</Label>
        <Step number="1">
          <strong>Identify the vulnerable input:</strong> The attacker finds a web form (login page, search box, URL parameter) that passes user input directly to a SQL query without sanitization.
        </Step>
        <Step number="2">
          <strong>Craft the malicious input:</strong> Instead of entering normal data, the attacker enters SQL syntax. The most classic example is: entering <code>admin' OR '1'='1</code> as the username.
        </Step>
        <Step number="3">
          <strong>The query breaks:</strong> The original query: <code>SELECT * FROM users WHERE username='admin' AND password='xyz'</code> becomes: <code>SELECT * FROM users WHERE username='admin' OR '1'='1' AND password='xyz'</code>
        </Step>
        <Step number="4">
          <strong>Condition always true:</strong> Since '1'='1' is always true, the WHERE clause evaluates as true for every row. The attacker logs in as admin without knowing the password.
        </Step>
        <Step number="5">
          <strong>Advanced attacks:</strong> Using UNION-based injection, attackers can extract data from other tables. Using DROP TABLE commands, they can delete entire databases. Blind SQL injection can infer data even when no output is shown.
        </Step>
        <Mono>
          {`Classic login bypass:
Username: admin' OR '1'='1
Password: anything

Resulting query:
SELECT * FROM users WHERE username='admin' OR '1'='1' AND password='anything'
→ Returns all users → Login succeeds without valid password

Data extraction using UNION:
' UNION SELECT username, password FROM users--
→ Dumps all usernames and passwords from the database`}
        </Mono>
        <Label>Prevention of SQL Injection</Label>
        <Grid cols={2}>
          <Card title="1. Prepared statements (Parameterized queries)">
            The most effective defense. SQL code and user data are sent to the database separately — user input is always treated as data, never as SQL code. Example: <code>SELECT * FROM users WHERE username=? AND password=?</code>
          </Card>
          <Card title="2. Input validation and sanitization">
            Validate all input against a whitelist of expected values. Strip or escape special SQL characters (single quotes, double dashes, semicolons) from user input before using it in a query.
          </Card>
          <Card title="3. Stored procedures">
            Encapsulate SQL logic in the database server. When properly implemented, stored procedures prevent injection by treating all input as parameters.
          </Card>
          <Card title="4. Principle of least privilege">
            The database account used by the web application should only have SELECT/INSERT/UPDATE permissions needed — never DROP, CREATE, or admin-level permissions. Limits damage from any successful injection.
          </Card>
          <Card title="5. Web Application Firewall (WAF)">
            Deploy a WAF to detect and block common SQL injection patterns in HTTP requests before they reach the application.
          </Card>
          <Card title="6. Error handling">
            Never display database error messages to users — they reveal table names, column names, and query structure that attackers can exploit for more targeted injections.
          </Card>
        </Grid>
      </QuestionCard>

      {/* NQ20 */}
      <QuestionCard
        id="u5nq20"
        badge="NQ20"
        badgeVariant="new"
        marks="6 marks"
        marksVariant="m6"
        title="Explain Cloud Security. Describe: (i) Essential characteristics (ii) Service models (iii) Deployment models (iv) Cloud-specific security threats."
      >
        <Label>What is cloud computing?</Label>
        <BodyText>
          Cloud computing is a model for enabling ubiquitous, convenient, on-demand network access to a shared pool of configurable computing resources (networks, servers, storage, applications, services) that can be rapidly provisioned and released with minimal management effort or service provider interaction. Cloud security refers to the set of policies, controls, procedures, and technologies that protect cloud-based systems, data, and infrastructure from threats.
        </BodyText>
        <Label>i. Essential characteristics of cloud computing (NIST)</Label>
        <Grid cols={3}>
          <Card title="On-demand self-service">
            Users can provision computing resources (storage, VMs) automatically without requiring human interaction with the service provider.
          </Card>
          <Card title="Broad network access">
            Capabilities are available over the network and accessible from heterogeneous devices (phones, tablets, laptops).
          </Card>
          <Card title="Resource pooling">
            Provider's resources are pooled to serve multiple consumers (multi-tenant model). Physical and virtual resources are dynamically assigned based on demand.
          </Card>
          <Card title="Rapid elasticity">
            Resources can be rapidly scaled up or down — to the user they appear unlimited and can be purchased in any quantity at any time.
          </Card>
          <Card title="Measured service">
            Resource usage is monitored, controlled, and reported — enabling transparent billing and optimization.
          </Card>
        </Grid>
        <Label>ii. Cloud service models</Label>
        <Grid cols={3}>
          <Card title="IaaS — Infrastructure as a Service">
            Provides virtualized computing infrastructure over the internet. Customer manages OS, storage, deployed applications. Provider manages hardware. Examples: AWS EC2, Microsoft Azure VMs, Google Compute Engine.
          </Card>
          <Card title="PaaS — Platform as a Service">
            Provides a platform allowing customers to develop, run, and manage applications without managing the underlying infrastructure. Examples: Google App Engine, Heroku, Microsoft Azure App Service.
          </Card>
          <Card title="SaaS — Software as a Service">
            Delivers software applications over the internet on a subscription basis. Customer uses the application; provider manages everything (infrastructure, platform, application). Examples: Gmail, Microsoft 365, Salesforce.
          </Card>
        </Grid>
        <Label>iii. Cloud deployment models</Label>
        <Grid cols={2}>
          <Card title="Public cloud">
            Cloud infrastructure available to the general public, operated by a third-party provider (AWS, Azure, GCP). Most cost-effective but lowest control over security.
          </Card>
          <Card title="Private cloud">
            Cloud infrastructure operated exclusively for a single organization — either on-premises or hosted by a provider. Higher control and security but higher cost.
          </Card>
          <Card title="Community cloud">
            Shared infrastructure for a specific community with common concerns (e.g., government agencies, hospitals). Shared costs and compliance requirements.
          </Card>
          <Card title="Hybrid cloud">
            Combination of two or more deployment models (public + private). Sensitive data stays in the private cloud; less-sensitive workloads use the public cloud.
          </Card>
        </Grid>
        <Label>iv. Cloud-specific security threats</Label>
        <Grid cols={2}>
          <Card title="Data breaches">
            Unauthorized access to sensitive data stored in the cloud — especially in multi-tenant environments where one customer's data may be exposed if isolation fails.
          </Card>
          <Card title="Insecure APIs">
            Cloud services are accessed and managed through APIs. Poorly designed or unprotected APIs can be exploited to gain unauthorized access or manipulate cloud resources.
          </Card>
          <Card title="Insider threats">
            Malicious or negligent cloud provider employees or the organization's own users with elevated access can misuse or leak sensitive data.
          </Card>
          <Card title="Account hijacking">
            Attackers steal cloud account credentials (via phishing, credential stuffing) to take over accounts and access all cloud resources and data.
          </Card>
          <Card title="Denial of Service (DoS)">
            Attacking cloud infrastructure to make services unavailable — or launching resource exhaustion attacks that inflate costs for the victim (economic DoS).
          </Card>
          <Card title="Data loss">
            Accidental deletion, storage failure, or ransomware can cause permanent data loss if no proper backup and recovery strategy is in place.
          </Card>
        </Grid>
      </QuestionCard>

      {/* NQ21 */}
      <QuestionCard
        id="u5nq21"
        badge="NQ21"
        badgeVariant="new"
        marks="4 marks"
        marksVariant="m4"
        title="Explain the transport mode and tunnel mode of IPSec. When is each mode used?"
      >
        <Label>Transport Mode</Label>
        <BodyText>
          In transport mode, IPSec protects only the payload (data portion) of the original IP packet — the original IP header is retained. The AH or ESP header is inserted between the original IP header and the transport layer header (TCP/UDP).
        </BodyText>
        <Grid cols={2}>
          <Card title="What is protected">
            ESP encrypts the IP payload (TCP/UDP segment) but NOT the IP header. AH authenticates the IP payload and selected portions of the IP header.
          </Card>
          <Card title="Packet structure (AH transport)">
            Original IP Header | AH Header | TCP Header | Data
          </Card>
          <Card title="Packet structure (ESP transport)">
            Original IP Header | ESP Header | [Encrypted: TCP Header | Data] | ESP Trailer | ESP Auth
          </Card>
          <Card title="When used">
            Transport mode is used for end-to-end communication between two hosts that both support IPSec. Suitable for host-to-host secure communication within a LAN or between two specific endpoints.
          </Card>
        </Grid>
        <Hr />
        <Label>Tunnel Mode</Label>
        <BodyText>
          In tunnel mode, IPSec protects the entire original IP packet — including the original IP header. The entire original packet is encapsulated inside a new larger IP packet with a new outer IP header. No intermediate router can see the original (inner) IP header.
        </BodyText>
        <Grid cols={2}>
          <Card title="What is protected">
            The entire original IP packet (header + payload) is encrypted and/or authenticated. The new outer IP header shows the gateway addresses, hiding the original internal addresses completely.
          </Card>
          <Card title="Packet structure (ESP tunnel)">
            New IP Header | ESP Header | [Encrypted: Original IP Header | TCP Header | Data] | ESP Trailer | ESP Auth
          </Card>
          <Card title="When used">
            Tunnel mode is preferred when one or both ends of the SA are a security gateway (firewall or router). It is the standard mode for VPNs between two sites — end hosts on each side do not need to implement IPSec.
          </Card>
          <Card title="Key advantage">
            Hides the original source and destination IP addresses — an eavesdropper can only see that traffic is flowing between two gateways, not which internal hosts are communicating.
          </Card>
        </Grid>
        <Table
          headers={["Feature", "Transport Mode", "Tunnel Mode"]}
          rows={[
            ["What is protected", "Payload only (TCP/UDP data)", "Entire original IP packet (header + data)"],
            ["IP header", "Original IP header retained in plaintext", "Original IP header encrypted; new outer IP header added"],
            ["Overhead", "Lower — no new IP header added", "Higher — new IP header increases packet size"],
            ["Address hiding", "No — original source/destination IPs visible", "Yes — original IPs are hidden inside the encrypted tunnel"],
            ["Typical use", "Host-to-host communication", "VPN between two gateways / site-to-site VPN"],
            ["IPSec requirement", "Both end hosts must support IPSec", "Only the gateways need IPSec — end hosts are transparent"],
          ]}
        />
      </QuestionCard>

      {/* NQ22 */}
      <QuestionCard
        id="u5nq22"
        badge="NQ22"
        badgeVariant="new"
        marks="6 marks"
        marksVariant="m6"
        title="Explain the ISO 27001 standard. What is ISMS? Describe the PDCA model for information security."
      >
        <Label>What is ISO 27001?</Label>
        <BodyText>
          ISO 27001 (officially ISO/IEC 27001:2005) is an international standard for Information Security Management Systems (ISMS). It specifies the requirements for establishing, implementing, operating, monitoring, reviewing, maintaining, and improving a documented ISMS within the context of an organization's overall business risks. It was published on October 15, 2005 and is based on the earlier British Standard BS 7799. It is not mandatory — it is a collection of industry best practices for ISMS.
        </BodyText>
        <Label>What is ISMS?</Label>
        <BodyText>
          An Information Security Management System (ISMS) is a systematic framework of policies, procedures, processes, and controls that an organization uses to manage its information security risks. The ISMS ensures selection of adequate security controls to protect information assets including both wire-line and wireless assets. It is a "top-down" management approach to information security.
        </BodyText>
        <Label>ISO 27001 — 11 clauses (key security domains)</Label>
        <Grid cols={2}>
          <Card title="1. Security Policy">
            Top-level policy statement endorsed by senior management — the foundation for all security processes.
          </Card>
          <Card title="2. Organization of Information Security">
            Defines who is responsible for security and who is authorized to deal with security issues.
          </Card>
          <Card title="3. Asset Management">
            Identifies and classifies information assets and determines where security is critical.
          </Card>
          <Card title="4. Human Resources Security">
            Careful recruiting and management of personnel in key positions.
          </Card>
          <Card title="5. Physical and Environmental Security">
            Ensures physical security measures match the need expressed in policy.
          </Card>
          <Card title="6. Communications and Operations Management">
            Ensures corporate information is properly monitored, managed, and protected.
          </Card>
          <Card title="7. Access Control">
            Controls who is authorized to read and amend information, especially in IT systems.
          </Card>
          <Card title="8. Information Systems Acquisition, Development and Maintenance">
            Ensures future development continues to meet security requirements.
          </Card>
          <Card title="9. Information Security Incident Management">
            Process for managing any security incident affecting the organization.
          </Card>
          <Card title="10. Business Continuity Management">
            Minimizes impact of major disasters; ensures no corporate data is lost.
          </Card>
          <Card title="11. Compliance">
            Ensures controls work and meet legal/regulatory requirements for managing information.
          </Card>
        </Grid>
        <Label>The PDCA Model for ISMS</Label>
        <BodyText>
          ISO 27001 uses the PDCA (Plan-Do-Check-Act) cycle — also called the Deming Cycle — to establish, implement, monitor, and continuously improve the ISMS.
        </BodyText>
        <Grid cols={2}>
          <Card title="PLAN — Establish ISMS">
            Define scope, ISMS policy, risk assessment approach. Identify risks, analyze treatment options, select controls, obtain management approval. Output: Statement of Applicability and Risk Treatment Plan.
          </Card>
          <Card title="DO — Implement and operate ISMS">
            Define and implement risk treatment plan. Select appropriate controls. Implement training and awareness. Manage security incident detection and response procedures.
          </Card>
          <Card title="CHECK — Monitor and review ISMS">
            Execute monitoring procedures. Measure effectiveness of controls. Review risk assessments. Conduct internal audits. Record actions that impact ISMS performance.
          </Card>
          <Card title="ACT — Maintain and improve ISMS">
            Implement identified improvements. Take corrective and preventive actions. Communicate actions to all relevant parties. Ensure improvements achieve their intended objectives.
          </Card>
        </Grid>
        <Flow
          steps={[
            { label: "PLAN", bg: "#E1F5EE" },
            { label: "DO", bg: "#E6F1FB" },
            { label: "CHECK", bg: "#FAEEDA" },
            { label: "ACT", bg: "#FAECE7" },
            { label: "PLAN" },
          ]}
        />
        <Label>Benefits of ISO 27001 certification</Label>
        <Bullet>Systematic identification and mitigation of information security risks.</Bullet>
        <Bullet>Better protection of confidential data and reduced risk from hacker attacks.</Bullet>
        <Bullet>Independent demonstration of compliance with legal and contractual requirements.</Bullet>
        <Bullet>Improved customer confidence and internationally recognized certification giving access to new markets.</Bullet>
      </QuestionCard>
    </div>
  );
}
