/**
 * src/pages/units/Unit3Content.jsx
 * Unit III — Network Security Mechanisms (Firewalls, IDS, VPN, PKI)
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
  DmzDiagram,
} from "../../components/unit/UnitPrimitives.jsx";

export default function Unit3Content() {
  return (
    <div>
      <SectionLabel>Part A — Repeated questions (high priority)</SectionLabel>

      {/* Q1 */}
      <QuestionCard
        id="u3q1"
        badge="Q1"
        badgeVariant="rep"
        marks="2 marks"
        marksVariant="m2"
        title="Define Firewall. What are the types of firewalls?"
      >
        <Label>Definition</Label>
        <BodyText>
          A firewall is a network security device (hardware or software) that
          monitors and controls incoming and outgoing network traffic based on
          predefined security rules. It establishes a barrier between a trusted
          internal network and untrusted external networks (Internet).
        </BodyText>
        <Label>Types of Firewalls</Label>
        <Grid cols={2}>
          <Card title="Packet Filtering Firewall">
            Inspects packets at the network layer based on source/destination
            IP, port, and protocol. Fast but stateless — cannot track connection
            state. Example: ACLs on a router.
          </Card>
          <Card title="Stateful Inspection Firewall">
            Tracks the state of active connections (connection table). Allows
            only packets that belong to established, legitimate sessions. More
            secure than packet filtering.
          </Card>
          <Card title="Application Layer Firewall (Proxy)">
            Operates at Layer 7. Acts as an intermediary, inspecting full
            HTTP/FTP/DNS request content. Can block specific URLs, file types,
            or commands. Very thorough but slower.
          </Card>
          <Card title="Next-Generation Firewall (NGFW)">
            Combines stateful inspection + deep packet inspection + IPS +
            application awareness + user identity tracking. Example: Palo Alto,
            Cisco Firepower.
          </Card>
          <Card title="Circuit-Level Gateway">
            Operates at the session layer. Validates TCP handshakes but doesn't
            inspect packet content. Creates a virtual circuit between client and
            server.
          </Card>
          <Card title="Software Firewall">
            Runs on individual computers as software (e.g., Windows Firewall,
            iptables). Protects only the host it runs on.
          </Card>
        </Grid>
      </QuestionCard>

      {/* Q2 */}
      <QuestionCard
        id="u3q2"
        badge="Q2"
        badgeVariant="rep"
        marks="4 marks"
        marksVariant="m4"
        title="Explain the concept of DMZ (Demilitarized Zone) with a diagram. How does it enhance security?"
      >
        <Label>DMZ Definition</Label>
        <BodyText>
          A Demilitarized Zone (DMZ) is a physical or logical network segment
          that sits between an organization's internal private network and the
          untrusted external internet. Servers that need to be publicly
          accessible (web, mail, DNS) are placed in the DMZ.
        </BodyText>
        <Label>Network Architecture</Label>
        <DmzDiagram
          zones={[
            {
              label: "Internet\n(Untrusted)",
              bg: "rgba(239,68,68,0.10)",
              border: "rgba(239,68,68,0.25)",
              color: "#fca5a5",
            },
            {
              label: "Outer Firewall\n(Perimeter)",
              bg: "rgba(245,158,11,0.10)",
              border: "rgba(245,158,11,0.25)",
              color: "#fcd34d",
            },
            {
              label: "DMZ\nWeb/Mail/DNS",
              bg: "rgba(59,130,246,0.10)",
              border: "rgba(59,130,246,0.25)",
              color: "#93c5fd",
            },
            {
              label: "Inner Firewall\n(Internal)",
              bg: "rgba(245,158,11,0.10)",
              border: "rgba(245,158,11,0.25)",
              color: "#fcd34d",
            },
            {
              label: "Internal LAN\n(Trusted)",
              bg: "rgba(16,185,129,0.10)",
              border: "rgba(16,185,129,0.25)",
              color: "#6ee7b7",
            },
          ]}
        />
        <Label>How DMZ Enhances Security</Label>
        <Grid cols={2}>
          <Card title="Isolates Public Servers">
            Even if a web server in the DMZ is compromised, the attacker cannot
            directly reach the internal LAN — they still face the inner
            firewall.
          </Card>
          <Card title="Controlled Access">
            Outer firewall allows only HTTP/HTTPS/SMTP traffic to DMZ servers.
            Inner firewall allows only specific DB queries from web servers to
            internal DB servers.
          </Card>
          <Card title="Reduces Attack Surface">
            Internal assets (databases, employee workstations, file servers) are
            never directly exposed to the internet.
          </Card>
          <Card title="Supports Compliance">
            PCI-DSS, HIPAA, and other regulations require network segmentation —
            DMZ is the standard implementation.
          </Card>
        </Grid>
        <Note>
          Rule of thumb: Public-facing servers → DMZ. Internal servers
          (database, HR, finance) → Internal LAN behind inner firewall. The DMZ
          is always considered semi-trusted.
        </Note>
      </QuestionCard>

      {/* Q3 */}
      <QuestionCard
        id="u3q3"
        badge="Q3"
        badgeVariant="rep"
        marks="4 marks"
        marksVariant="m4"
        title="Differentiate between IDS (Intrusion Detection System) and IPS (Intrusion Prevention System). Explain types of IDS."
      >
        <Table
          headers={["Feature", "IDS", "IPS"]}
          rows={[
            [
              "Full form",
              "Intrusion Detection System",
              "Intrusion Prevention System",
            ],
            [
              "Function",
              "Monitors and ALERTS on suspicious activity",
              "Monitors and BLOCKS/PREVENTS malicious activity in real time",
            ],
            [
              "Position in network",
              "Out-of-band — monitors traffic copy (passive)",
              "Inline — sits in traffic path (active)",
            ],
            [
              "Response",
              "Sends alerts to security team (SIEM/email)",
              "Automatically drops malicious packets, resets connections, blocks IP",
            ],
            [
              "Impact on traffic",
              "No impact — only observes",
              "Slight latency as traffic is inspected before forwarding",
            ],
            [
              "False positive risk",
              "High — only alerts, no blocking",
              "Critical — false positive can block legitimate traffic",
            ],
            [
              "Examples",
              "Snort (in detection mode), Suricata",
              "Snort (in prevention mode), Cisco Firepower, Suricata",
            ],
          ]}
        />
        <Label>Types of IDS by Detection Method</Label>
        <Grid cols={2}>
          <Card title="Signature-Based IDS (Misuse Detection)">
            Compares network traffic against a database of known attack patterns
            (signatures). Excellent for known attacks, zero false positives for
            known threats. Cannot detect zero-day (unknown) attacks. Requires
            frequent signature updates.
          </Card>
          <Card title="Anomaly-Based IDS (Behavior Detection)">
            Establishes a baseline of normal network behavior, then alerts when
            activity deviates significantly. Can detect zero-day attacks and
            insider threats. High false positive rate — normal behavioral
            changes can trigger alerts.
          </Card>
          <Card title="Stateful Protocol Analysis">
            Understands and tracks protocol states. Detects when protocol usage
            deviates from normal (e.g., HTTP commands used in unexpected order).
            Very accurate but resource-intensive.
          </Card>
          <Card title="Heuristic IDS">
            Uses algorithms and AI/ML to analyze behavior and infer intent.
            Evolves over time. Used in modern EDR (Endpoint Detection &amp;
            Response) solutions.
          </Card>
        </Grid>
        <Label>Types of IDS by Deployment</Label>
        <Grid cols={2}>
          <Card title="Network-Based IDS (NIDS)">
            Monitors traffic on a network segment. Placed at network choke
            points. Can monitor all devices on the segment. Example: Snort
            running on a router.
          </Card>
          <Card title="Host-Based IDS (HIDS)">
            Monitors activity on a single host — system calls, log files, file
            system changes. Can detect insider attacks and malware that NIDS
            misses. Example: OSSEC, Wazuh.
          </Card>
        </Grid>
      </QuestionCard>

      {/* Q4 */}
      <QuestionCard
        id="u3q4"
        badge="Q4"
        badgeVariant="rep"
        marks="4 marks"
        marksVariant="m4"
        title="Explain VPN (Virtual Private Network). What are the types of VPN? How does IPSec work?"
      >
        <Label>VPN Definition</Label>
        <BodyText>
          A Virtual Private Network (VPN) creates an encrypted, private tunnel
          over a public network (Internet). It allows remote users and branch
          offices to securely access a private corporate network as if they were
          physically connected to it. Provides confidentiality, integrity, and
          authentication.
        </BodyText>
        <Label>Types of VPN</Label>
        <Grid cols={2}>
          <Card title="Remote Access VPN">
            Connects individual remote users to a corporate network. Common for
            work-from-home employees. Client software (VPN client) installed on
            laptop/phone establishes an encrypted tunnel to the VPN server.
            Examples: Cisco AnyConnect, GlobalProtect.
          </Card>
          <Card title="Site-to-Site VPN">
            Connects two entire networks together over the internet. VPN
            gateways at each site handle encryption/decryption. Users at each
            site don't need VPN clients. Used to link branch offices to
            headquarters.
          </Card>
          <Card title="SSL/TLS VPN">
            Uses standard SSL/TLS protocol (port 443). Can be accessed via web
            browser without dedicated client. Good for clientless access to
            specific applications. Less latency than IPSec in some scenarios.
          </Card>
          <Card title="MPLS VPN">
            Uses Multiprotocol Label Switching at the service provider level.
            Not encrypted by default — relies on SP network isolation. High
            performance for enterprise WANs.
          </Card>
        </Grid>
        <Label>IPSec (IP Security)</Label>
        <BodyText>
          IPSec is a suite of protocols that provides security for IP
          communications at the network layer. Operates in two modes:
        </BodyText>
        <Grid cols={2}>
          <Card title="Transport Mode">
            Only the IP payload is encrypted/authenticated. IP header remains in
            plaintext. Used for end-to-end communication between two hosts.
          </Card>
          <Card title="Tunnel Mode">
            Entire original IP packet is encapsulated within a new IP packet.
            Original IP header is hidden. Used for VPNs — most common mode.
          </Card>
        </Grid>
        <Label>IPSec Protocols</Label>
        <Grid cols={2}>
          <Card title="AH (Authentication Header)">
            Provides data integrity and authentication but NOT confidentiality
            (no encryption). Protects against IP spoofing. Protocol number 51.
          </Card>
          <Card title="ESP (Encapsulating Security Payload)">
            Provides confidentiality (encryption), integrity, and
            authentication. Most commonly used. Protocol number 50.
          </Card>
          <Card title="IKE (Internet Key Exchange)">
            Used to establish Security Associations (SAs) — negotiates
            algorithms, exchanges keys using Diffie-Hellman. IKEv2 is the modern
            standard.
          </Card>
          <Card title="Security Association (SA)">
            Unidirectional logical connection between two peers containing
            security parameters (algorithm, key, SPI). A full VPN needs two SAs
            (one per direction).
          </Card>
        </Grid>
      </QuestionCard>

      {/* Q5 */}
      <QuestionCard
        id="u3q5"
        badge="Q5"
        badgeVariant="rep"
        marks="4 marks"
        marksVariant="m4"
        title="What is SSL/TLS? Explain the TLS handshake process step by step."
      >
        <Label>SSL/TLS Overview</Label>
        <BodyText>
          SSL (Secure Sockets Layer) and its successor TLS (Transport Layer
          Security) are cryptographic protocols that provide secure
          communication over the internet. TLS operates at the transport layer,
          ensuring confidentiality, integrity, and authentication. Used in
          HTTPS, SMTPS, FTPS.
        </BodyText>
        <Label>TLS 1.3 Handshake</Label>
        <Step n={1}>
          <strong>ClientHello:</strong> Client sends TLS version, supported
          cipher suites, random value (client_random), and key_share (ECDH
          public key).
        </Step>
        <Step n={2}>
          <strong>ServerHello:</strong> Server selects cipher suite, sends
          server_random, key_share (own ECDH public key), and its certificate.
        </Step>
        <Step n={3}>
          <strong>Key Derivation:</strong> Both sides independently compute the
          same pre-master secret using Diffie-Hellman. Master secret and session
          keys derived using HKDF.
        </Step>
        <Step n={4}>
          <strong>Certificate Verification:</strong> Client verifies server
          certificate against trusted CAs, checks validity period, revocation
          status, and domain name.
        </Step>
        <Step n={5}>
          <strong>Finished:</strong> Server and client exchange Finished
          messages (HMAC of handshake transcript) to confirm handshake
          integrity. Encrypted with derived session keys.
        </Step>
        <Step n={6}>
          <strong>Application Data:</strong> Secure channel established. Data
          exchanged using symmetric encryption (AES-GCM or ChaCha20-Poly1305).
        </Step>
        <Note>
          TLS 1.3 (2018) removed many insecure cipher suites (RC4, 3DES),
          mandatory forward secrecy (DHE/ECDHE), and reduced handshake from 2
          round trips to 1 round trip. TLS 1.0/1.1 are deprecated. TLS 1.2 still
          common but 1.3 is preferred.
        </Note>
        <Table
          headers={["Feature", "SSL 3.0 (old)", "TLS 1.2", "TLS 1.3 (current)"]}
          rows={[
            [
              "Status",
              "Broken (POODLE attack)",
              "Common but aging",
              "Current standard — preferred",
            ],
            [
              "Handshake speed",
              "2 round trips",
              "2 round trips",
              "1 round trip (0-RTT available)",
            ],
            ["Forward secrecy", "Optional", "Optional", "Mandatory"],
            [
              "Cipher suites",
              "Weak (RC4, DES)",
              "Strong options available",
              "Only strong ciphers (AES-GCM, ChaCha20)",
            ],
          ]}
        />
      </QuestionCard>

      {/* Q6 */}
      <QuestionCard
        id="u3q6"
        badge="Q6"
        badgeVariant="rep"
        marks="4 marks"
        marksVariant="m4"
        title="Explain Denial of Service (DoS) and Distributed DoS (DDoS) attacks. What are the types and mitigation techniques?"
      >
        <Label>DoS Attack</Label>
        <BodyText>
          A Denial of Service (DoS) attack attempts to make a machine or network
          resource unavailable to legitimate users by overwhelming it with
          traffic or requests, causing it to crash or slow down to the point of
          being unusable. A DoS attack originates from a single source.
        </BodyText>
        <Label>DDoS Attack</Label>
        <BodyText>
          A Distributed DoS (DDoS) attack uses thousands or millions of
          compromised machines (botnet/zombies) simultaneously to flood a
          target, making it far more powerful and harder to block than a
          single-source DoS attack.
        </BodyText>
        <Label>Types of DoS/DDoS Attacks</Label>
        <Grid cols={2}>
          <Card title="Volume-Based Attacks">
            Overwhelm bandwidth with massive amounts of traffic. UDP Flood, ICMP
            Flood (Ping Flood), DNS Amplification, NTP Amplification. Measured
            in Gbps.
          </Card>
          <Card title="Protocol Attacks">
            Exploit weaknesses in network protocol stack. SYN Flood (TCP
            half-open connections), Ping of Death (oversized ICMP), Smurf
            Attack. Measured in Mpps (millions of packets per second).
          </Card>
          <Card title="Application Layer Attacks (L7)">
            Target web servers, databases, APIs with seemingly legitimate
            requests. HTTP Flood, Slowloris (keeps connections open), SSL
            renegotiation. Measured in Requests per second. Hard to distinguish
            from legitimate traffic.
          </Card>
          <Card title="SYN Flood (details)">
            Attacker sends thousands of SYN packets with fake source IPs. Server
            allocates resources for each half-open connection. Server's
            connection table fills up. Legitimate connections cannot be
            established.
          </Card>
        </Grid>
        <Label>Mitigation Techniques</Label>
        <Grid cols={3}>
          <Card title="Rate Limiting">
            Limit the number of requests per second from any single IP or IP
            range. Blocks simple flood attacks.
          </Card>
          <Card title="Traffic Scrubbing">
            Route traffic through scrubbing centers (Cloudflare, Akamai) that
            filter malicious traffic before forwarding clean traffic to the
            origin server.
          </Card>
          <Card title="Anycast Diffusion">
            Distribute traffic across multiple PoPs (Points of Presence)
            globally using anycast routing to absorb volumetric attacks.
          </Card>
          <Card title="SYN Cookies">
            Server does not allocate resources for SYN-SENT connections —
            instead computes a cookie and includes it in SYN-ACK. Resources
            allocated only after ACK received.
          </Card>
          <Card title="IP Blacklisting">
            Block known malicious IP ranges. Less effective against
            sophisticated botnets using millions of diverse IPs.
          </Card>
          <Card title="CDN / WAF">
            Web Application Firewalls can detect L7 attack patterns and block
            them. CDNs absorb traffic through geographically distributed
            infrastructure.
          </Card>
        </Grid>
      </QuestionCard>

      <SectionLabel>Part B — New K-Scheme questions</SectionLabel>

      {/* NQ1 */}
      <QuestionCard
        id="u3nq1"
        badge="NQ1"
        badgeVariant="new"
        marks="4 marks"
        marksVariant="m4"
        title="What is Honeypot? What are its types and uses in network security?"
      >
        <Label>Definition</Label>
        <BodyText>
          A honeypot is a security mechanism that creates a decoy system or
          resource intentionally made to appear vulnerable in order to attract,
          detect, and study attackers. It has no production value — any
          interaction with it is inherently suspicious.
        </BodyText>
        <Label>Types of Honeypots</Label>
        <Grid cols={2}>
          <Card title="Low-Interaction Honeypot">
            Simulates limited services and protocols. Less realistic but safer —
            attacker cannot compromise real OS. Fast to deploy. Used for
            detecting automated scans and worms. Examples: Honeyd, KFSensor.
          </Card>
          <Card title="High-Interaction Honeypot">
            Runs real operating systems and services. Attacker believes they've
            compromised a real system. Captures detailed attack behavior. Risk:
            attacker may use it to attack others (requires careful containment).
            Examples: Specter, Honeybox.
          </Card>
          <Card title="Research Honeypot">
            Deployed to study attacker TTPs (Tactics, Techniques, and
            Procedures). Data shared with security community. Example: The
            Honeynet Project.
          </Card>
          <Card title="Production Honeypot">
            Deployed within an organization's network to detect intrusions and
            divert attackers from real assets. Provides early warning of attacks
            targeting the organization.
          </Card>
        </Grid>
        <Label>Benefits</Label>
        <Grid cols={2}>
          <Card title="Early Intrusion Detection">
            Any connection attempt to a honeypot signals an attacker — no false
            positives from legitimate traffic since no real users should access
            it.
          </Card>
          <Card title="Gather Intelligence">
            Analyze attacker tools, techniques, zero-day exploits, and malware
            samples to improve defenses.
          </Card>
          <Card title="Legal Trap">
            Can provide evidence for legal proceedings against attackers
            (controversial — entrapment laws vary by jurisdiction).
          </Card>
          <Card title="Diversion">
            Keeps attackers occupied with the honeypot while real systems are
            protected and responders are alerted.
          </Card>
        </Grid>
        <Note>
          Honeynet = Network of honeypots. Deception technology is the broader
          category that includes honeypots, honey credentials (fake passwords),
          honey files (decoy documents), and honey tokens.
        </Note>
      </QuestionCard>

      {/* NQ2 */}
      <QuestionCard
        id="u3nq2"
        badge="NQ2"
        badgeVariant="new"
        marks="4 marks"
        marksVariant="m4"
        title="Explain the concept of Zero Trust Security model. How is it different from traditional perimeter security?"
      >
        <Label>Traditional Perimeter Security (Castle-and-Moat)</Label>
        <BodyText>
          Traditional security assumes everything inside the corporate network
          is trusted and everything outside is untrusted. Once a user or device
          passes through the perimeter (VPN, firewall), they have broad access
          to internal resources. This model fails with cloud computing, remote
          work, and insider threats.
        </BodyText>
        <Label>Zero Trust Model — "Never Trust, Always Verify"</Label>
        <BodyText>
          Zero Trust is a security framework that assumes no user, device, or
          network segment should be trusted by default — even if they are inside
          the corporate perimeter. Every access request must be continuously
          verified regardless of source.
        </BodyText>
        <Label>Zero Trust Principles</Label>
        <Grid cols={2}>
          <Card title="Verify Explicitly">
            Always authenticate and authorize every request based on all
            available data points: identity, location, device health,
            service/workload, data classification, anomalies.
          </Card>
          <Card title="Use Least Privilege Access">
            Limit user access to only what they need for their specific task.
            Use Just-In-Time (JIT) and Just-Enough-Access (JEA) to minimize
            exposure time.
          </Card>
          <Card title="Assume Breach">
            Design as if the breach has already occurred. Minimize blast radius,
            segment access, encrypt everything, use analytics to detect threats
            faster.
          </Card>
          <Card title="Micro-Segmentation">
            Divide the network into small zones with strict access controls
            between them. Even if one zone is compromised, the attacker cannot
            move laterally.
          </Card>
        </Grid>
        <Table
          headers={["Feature", "Traditional Perimeter", "Zero Trust"]}
          rows={[
            [
              "Trust model",
              "Trust inside network, distrust outside",
              "No implicit trust anywhere — verify everyone",
            ],
            [
              "Access control",
              "Broad access once inside perimeter",
              "Granular, per-resource access control",
            ],
            [
              "Lateral movement",
              "Easy — once inside, move freely",
              "Prevented by micro-segmentation",
            ],
            [
              "Remote work",
              "Requires VPN for full access",
              "Works seamlessly — identity-based access",
            ],
            [
              "Insider threats",
              "Difficult to detect",
              "Continuous monitoring catches anomalies",
            ],
          ]}
        />
      </QuestionCard>
    </div>
  );
}
