/**
 * src/pages/units/Unit5Content.jsx
 * Unit V — Emerging Security Technologies & Compliance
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

export default function Unit5Content() {
  return (
    <div>
      <SectionLabel>Part A — Repeated questions (high priority)</SectionLabel>

      {/* Q1 */}
      <QuestionCard
        id="u5q1"
        badge="Q1"
        badgeVariant="rep"
        marks="2 marks"
        marksVariant="m2"
        title="Define: (i) Ethical Hacking (ii) Penetration Testing. State the phases of penetration testing."
      >
        <Grid cols={2}>
          <Card title="Ethical Hacking">
            Ethical hacking (also called white-hat hacking or authorized
            penetration testing) is the practice of testing a computer system,
            network, or web application for security vulnerabilities using the
            same knowledge and tools as malicious hackers, but with explicit
            legal permission from the organization, with the goal of improving
            security rather than causing damage.
          </Card>
          <Card title="Penetration Testing">
            Penetration testing (pen testing) is a methodical, authorized
            simulated cyberattack on a system to evaluate its security posture.
            A pen tester attempts to breach systems to identify vulnerabilities
            before malicious attackers do. Results are documented in a detailed
            report for remediation.
          </Card>
        </Grid>
        <Label>Phases of Penetration Testing</Label>
        <Flow
          steps={[
            { label: "1. Planning &\nReconnaissance" },
            { label: "2. Scanning" },
            { label: "3. Gaining Access" },
            { label: "4. Maintaining Access" },
            { label: "5. Analysis &\nReporting" },
          ]}
        />
        <Grid cols={3}>
          <Card title="1. Planning & Reconnaissance">
            Define scope, rules of engagement, objectives. Passive recon: OSINT,
            WHOIS, DNS enumeration, Google dorking. Active recon: network
            scanning, port scanning.
          </Card>
          <Card title="2. Scanning">
            Use tools to understand how target responds. Vulnerability scanning
            (Nessus, OpenVAS), port scanning (Nmap), service fingerprinting. Map
            attack surface.
          </Card>
          <Card title="3. Gaining Access">
            Exploit identified vulnerabilities using Metasploit, custom
            exploits, social engineering. Achieve initial foothold. May involve
            privilege escalation.
          </Card>
          <Card title="4. Maintaining Access">
            Simulate APT persistence: install backdoors, create admin accounts,
            establish C2 channel. Tests if attacker can maintain long-term
            access undetected.
          </Card>
          <Card title="5. Analysis & Reporting">
            Document all findings: vulnerabilities found, data accessed, time to
            detect. Write executive summary + technical report with CVSS scores
            and remediation recommendations.
          </Card>
          <Card title="6. Cleanup">
            Remove all tools, backdoors, and test accounts created during the
            test. Restore systems to pre-test state. Ensure no traces left.
          </Card>
        </Grid>
      </QuestionCard>

      {/* Q2 */}
      <QuestionCard
        id="u5q2"
        badge="Q2"
        badgeVariant="rep"
        marks="4 marks"
        marksVariant="m4"
        title="Differentiate between Black Box, White Box, and Grey Box penetration testing."
      >
        <Table
          headers={["Feature", "Black Box", "White Box", "Grey Box"]}
          rows={[
            [
              "Knowledge given",
              "None — tester knows nothing about internal systems",
              "Full — source code, architecture diagrams, credentials provided",
              "Partial — limited info like IP ranges, user-level credentials",
            ],
            [
              "Simulates",
              "External attacker with no insider knowledge",
              "Malicious insider or developer",
              "Attacker who has done some reconnaissance",
            ],
            [
              "Time required",
              "Longest — must discover all information",
              "Shortest — can go straight to testing",
              "Moderate",
            ],
            [
              "Coverage",
              "Limited — may miss internal vulns",
              "Most comprehensive — thorough code & logic review",
              "Good balance of depth and realism",
            ],
            ["Cost", "Most expensive", "Least expensive", "Moderate"],
            [
              "Best for",
              "External attack simulation, realistic assessment",
              "Code review, logic flaws, business logic vulnerabilities",
              "Most common in practice — balances realism and efficiency",
            ],
            [
              "Tester skill needed",
              "Highest — must find everything independently",
              "Moderate — guided by documentation",
              "High",
            ],
          ]}
        />
        <Note>
          Most modern penetration tests use a Grey Box approach: the tester is
          given enough context (IP ranges, application documentation) to be
          efficient, but not full source code access, simulating a semi-informed
          attacker — the most realistic and cost-effective scenario.
        </Note>
      </QuestionCard>

      {/* Q3 */}
      <QuestionCard
        id="u5q3"
        badge="Q3"
        badgeVariant="rep"
        marks="4 marks"
        marksVariant="m4"
        title="Explain the OWASP Top 10 web application security risks (any 5 in detail)."
      >
        <Label>
          OWASP Top 10 (2021) — Most Critical Web Application Security Risks
        </Label>
        <BodyText>
          OWASP (Open Web Application Security Project) publishes a list of the
          most critical security risks to web applications, updated periodically
          based on real-world vulnerability data.
        </BodyText>

        <Label>A01 — Broken Access Control</Label>
        <BodyText>
          The most common web vulnerability. Users can act outside their
          intended permissions. Includes: accessing other users' data by
          changing IDs in URLs, privilege escalation (acting as admin),
          accessing API endpoints without authentication.
        </BodyText>
        <BodyText>
          Prevention: Enforce server-side access control for every request. Deny
          by default. Log access failures. Invalidate sessions on logout.
        </BodyText>
        <Hr />

        <Label>A02 — Cryptographic Failures</Label>
        <BodyText>
          Sensitive data (passwords, credit cards, PII) is not properly
          protected. Failures include: storing passwords in plaintext or weak
          hash (MD5), transmitting data over HTTP (not HTTPS), using
          weak/deprecated encryption algorithms (DES, RC4), hardcoded encryption
          keys.
        </BodyText>
        <BodyText>
          Prevention: Use bcrypt/Argon2 for passwords. Enforce HTTPS everywhere.
          Use modern cipher suites (AES-256-GCM, ChaCha20). Never hardcode keys.
        </BodyText>
        <Hr />

        <Label>A03 — Injection (SQL, LDAP, NoSQL, OS Command)</Label>
        <BodyText>
          Malicious data sent to an interpreter is executed as a command. SQL
          Injection: ' OR '1'='1 bypasses login. Command Injection: ; rm -rf /
          destroys filesystem. LDAP Injection manipulates directory queries.
          Affects any system where user input is concatenated into queries.
        </BodyText>
        <BodyText>
          Prevention: Use parameterized queries/prepared statements. Input
          validation and sanitization. Least privilege for DB accounts. ORM
          frameworks.
        </BodyText>
        <Hr />

        <Label>A04 — Insecure Design</Label>
        <BodyText>
          Security risks due to missing or ineffective security controls in the
          design phase — not implementation bugs. Includes: no rate limiting on
          authentication (allows brute force), password reset flow reveals user
          existence, business logic flaws that allow price manipulation.
        </BodyText>
        <BodyText>
          Prevention: Threat modeling during design. Establish secure design
          patterns. Red team design reviews. "Security by design" culture.
        </BodyText>
        <Hr />

        <Label>A05 — Security Misconfiguration</Label>
        <BodyText>
          Default configurations are often insecure. Examples: default admin
          passwords not changed, debug mode enabled in production (reveals stack
          traces), unnecessary services running (FTP, Telnet), missing security
          headers (CSP, HSTS), S3 bucket publicly accessible, cloud metadata
          endpoints exposed.
        </BodyText>
        <BodyText>
          Prevention: Automated hardening checklists. Infrastructure-as-Code to
          enforce secure configurations. Regular security audits. Disable all
          unnecessary features.
        </BodyText>
        <Hr />

        <Label>A06 — Vulnerable and Outdated Components</Label>
        <BodyText>
          Using libraries, frameworks, and software with known vulnerabilities.
          Log4Shell (CVE-2021-44228) — a vulnerability in the Log4j library
          affected millions of Java applications. Equifax breach (2017) caused
          by unpatched Apache Struts vulnerability.
        </BodyText>
        <BodyText>
          Prevention: Use only needed components. Monitor CVE databases. Use SCA
          (Software Composition Analysis) tools (Snyk, OWASP Dependency-Check).
          Subscribe to security mailing lists.
        </BodyText>
        <Hr />

        <Label>A07 — Identification and Authentication Failures</Label>
        <BodyText>
          Weak authentication mechanisms. Includes: allowing weak passwords
          (password123), no brute force protection, session tokens in URLs,
          session not invalidated after logout, missing MFA, credential stuffing
          attacks succeeding.
        </BodyText>
        <BodyText>
          Prevention: Implement MFA. Use secure, server-side session management.
          Rate limit and lockout on failed authentication. Check passwords
          against HaveIBeenPwned database.
        </BodyText>
      </QuestionCard>

      {/* Q4 */}
      <QuestionCard
        id="u5q4"
        badge="Q4"
        badgeVariant="rep"
        marks="4 marks"
        marksVariant="m4"
        title="What is Cloud Security? Explain the Cloud Security Shared Responsibility Model."
      >
        <Label>Cloud Security Overview</Label>
        <BodyText>
          Cloud security is a set of policies, technologies, applications, and
          controls utilized to protect virtualized IP, data, applications,
          services, and the associated infrastructure of cloud computing. It
          addresses threats unique to cloud environments: data breaches,
          misconfiguration, insecure APIs, account hijacking, insider threats,
          and insufficient visibility.
        </BodyText>
        <Label>Shared Responsibility Model</Label>
        <BodyText>
          Cloud providers and customers share security responsibilities. The
          split depends on the service model (IaaS, PaaS, SaaS). The provider is
          always responsible for securing the underlying cloud infrastructure;
          the customer is always responsible for their data and access
          management.
        </BodyText>
        <Table
          headers={[
            "Security Aspect",
            "IaaS (e.g., AWS EC2)",
            "PaaS (e.g., AWS RDS)",
            "SaaS (e.g., Office 365)",
          ]}
          rows={[
            ["Physical datacenter", "Provider", "Provider", "Provider"],
            ["Hypervisor/Hardware", "Provider", "Provider", "Provider"],
            ["Operating System", "CUSTOMER", "Provider", "Provider"],
            ["Middleware/Runtime", "CUSTOMER", "Provider", "Provider"],
            ["Application code", "CUSTOMER", "CUSTOMER", "Provider"],
            [
              "Data classification & security",
              "CUSTOMER",
              "CUSTOMER",
              "CUSTOMER",
            ],
            [
              "Identity & Access Management",
              "CUSTOMER",
              "CUSTOMER",
              "CUSTOMER",
            ],
            [
              "Network controls (VPC, SG)",
              "CUSTOMER configures",
              "CUSTOMER configures",
              "Provider",
            ],
          ]}
        />
        <Note>
          The most common cause of cloud breaches is customer misconfiguration —
          not provider failure. The customer is ALWAYS responsible for their
          data, IAM, and how they configure cloud services. "Security OF the
          cloud vs. security IN the cloud."
        </Note>
        <Label>Cloud Security Best Practices</Label>
        <Grid cols={2}>
          <Card title="Identity Security">
            Enable MFA for all cloud accounts. Use IAM roles instead of access
            keys. Apply least privilege. Rotate credentials regularly. Use AWS
            Organizations/Azure AD for centralized identity management.
          </Card>
          <Card title="Data Protection">
            Encrypt data at rest (AES-256) and in transit (TLS). Use
            cloud-native KMS (Key Management Service) for key management.
            Classify data before moving to cloud. Prevent accidental public
            exposure of storage buckets.
          </Card>
          <Card title="Network Security">
            Use VPCs (Virtual Private Clouds) to isolate resources. Apply
            security groups (stateful firewall) and NACLs. Enable AWS
            GuardDuty/Azure Defender for threat detection. Use PrivateLink to
            keep traffic off public internet.
          </Card>
          <Card title="Monitoring &amp; Compliance">
            Enable cloud-native logging (AWS CloudTrail, Azure Monitor). Use
            CSPM (Cloud Security Posture Management) tools (Prisma Cloud, Wiz)
            to detect misconfigurations. Regular compliance assessments.
          </Card>
        </Grid>
      </QuestionCard>

      {/* Q5 */}
      <QuestionCard
        id="u5q5"
        badge="Q5"
        badgeVariant="rep"
        marks="4 marks"
        marksVariant="m4"
        title="Explain common tools used in network security: Nmap, Wireshark, Metasploit, Nessus."
      >
        <Grid cols={2}>
          <Card title="Nmap (Network Mapper)">
            Open-source network discovery and security auditing tool. Uses raw
            IP packets to determine: hosts up/down, open ports and services
            running, OS and version detection, firewall detection.
            <br />
            <br />
            <strong>Key scans:</strong>
            <br />
            TCP SYN scan: nmap -sS 192.168.1.0/24
            <br />
            OS detection: nmap -O target
            <br />
            Service version: nmap -sV target
            <br />
            Script scan: nmap -sC target
            <br />
            <br />
            Used by: Security admins (asset discovery), pen testers (attack
            surface mapping), attackers (reconnaissance).
          </Card>
          <Card title="Wireshark">
            World's most popular open-source packet analyzer. Captures live
            traffic or analyzes saved pcap files. Supports 3000+ protocols. GUI
            and CLI (tshark) interfaces.
            <br />
            <br />
            <strong>Key features:</strong>
            <br />
            Display filters: http.request.method == "POST"
            <br />
            Follow TCP/HTTP streams
            <br />
            Decode VoIP calls, extract files
            <br />
            Color coding by protocol
            <br />
            <br />
            Used for: Troubleshooting, protocol analysis, incident response,
            learning how protocols work, detecting cleartext credentials.
          </Card>
          <Card title="Metasploit Framework">
            The world's most widely used penetration testing framework.
            Contains: 2000+ exploit modules, payloads (shells, meterpreter),
            auxiliary modules (scanners, fuzzers), post-exploitation modules.
            <br />
            <br />
            <strong>Basic workflow:</strong>
            <br />
            1. search exploit/vulnerability
            <br />
            2. use exploit/module/path
            <br />
            3. set RHOSTS target_ip
            <br />
            4. set PAYLOAD meterpreter/reverse_tcp
            <br />
            5. exploit → meterpreter shell
            <br />
            <br />
            Used for: Pen testing, vulnerability validation, CTF competitions.
          </Card>
          <Card title="Nessus">
            Industry-leading commercial vulnerability scanner by Tenable. Scans
            for 75,000+ CVEs. Produces detailed reports with risk ratings (CVSS
            scores) and remediation guidance.
            <br />
            <br />
            <strong>What it detects:</strong>
            <br />
            Unpatched software, missing patches
            <br />
            Misconfigurations (default passwords, open services)
            <br />
            Compliance violations (PCI-DSS, CIS Benchmarks)
            <br />
            Malware, backdoors
            <br />
            <br />
            Used in: Enterprise vulnerability management programs. Regular scan
            → prioritize → patch → rescan cycle.
          </Card>
        </Grid>
        <Note>
          There are also free alternatives: OpenVAS (vulnerability scanning),
          Burp Suite Community (web app testing), OWASP ZAP (web scanner), John
          the Ripper (password cracking), Hashcat (GPU password cracking).
        </Note>
      </QuestionCard>

      {/* Q6 */}
      <QuestionCard
        id="u5q6"
        badge="Q6"
        badgeVariant="rep"
        marks="4 marks"
        marksVariant="m4"
        title="What is Security Compliance? Explain ISO 27001, PCI-DSS, and GDPR."
      >
        <Label>Security Compliance Overview</Label>
        <BodyText>
          Security compliance refers to adherence to laws, regulations,
          standards, and policies designed to protect sensitive data and ensure
          responsible security practices. Organizations must comply with
          relevant frameworks based on their industry, geography, and the type
          of data they handle.
        </BodyText>
        <Grid cols={3}>
          <Card title="ISO 27001">
            International standard for Information Security Management Systems
            (ISMS). Certification proves the organization has a systematic
            approach to managing sensitive information.
            <br />
            <br />
            <strong>Key requirements:</strong>
            <br />
            • Risk assessment and treatment
            <br />
            • Security policies and procedures
            <br />
            • Physical and environmental security
            <br />
            • Access control management
            <br />
            • Incident management
            <br />
            • Business continuity planning
            <br />
            • Supplier security assessments
            <br />
            <br />
            <strong>Applies to:</strong> Any organization that manages
            information — global standard.
          </Card>
          <Card title="PCI-DSS">
            Payment Card Industry Data Security Standard. Mandatory for any
            organization that processes, stores, or transmits credit card data
            (Visa, Mastercard, AmEx).
            <br />
            <br />
            <strong>12 Requirements (summarized):</strong>
            <br />
            1. Install and maintain firewalls
            <br />
            2. No vendor defaults
            <br />
            3. Protect stored cardholder data
            <br />
            4. Encrypt data in transit
            <br />
            5. Use antivirus
            <br />
            6. Develop secure systems
            <br />
            7. Restrict access on need-to-know
            <br />
            8. Unique IDs for each user
            <br />
            9. Restrict physical access
            <br />
            10. Monitor all access to network resources
            <br />
            11. Regularly test security systems
            <br />
            12. Maintain security policy
          </Card>
          <Card title="GDPR">
            General Data Protection Regulation (EU, 2018). Protects personal
            data of EU citizens. Applies to any organization processing EU
            citizen data regardless of where the organization is located.
            <br />
            <br />
            <strong>Key principles:</strong>
            <br />
            • Lawful, fair, transparent processing
            <br />
            • Purpose limitation
            <br />
            • Data minimization
            <br />
            • Accuracy of data
            <br />
            • Storage limitation
            <br />
            • Integrity and confidentiality
            <br />
            <br />
            <strong>User rights:</strong> Right to access, rectify, erase
            ("right to be forgotten"), data portability, object to processing.
            <br />
            <br />
            <strong>Penalties:</strong> Up to €20M or 4% of global annual
            revenue — whichever is higher.
          </Card>
        </Grid>
      </QuestionCard>

      <SectionLabel>Part B — New K-Scheme questions</SectionLabel>

      {/* NQ1 */}
      <QuestionCard
        id="u5nq1"
        badge="NQ1"
        badgeVariant="new"
        marks="4 marks"
        marksVariant="m4"
        title="What is Social Engineering? Explain the types with examples. How can organizations defend against it?"
      >
        <Label>Social Engineering Definition</Label>
        <BodyText>
          Social engineering is the art of manipulating people into divulging
          confidential information or performing actions that compromise
          security. Rather than hacking systems, attackers hack the human mind —
          exploiting psychological biases like trust, authority, urgency, fear,
          and curiosity. Considered the most effective attack vector as it
          bypasses technical defenses.
        </BodyText>
        <Label>Types of Social Engineering</Label>
        <Grid cols={2}>
          <Card title="Phishing">
            Mass emails impersonating legitimate entities. Pretexting phishing
            ("your account will be suspended"), spear phishing (targeted,
            personalized), whaling (targeting executives), vishing
            (voice/phone), smishing (SMS). Example: Fake bank email → fake login
            page → steals credentials.
          </Card>
          <Card title="Pretexting">
            Creating a fabricated scenario to manipulate victims. Attacker
            builds trust by claiming to be IT support, auditor, vendor, or law
            enforcement. Example: "Hi, I'm from IT. I need your password to fix
            the VPN issue before your presentation."
          </Card>
          <Card title="Baiting">
            Leaving infected USB drives in parking lots labeled
            "Salary_List_2024.xlsx". Curiosity compels victims to plug them in —
            autorun installs malware. Online baiting: free movie download site
            with malware.
          </Card>
          <Card title="Tailgating / Piggybacking">
            Physically following an authorized person into a restricted area by
            taking advantage of courtesy (holding the door open). No badge scan
            performed. Used to bypass physical access controls.
          </Card>
          <Card title="Quid Pro Quo">
            Attacker offers a service (free IT help, gift card) in exchange for
            information or access. "I'll fix your computer remotely — just give
            me your username and password."
          </Card>
          <Card title="Watering Hole">
            Attacker compromises a website frequently visited by the target
            group (industry forum, news site). All visitors to that site get
            infected. Targeted at specific organizations by infecting sites
            their employees use.
          </Card>
        </Grid>
        <Label>Defense Against Social Engineering</Label>
        <Grid cols={2}>
          <Card title="Security Awareness Training">
            Regular training programs teaching employees to recognize social
            engineering attempts. Simulated phishing campaigns to test and
            train. Cover common scenarios, red flags, and reporting procedures.
          </Card>
          <Card title="Verification Procedures">
            Never grant access or information based on a phone call or email
            alone. Call back the requester at a known number. Verify identity
            through official channels before action. "Trust but verify."
          </Card>
          <Card title="Least Privilege &amp; Need-to-Know">
            Even if an employee is manipulated, limiting their access limits the
            damage. No single employee should have access to everything an
            attacker wants.
          </Card>
          <Card title="Physical Security">
            Enforce badge-in policies strictly. Visitor management systems. No
            tailgating — "Sorry, please use your own badge." Secure shredding of
            documents.
          </Card>
        </Grid>
        <Note>
          The best technical security can be defeated by one well-crafted phone
          call. "The weakest link in the security chain is the human element." —
          Kevin Mitnick.
        </Note>
      </QuestionCard>

      {/* NQ2 */}
      <QuestionCard
        id="u5nq2"
        badge="NQ2"
        badgeVariant="new"
        marks="4 marks"
        marksVariant="m4"
        title="Explain Blockchain technology and its applications in cybersecurity."
      >
        <Label>Blockchain Overview</Label>
        <BodyText>
          Blockchain is a distributed, decentralized, immutable ledger that
          records transactions across a peer-to-peer network. Data is stored in
          blocks, where each block contains a cryptographic hash of the previous
          block, forming an unbreakable chain. No single point of control —
          consensus mechanisms (PoW, PoS, PBFT) validate transactions without a
          trusted central authority.
        </BodyText>
        <Label>Core Security Properties of Blockchain</Label>
        <Grid cols={3}>
          <Card title="Immutability">
            Once data is written to the blockchain, it cannot be altered without
            recomputing all subsequent blocks and gaining 51% of network hash
            power — computationally infeasible for public blockchains.
          </Card>
          <Card title="Decentralization">
            No single server to hack. Attacker must compromise majority of nodes
            simultaneously. Eliminates single point of failure.
          </Card>
          <Card title="Transparency (in public chains)">
            All transactions are publicly visible and auditable. Anyone can
            verify the integrity of the ledger. Private/permissioned blockchains
            restrict visibility.
          </Card>
          <Card title="Cryptographic Security">
            Each block contains: SHA-256 hash of previous block, Merkle root of
            all transactions, timestamp, nonce. Transactions signed with ECDSA
            digital signatures — only private key holder can initiate
            transactions.
          </Card>
          <Card title="Consensus">
            Network agrees on valid state without trusting any single party.
            Proof of Work (Bitcoin), Proof of Stake (Ethereum), PBFT
            (Hyperledger). Prevents double-spending and fraudulent transactions.
          </Card>
          <Card title="Smart Contracts">
            Self-executing code stored on blockchain. Executes automatically
            when conditions are met. Cannot be altered once deployed. Eliminates
            need for trusted intermediaries.
          </Card>
        </Grid>
        <Label>Blockchain Applications in Cybersecurity</Label>
        <Grid cols={2}>
          <Card title="PKI &amp; Certificate Management">
            Traditional PKI relies on centralized CAs that can be compromised.
            Blockchain-based PKI eliminates rogue CA problem — certificates
            stored on immutable ledger, transparent to all. Any unauthorized
            certificate visible immediately.
          </Card>
          <Card title="Identity &amp; Access Management">
            Self-sovereign identity (SSI) — users control their own digital
            identity stored on blockchain. No central identity provider to hack.
            Reduces password database breaches. Projects: uPort, Sovrin, W3C DID
            standard.
          </Card>
          <Card title="Secure Logging &amp; Audit Trails">
            Audit logs stored on blockchain cannot be tampered with or deleted
            by administrators. Critical for forensics and compliance — proves
            log integrity in court. Insider threat protection: security team
            cannot manipulate logs.
          </Card>
          <Card title="IoT Security">
            IoT devices registered on blockchain with unique identities. Device
            firmware updates authenticated via blockchain before installation.
            Prevents malicious firmware updates. Tracks device provenance and
            history.
          </Card>
          <Card title="Supply Chain Security">
            Track software components and hardware from manufacture through
            delivery. Verify authenticity of components. Detect counterfeit
            hardware before deployment in critical systems.
          </Card>
          <Card title="Threat Intelligence Sharing">
            Blockchain enables organizations to securely share threat
            intelligence (IOCs, TTPs) without revealing sensitive business
            information. Token-based incentives for sharing. Tamper-proof
            attribution of threat intelligence.
          </Card>
        </Grid>
        <Note>
          Blockchain is NOT a silver bullet for all security problems. It is
          suitable when you need immutable records, decentralized trust, or
          transparent auditability. Not needed when a trusted central authority
          already works well (use a good database instead).
        </Note>
      </QuestionCard>
    </div>
  );
}
