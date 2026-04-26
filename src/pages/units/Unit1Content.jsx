/**
 * src/pages/units/Unit1Content.jsx
 * Unit I — Complete Solutions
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

export default function Unit1Content() {
  return (
    <div>
      <SectionLabel>Part A — Repeated questions (frequently asked in past papers)</SectionLabel>

      {/* Q1 */}
      <QuestionCard
        id="q1"
        badge="Q1"
        badgeVariant="rep"
        marks="2 marks"
        marksVariant="m2"
        title="Define the term Cryptography. (Also: Cryptanalysis / Cryptology)"
      >
        <Label>Definitions</Label>
        <Grid cols={2}>
          <Card title="Cryptography">
            The art or science encompassing the principles and methods of transforming a plaintext message into one that is unintelligible (ciphertext), and then retransforming it back to its original form using keys and ciphers.
          </Card>
          <Card title="Cryptanalysis">
            The study of methods for obtaining the meaning of encrypted information without access to the secret key. It is the science of breaking codes and ciphers.
          </Card>
          <Card title="Cryptology">
            The broader science that includes both Cryptography (designing secure systems) and Cryptanalysis (breaking them). Cryptology = Cryptography + Cryptanalysis.
          </Card>
          <Card title="Key terms">
            Plaintext: original message. Ciphertext: encrypted message. Cipher: algorithm for transformation. Encipher: convert plain → cipher. Decipher: convert cipher → plain.
          </Card>
        </Grid>
      </QuestionCard>

      {/* Q2 */}
      <QuestionCard
        id="q2"
        badge="Q2"
        badgeVariant="rep"
        marks="2 marks"
        marksVariant="m2"
        title="Give examples of Active and Passive Attacks (two each)."
      >
        <Table
          headers={["Passive Attacks — only observe/monitor", "Active Attacks — modify or disrupt"]}
          rows={[
            [
              "1. Release of message contents — Attacker eavesdrops on a telephone call, email, or file transfer to read sensitive data. No data is modified.",
              "1. Masquerade — An attacker impersonates a legitimate user (e.g., pretends to be a bank server) to gain unauthorized access or privileges."
            ],
            [
              "2. Traffic analysis — Even if messages are encrypted, attacker observes the pattern, frequency, and length of communications to infer useful information.",
              "2. Denial of Service (DoS) — Attacker floods a server with SYN packets so it cannot respond to legitimate users, effectively shutting down the service."
            ]
          ]}
        />
        <BodyText className="mt-2">
          Other active attack examples: Replay attack (re-sending captured valid packets) and Modification of message (altering data in transit).
        </BodyText>
      </QuestionCard>

      {/* Q3 */}
      <QuestionCard
        id="q3"
        badge="Q3"
        badgeVariant="rep"
        marks="2–4 marks"
        marksVariant="m4"
        title="List any four virus categories / Define virus and describe the phases of virus."
      >
        <Label>Definition</Label>
        <BodyText>
          A virus is a block of code that inserts copies of itself into other programs. It needs a host program to execute, carries a payload, and spreads by infecting files. A virus cannot run independently.
        </BodyText>
        <Hr />
        <Label>Four phases of a virus lifecycle</Label>
        <Step n={1}>
          <strong>Dormant phase:</strong> The virus is idle, waiting for a trigger event (a specific date, a file presence, disk capacity limit) before activating.
        </Step>
        <Step n={2}>
          <strong>Propagation phase:</strong> The virus places an identical copy of itself into other programs or disk areas. Each infected program contains a clone that will itself enter propagation.
        </Step>
        <Step n={3}>
          <strong>Triggering phase:</strong> The virus is activated by the predetermined event to perform its intended function (displaying a message, deleting files, etc.).
        </Step>
        <Step n={4}>
          <strong>Execution phase:</strong> The actual payload is performed — may range from harmless (screen message) to destructive (wiping programs and data files).
        </Step>
        <Hr />
        <Label>Types / Categories of viruses</Label>
        <Grid cols={2}>
          <Card title="Parasitic virus">
            Attaches to executable files; replicates when infected program runs by finding other executables.
          </Card>
          <Card title="Memory-resident virus">
            Lodges in main memory as part of a resident system program; infects every program that executes.
          </Card>
          <Card title="Boot sector virus">
            Infects the master boot record; spreads when the system is booted from an infected disk.
          </Card>
          <Card title="Stealth virus">
            Explicitly designed to hide itself from detection by antivirus software.
          </Card>
          <Card title="Polymorphic virus">
            Mutates with every infection, making signature-based detection impossible.
          </Card>
          <Card title="Metamorphic virus">
            Rewrites itself completely at each iteration, increasing difficulty of detection and may change behavior.
          </Card>
        </Grid>
      </QuestionCard>

      {/* Q4 */}
      <QuestionCard
        id="q4"
        badge="Q4"
        badgeVariant="rep"
        marks="2 marks"
        marksVariant="m2"
        title="Define computer security and state its need."
      >
        <Label>Definition</Label>
        <BodyText>
          Computer security is the protection of computing systems and the data they store or access. It is the science and study of methods to protect data from unauthorized disclosure and modification. It encompasses hardware, software, storage media, data and people within an organization's computing infrastructure.
        </BodyText>
        <Hr />
        <Label>Need for computer security</Label>
        <Step n={1}>
          To maintain <strong>Confidentiality</strong> — prevent unauthorized persons from reading sensitive information whether stored or in transit.
        </Step>
        <Step n={2}>
          To ensure <strong>Integrity</strong> — guarantee data is not changed or corrupted accidentally or maliciously.
        </Step>
        <Step n={3}>
          To provide <strong>Availability</strong> — ensure authorized users can access data and systems when needed.
        </Step>
        <Step n={4}>
          To establish <strong>Non-repudiation</strong> — neither sender nor receiver can deny having sent or received a message.
        </Step>
        <Step n={5}>
          To enable safe operation of applications and protect the technology assets of the organization against attackers, viruses, and unauthorized access.
        </Step>
      </QuestionCard>

      {/* Q5 */}
      <QuestionCard
        id="q5"
        badge="Q5"
        badgeVariant="rep"
        marks="4 marks"
        marksVariant="m4"
        title="Explain the basic principles of information security (CIA model)."
      >
        <BodyText className="mb-2">
          The CIA triad is the core requirement of information security, covering three fundamental goals:
        </BodyText>
        <Grid cols={2}>
          <Card title="Confidentiality">
            Limiting information access to authorized users and preventing disclosure to unauthorized ones. Achieved through user authentication (IDs and passwords), access controls, and encryption. Applies to both stored data and data in transit.
          </Card>
          <Card title="Integrity">
            Ensures information is not altered without detection — whether by accident or malicious activity. Includes data integrity (data not changed inappropriately) and origin integrity (data truly came from its stated source).
          </Card>
          <Card title="Availability">
            Ensures authorized users are not prevented from accessing information when needed. A system is available if it responds in a timely manner, can be used easily, supports concurrent access, follows fault tolerance, and allocates resources fairly.
          </Card>
          <Card title="Non-repudiation">
            Prevents sender or receiver from denying a transmitted message. Non-repudiation of origin proves data was sent; non-repudiation of delivery proves data was received. Achieved using digital signatures.
          </Card>
          <Card title="Authentication">
            Verifying the identity of users, systems, or messages. Underpins confidentiality — user-IDs and passwords uniquely identify users before granting access.
          </Card>
          <Card title="Accountability">
            Every action can be traced back to a specific entity. Ensures users are responsible for their actions through logging, auditing and monitoring.
          </Card>
        </Grid>
      </QuestionCard>

      {/* Q6 */}
      <QuestionCard
        id="q6"
        badge="Q6"
        badgeVariant="rep"
        marks="6 marks"
        marksVariant="m6"
        title="Explain the following attacks with an example: (i) Sniffing (ii) Spoofing (iii) Phishing"
      >
        <Label>i. Sniffing</Label>
        <BodyText>
          Packet sniffing (network sniffing) involves capturing, decoding, and inspecting network packets on a TCP/IP network. Tools like Wireshark, Ettercap, or NetworkMiner are used.
        </BodyText>
        <div className="mt-2">
          <Step n="H">
            How it works: The attacker sets the NIC (Network Interface Card) to <strong>promiscuous mode</strong>, causing it to capture all packets on the network — not just those addressed to it. ARP cache poisoning can also divert packets to the attacker.
          </Step>
          <Step n="E">
            Example: A hacker on a coffee shop Wi-Fi uses Wireshark to capture login credentials being transmitted in plain text by a user accessing a non-HTTPS website.
          </Step>
          <Step n="P">
            Prevention: Use IPSec encryption, anti-sniffing tools, or disable promiscuous mode on network interfaces.
          </Step>
        </div>
        <Hr />
        <Label>ii. Spoofing</Label>
        <BodyText>
          Spoofing is the act of sending falsified messages to disguise the attacker's identity or impersonate a legitimate system.
        </BodyText>
        <Grid cols={2} className="mt-2">
          <Card title="ARP Spoofing">
            Attacker sends forged ARP messages over a LAN, linking their MAC address to a legitimate IP address. All traffic meant for that IP is routed to the attacker, enabling man-in-the-middle attacks.
          </Card>
          <Card title="IP Spoofing">
            Attacker forges the source IP address in packet headers to impersonate a trusted host. Used to hijack sessions or conceal identity. Prevention: use source address authentication and cryptographic session protocols.
          </Card>
        </Grid>
        <BodyText className="mt-2">
          Example: An attacker on the same LAN sends a forged ARP reply claiming "IP 192.168.1.1 is at MAC AA:BB:CC" (attacker's MAC). The router's ARP table is poisoned and all traffic passes through the attacker before reaching the real destination.
        </BodyText>
        <Hr />
        <Label>iii. Phishing</Label>
        <BodyText>
          Phishing is a social engineering attack in which an attacker masquerades as a trustworthy entity to trick users into revealing sensitive information like passwords, credit card numbers, or OTPs.
        </BodyText>
        <div className="mt-2">
          <Step n="H">
            How it works: The attacker sends an email or SMS appearing to come from a legitimate organization, with a link to a fake website that looks identical to the real one. When the user enters credentials, they are captured by the attacker.
          </Step>
          <Step n="E">
            Example: User receives an email — "Your SBI account has been locked. Click here to verify." The link opens a fake SBI login page. User enters username and password which are immediately sent to the attacker.
          </Step>
          <Step n="P">
            Prevention: Use spam filters, verify URLs before clicking, enable multi-factor authentication, train users to recognize phishing indicators.
          </Step>
        </div>
      </QuestionCard>

      {/* Q7 */}
      <QuestionCard
        id="q7"
        badge="Q7"
        badgeVariant="rep"
        marks="2 marks"
        marksVariant="m2"
        title="Define following terms: (i) Confidentiality (ii) Accountability"
      >
        <Grid cols={2} className="mt-2">
          <Card title="Confidentiality">
            Refers to limiting information access and disclosure to authorized users, and preventing access by or disclosure to unauthorized ones. Sensitive information is kept secret from individuals not authorized to see it. Applies to both data storage and data transmission.
          </Card>
          <Card title="Accountability">
            The security goal that ensures every action performed on a system can be traced back to a specific individual or entity. Achieved through audit logs, monitoring, and user identification. It holds users responsible for their actions and deters unauthorized activity.
          </Card>
        </Grid>
      </QuestionCard>

      {/* Q8 */}
      <QuestionCard
        id="q8"
        badge="Q8"
        badgeVariant="rep"
        marks="6 marks"
        marksVariant="m6"
        title="State the criteria for information classification. Explain information classification."
      >
        <Label>Why information classification is needed</Label>
        <BodyText>
          Not all information has the same level of importance. Some data is strategically valuable, some is legally protected, and some is trade secret. Classification prevents unauthorized disclosure, ensures confidentiality, and helps organizations prioritize security investments.
        </BodyText>
        <Hr />
        <Label>Criteria for information classification (4 criteria)</Label>
        <Grid cols={2}>
          <Card title="1. Value">
            The most commonly used criteria in the private sector. If the information is valuable to an organization (e.g., trade secrets, financial records), it must be classified at a higher level.
          </Card>
          <Card title="2. Age">
            Classification level may be lowered over time if the information's value decreases. For example, a product launch plan loses sensitivity after the product is released.
          </Card>
          <Card title="3. Useful Life">
            If information has been superseded by newer information (e.g., an old policy document replaced by a new one), its classification can often be reduced.
          </Card>
          <Card title="4. Personal Association">
            If the information is personally associated with a specific individual or is addressed by a privacy law (e.g., Aadhaar data, medical records), it must be classified to comply with legal requirements.
          </Card>
        </Grid>
        <Hr />
        <Label>Common classification levels</Label>
        <Table
          headers={["Level", "Description", "Example"]}
          rows={[
            ["Top Secret / Restricted", "Highest level; unauthorized disclosure causes severe damage", "Defense plans, encryption keys"],
            ["Confidential", "Unauthorized disclosure causes significant harm", "Employee salary data, business strategy"],
            ["Internal", "For internal use; not for public distribution", "Internal policies, procedure documents"],
            ["Public", "No restriction; safe for public release", "Marketing brochures, press releases"]
          ]}
        />
      </QuestionCard>

      {/* Q9 */}
      <QuestionCard
        id="q9"
        badge="Q9"
        badgeVariant="rep"
        marks="2 marks"
        marksVariant="m2"
        title="Differentiate between viruses and worms (any two points)."
      >
        <Table
          headers={["Basis", "Virus", "Worm"]}
          rows={[
            [
              "Dependency",
              "Cannot run independently. Needs a host program to execute and spread.",
              "Can run by itself as a self-contained program. Does not need a host program."
            ],
            [
              "Spread mechanism",
              "Spreads by attaching to files. Requires the user to run the infected program or open the infected file.",
              "Spreads automatically across networks. No user action required — it searches for and infects other machines on its own."
            ],
            [
              "User assistance",
              "Until user activates the file, virus is unable to perform any activity.",
              "At no time does a worm need user assistance to operate its programming."
            ],
            [
              "Target",
              "Alters or infects existing executable files or system files.",
              "Installs copies of itself on other machines using network connections (e-mail, remote execution, remote login)."
            ]
          ]}
        />
      </QuestionCard>

      {/* Q10 */}
      <QuestionCard
        id="q10"
        badge="Q10"
        badgeVariant="rep"
        marks="4 marks"
        marksVariant="m4"
        title="Establish relationship between threat, vulnerability, and risks with suitable example."
      >
        <BodyText className="mb-2">
          The three concepts are interconnected. The formula is: <strong>Risk = Asset + Threat + Vulnerability</strong>
        </BodyText>
        <Grid cols={2}>
          <Card title="Asset">
            People, property, and information that need to be protected. Examples: employee records, software code, servers, customer data.
          </Card>
          <Card title="Threat">
            Anything that can exploit a vulnerability to obtain, damage, or destroy an asset. Examples: hackers, malware, natural disasters, disgruntled employees.
          </Card>
          <Card title="Vulnerability">
            A security flaw or weakness in a system that allows a threat to be successful. Examples: unpatched software, weak passwords, open ports.
          </Card>
          <Card title="Risk">
            The potential for loss as a result of a threat exploiting a vulnerability. Risk = intersection of assets, threats, and vulnerabilities. Controlled by safeguards.
          </Card>
        </Grid>
        <Hr />
        <Label>Step-by-step example</Label>
        <Step n={1}>
          <strong>Asset:</strong> A company's database of customer credit card numbers (valuable information asset).
        </Step>
        <Step n={2}>
          <strong>Vulnerability:</strong> The web application has an unpatched SQL injection flaw (security weakness).
        </Step>
        <Step n={3}>
          <strong>Threat:</strong> A cybercriminal aware of this vulnerability attempts to exploit it using a SQL injection attack.
        </Step>
        <Step n={4}>
          <strong>Risk:</strong> The potential that the attacker successfully steals the credit card data. If the vulnerability is patched (safeguard applied), the threat still exists but risk is greatly reduced.
        </Step>
        <BodyText className="mt-2">
          Key insight: Threats may exist, but if there are no vulnerabilities then there is little/no risk. Similarly, a vulnerability with no threat also carries minimal risk. Control = action that removes or reduces a vulnerability.
        </BodyText>
      </QuestionCard>

      <SectionLabel>Part B — New K-Scheme practice questions (high risk for upcoming exams)</SectionLabel>

      {/* NQ1 */}
      <QuestionCard
        id="nq1"
        badge="NQ1"
        badgeVariant="new"
        marks="4 marks"
        marksVariant="m4"
        title="Define and explain: (i) Adware (ii) Ransomware (iii) Rootkits (iv) Keyloggers"
      >
        <Grid cols={2} className="mt-2">
          <Card title="Adware">
            Software that automatically displays or downloads unwanted advertising material. Often bundled with free software. Can slow down system performance and track browsing habits. Example: browser toolbars that show pop-up ads.
          </Card>
          <Card title="Ransomware">
            Malware that encrypts the victim's files and demands a ransom payment for the decryption key. Example: WannaCry (2017) encrypted files on hundreds of thousands of computers, demanding Bitcoin payment. Prevention: Regular backups, email filtering.
          </Card>
          <Card title="Rootkit">
            A set of software tools that gives unauthorized users privileged (root-level) access to a system while hiding its presence. Difficult to detect as it modifies OS functions. Can be used to maintain persistent access, log keystrokes, or launch further attacks.
          </Card>
          <Card title="Keylogger">
            Software (or hardware) that records every keystroke made by a user without their knowledge. Captured data (passwords, credit card numbers, personal messages) is sent to the attacker. Example: A Trojan installs a keylogger that captures banking credentials as the user types them.
          </Card>
        </Grid>
      </QuestionCard>

      {/* NQ2 */}
      <QuestionCard
        id="nq2"
        badge="NQ2"
        badgeVariant="new"
        marks="6 marks"
        marksVariant="m6"
        title="Explain with examples: (i) Masquerade (ii) Replay Attack (iii) Man-in-the-Middle (iv) TCP/IP Hacking"
      >
        <Grid cols={2} className="mt-2">
          <Card title="Masquerade">
            An active attack where one entity pretends to be a different (trusted) entity. Authentication sequences can be captured and replayed to impersonate an authorized entity with higher privileges. Example: Attacker captures a login token and reuses it to access the system as the admin user.
          </Card>
          <Card title="Replay Attack">
            Passive capture of a valid data unit (e.g., an authentication message) and its retransmission later to produce an unauthorized effect. Example: Attacker captures a bank's authentication packet and replays it later to gain access to the account.
          </Card>
          <Card title="Man-in-the-Middle (MITM)">
            Attacker intercepts and possibly modifies messages between two communicating parties without either party knowing. Example: Mallory intercepts Alice's public key, substitutes her own, then passes forged messages between Alice and Bob while reading both sides of the conversation.
          </Card>
          <Card title="TCP/IP Hacking">
            Exploiting weaknesses in TCP/IP protocols to hijack or disrupt communication. Includes SYN flooding (sending spoofed SYN packets to exhaust a server's connection queue) and IP hijacking. Example: SYN flood fills the server's pending connection buffer until no new connections are possible.
          </Card>
        </Grid>
      </QuestionCard>

      {/* NQ3 */}
      <QuestionCard
        id="nq3"
        badge="NQ3"
        badgeVariant="new"
        marks="4 marks"
        marksVariant="m4"
        title="Explain OS updates: Differentiate between HotFix, Patch, and Service Pack."
      >
        <Table
          headers={["Feature", "HotFix", "Patch", "Service Pack"]}
          rows={[
            ["Definition", "A single, cumulative package addressing one specific bug or vulnerability.", "A targeted fix for specific bugs, security flaws, or features.", "A large bundled update including all previously released patches and hotfixes."],
            ["Scope", "Very narrow — one issue", "Narrow to moderate", "Broad — comprehensive"],
            ["Timing", "Released urgently for critical vulnerabilities", "Released on a regular schedule", "Released periodically as a milestone"],
            ["Example", "Emergency Microsoft patch for a zero-day exploit", "Security patch fixing a browser vulnerability", "Windows Service Pack 3 rolling up all patches"]
          ]}
        />
        <BodyText className="mt-2">
          To keep Windows secure: install latest security patches and service packs. OS security is the process of ensuring OS integrity, confidentiality and availability against threats, viruses, and remote hacker intrusions.
        </BodyText>
      </QuestionCard>

      {/* NQ4 */}
      <QuestionCard
        id="nq4"
        badge="NQ4"
        badgeVariant="new"
        marks="4 marks"
        marksVariant="m4"
        title="Explain Social Engineering attack. List its types and describe how it can be prevented."
      >
        <Label>Definition</Label>
        <BodyText>
          Social engineering is the psychological manipulation of people into performing actions or divulging confidential information. Rather than exploiting technical vulnerabilities, it exploits human weaknesses — trust, fear, urgency, or helpfulness.
        </BodyText>
        <Hr />
        <Label>Types of social engineering attacks</Label>
        <Grid cols={2}>
          <Card title="Phishing">
            Deceptive emails/messages directing users to fake sites to steal credentials. Spear phishing targets specific individuals; Vishing uses voice calls.
          </Card>
          <Card title="Pretexting">
            Attacker fabricates a scenario (pretext) to extract information. Example: "I'm from IT support, I need your password to fix your account."
          </Card>
          <Card title="Baiting">
            Leaving infected USB drives in public places. Curious employees plug them in, installing malware automatically.
          </Card>
          <Card title="Tailgating / Piggybacking">
            Unauthorized person follows an authorized person into a restricted area without using their own credentials.
          </Card>
        </Grid>
        <Hr />
        <Label>Prevention</Label>
        <Step n={1}>
          Conduct regular security awareness training for all employees.
        </Step>
        <Step n={2}>
          Establish strict information-sharing policies — never share passwords over phone or email.
        </Step>
        <Step n={3}>
          Verify identity before providing any information or access — use call-back verification procedures.
        </Step>
        <Step n={4}>
          Use multi-factor authentication so stolen credentials alone cannot grant access.
        </Step>
      </QuestionCard>

      {/* NQ5 */}
      <QuestionCard
        id="nq5"
        badge="NQ5"
        badgeVariant="new"
        marks="4 marks"
        marksVariant="m4"
        title="Explain Backdoors and Trapdoors in computer security. How are they different from normal vulnerabilities?"
      >
        <Grid cols={2} className="mt-2">
          <Card title="Trapdoor">
            A secret, undocumented entry point into a program, used to grant access without normal authentication. Installed by developers for debugging/testing. Can be exploited if discovered. Example: A compiler could generate a trapdoor allowing the compiler author to access any system running programs built with it.
          </Card>
          <Card title="Backdoor">
            An unauthorized, hidden mechanism that allows bypassing of normal authentication. May be installed by malware (Trojan horses) or deliberately embedded by attackers who have previously compromised a system to maintain persistent access.
          </Card>
        </Grid>
        <Hr />
        <Label>How they differ from normal vulnerabilities</Label>
        <Table
          headers={["Feature", "Normal vulnerability", "Backdoor / Trapdoor"]}
          rows={[
            ["Intentionality", "Usually unintentional — coding errors, design flaws", "Often intentionally placed (by developer or attacker)"],
            ["Documentation", "May become known and patched through CVE disclosures", "Secret and undocumented by design; hard to find"],
            ["Trigger", "Triggered by specific inputs or conditions", "Triggered by a special sequence, user ID, or unlikely event"],
            ["Detection", "OS controls and code review may catch it", "Difficult — requires source code audit"]
          ]}
        />
      </QuestionCard>

    </div>
  );
}
