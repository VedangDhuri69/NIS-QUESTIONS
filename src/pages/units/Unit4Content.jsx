import React from 'react';
import {
  SectionLabel,
  QuestionCard,
  Label,
  BodyText,
  Grid,
  Card,
  Step,
  Bullet,
  Note,
  Table,
} from "../../components/unit/UnitPrimitives.jsx";

const Unit4Content = () => {
  return (
    <div>
      

      <SectionLabel>Part A — Repeated questions (high priority)</SectionLabel>

      {/* Q26 */}
      <QuestionCard
        id="q26"
        badge="Q26"
        title="State the two types of firewall with its use / Define firewall and enlist types / State any two policies of the firewall."
        marks={2}
        badgeVariant="rep"
      >
        <Label>Definition</Label>
        <BodyText>
          A firewall is a hardware or software system placed between an internal private network and an external public network (Internet) to control and filter network traffic based on a defined set of security rules. It protects the internal network from unauthorized access, attacks, and malicious traffic.
        </BodyText>
        
        <Label>Types of firewall</Label>
        <Grid cols={3}>
          <Card title="1. Packet Filtering Firewall">
            Works at the network layer. Inspects each packet's source/destination IP address and port number. Fast and low cost but limited — cannot inspect application-layer data.
          </Card>
          <Card title="2. Application Level Gateway (Proxy)">
            Works at the application layer. Filters packets based on specific application protocols (HTTP, FTP, SMTP). High security but slower due to processing overhead.
          </Card>
          <Card title="3. Circuit Level Gateway">
            Works at the session layer. Monitors TCP handshaking to verify session legitimacy. Hides internal network topology but does not filter individual packets.
          </Card>
        </Grid>

        <Label>Two firewall policies</Label>
        <Grid cols={2}>
          <Card title="Permissive policy">
            Allow all packets by default, except those that are explicitly forbidden (blacklist approach). More flexible but less secure.
          </Card>
          <Card title="Restrictive policy">
            Drop all packets by default, except those that are explicitly permitted (whitelist approach). More secure but requires careful configuration.
          </Card>
        </Grid>
      </QuestionCard>

      {/* Q27 */}
      <QuestionCard
        id="q27"
        badge="Q27"
        title="State the use of packet filters. Explain its operation."
        marks={4}
        badgeVariant="rep"
      >
        <Label>What is packet filtering?</Label>
        <BodyText>
          A packet filtering firewall (also called a screening router) works at the network layer of the OSI model (IP layer of TCP/IP). It is usually part of a router. It examines each incoming and outgoing packet individually and applies a set of rules to decide whether to forward or discard the packet.
        </BodyText>
        
        <Label>What packet filters examine</Label>
        <Grid cols={2}>
          <Card title="Source IP address">Where the packet originated from.</Card>
          <Card title="Destination IP address">Where the packet is trying to go.</Card>
          <Card title="Source and destination port">Which service/application (e.g., port 80 = HTTP, port 25 = SMTP, port 21 = FTP).</Card>
          <Card title="Protocol type">Whether the packet is TCP, UDP, or ICMP.</Card>
          <Card title="TCP ACK flag">Whether the packet is a response to an earlier outgoing connection (state evaluation).</Card>
          <Card title="Interface">Which network interface the packet arrived on.</Card>
        </Grid>

        <Label>How packet filtering works (step by step)</Label>
        
          <Step n={1}>Administrator defines a set of rules (ACL — Access Control List) specifying which packets to allow or deny.</Step>
          <Step n={2}>When a packet arrives, the screening router extracts header information: source/destination IP, port, protocol, ACK flag.</Step>
          <Step n={3}>The router applies rules sequentially (top to bottom) until the packet matches a rule.</Step>
          <Step n={4}>If a matching ALLOW rule is found — the packet is forwarded to its destination. If a matching DENY rule is found — the packet is silently dropped (or a rejection message is sent to originator).</Step>
          <Step n={5}>If no rule matches — a default rule applies (usually DENY ALL for a restrictive policy).</Step>
        

        <Label>Advantages and disadvantages</Label>
        <Grid cols={2}>
          <Card title="Advantages">
            Low cost. Very low impact on network performance. Normally transparent to users. Supported by most routers.
          </Card>
          <Card title="Disadvantages">
            Cannot inspect application-layer data. Cannot hide internal network topology. Cannot support all Internet applications. Very limited auditing capability.
          </Card>
        </Grid>
        
        <Note>Attacks on packet filters: IP address spoofing (forging source IP), Source routing attacks (attacker specifies packet route), Tiny fragment attacks (splitting TCP header across tiny fragments to confuse the filter).</Note>
      </QuestionCard>

      {/* Q28 */}
      <QuestionCard
        id="q28"
        badge="Q28"
        title="State the working principle of Application Gateways. Describe Circuit Gateway operation."
        marks={4}
        badgeVariant="rep"
      >
        <Label>Application Level Gateway (Proxy Firewall)</Label>
        <BodyText>
          Application level gateways (also called proxies) work at the application layer of the OSI model. They act as intermediaries — the client sends a request to the gateway, and the gateway forwards it to the actual server. All incoming and outgoing traffic passes through the proxy, which inspects it at the application level.
        </BodyText>
        
        <Label>Working principle of Application Gateway</Label>
        
          <Step n={1}>A user on the internal network requests a service (e.g., HTTP web page). The request goes to the application gateway, not directly to the internet server.</Step>
          <Step n={2}>The gateway checks the request against the security policy — verifying the user's identity, the destination, and the type of request (e.g., HTTP GET/POST commands are allowed; PUT may be blocked).</Step>
          <Step n={3}>If permitted, the gateway forwards the request to the external server on behalf of the internal user.</Step>
          <Step n={4}>The server responds to the gateway. The gateway inspects the response, then forwards it to the internal user. The external server never directly communicates with the internal client — the gateway hides the internal network topology.</Step>
        
        
        <Grid cols={2}>
          <Card title="Advantages">
            High security — can inspect and filter application-specific commands (e.g., block FTP PUT). Hides internal network topology. Supports user-level authentication. Detailed logging of all activity.
          </Card>
          <Card title="Disadvantages">
            High impact on network performance due to processing overhead. Slower than packet filters. Not transparent to end users. Requires manual configuration of each client. Only allows services with a configured proxy — others are blocked.
          </Card>
        </Grid>

        <Label>Circuit Level Gateway</Label>
        <BodyText>
          Circuit level gateways work at the session layer of OSI (TCP layer of TCP/IP). They do not filter individual packets — instead they monitor the TCP handshaking process to determine whether a requested session is legitimate.
        </BodyText>

        <Label>Working principle of Circuit Gateway</Label>
        
          <Step n={1}>The internal client sends a connection request (TCP SYN). The circuit gateway intercepts it.</Step>
          <Step n={2}>The gateway verifies the handshake — checks if the SYN/SYN-ACK/ACK sequence is valid and if the session is authorized by policy.</Step>
          <Step n={3}>If valid, the gateway sets up two separate TCP connections: one between the client and the gateway, and one between the gateway and the destination server. The two connections are then "relayed" through the gateway.</Step>
          <Step n={4}>Traffic between the client and server passes through the gateway, which appears as the originator to the remote computer — hiding the internal IP address completely.</Step>
        
        
        <Grid cols={2}>
          <Card title="Advantages">
            Relatively inexpensive. Hides internal network topology and IP addresses. Less processing overhead than application gateway.
          </Card>
          <Card title="Disadvantages">
            Does not filter individual packets. Does not inspect application-layer content. No protection against malicious data in the payload.
          </Card>
        </Grid>
      </QuestionCard>

      {/* Q29 */}
      <QuestionCard
        id="q29"
        badge="Q29"
        title="Describe DMZ (Demilitarized Zone) with a suitable example and diagram."
        marks={4}
        badgeVariant="rep"
      >
        <Label>What is DMZ?</Label>
        <BodyText>
          A DMZ (Demilitarized Zone) is a physical or logical sub-network that acts as a buffer zone between an organization's trusted internal network and the untrusted external network (Internet). It is "semi-trusted" — accessible from both the internet and the internal network but with strict controls in both directions.
        </BodyText>

        <Label>How DMZ works</Label>
        
        {/* DMZ Flow Diagram implementation */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', margin: '20px 0', flexWrap: 'wrap' }}>
          <div style={{ border: '1px solid rgba(255,100,100,0.3)', borderRadius: '8px', padding: '10px 14px', textAlign: 'center', fontSize: '12px', minWidth: '100px', background: 'rgba(255,100,100,0.1)', color: '#ff8888' }}>
            Internet<br/><span style={{ fontSize: '10px', opacity: 0.8 }}>(Untrusted)</span>
          </div>
          <div style={{ color: '#888' }}>→</div>
          <div style={{ border: '1px solid rgba(255,255,255,0.2)', borderRadius: '6px', padding: '6px 10px', textAlign: 'center', fontSize: '11px', background: 'rgba(255,255,255,0.05)', color: '#ddd' }}>
            Outer<br/>Firewall
          </div>
          <div style={{ color: '#888' }}>→</div>
          <div style={{ border: '1px solid rgba(239,159,39,0.5)', borderRadius: '8px', padding: '10px 14px', textAlign: 'center', fontSize: '12px', minWidth: '100px', background: 'rgba(239,159,39,0.1)', color: '#EF9F27' }}>
            DMZ<br/><span style={{ fontSize: '10px', opacity: 0.8 }}>(Semi-trusted)<br/>Web / Mail / DNS</span>
          </div>
          <div style={{ color: '#888' }}>→</div>
          <div style={{ border: '1px solid rgba(255,255,255,0.2)', borderRadius: '6px', padding: '6px 10px', textAlign: 'center', fontSize: '11px', background: 'rgba(255,255,255,0.05)', color: '#ddd' }}>
            Inner<br/>Firewall
          </div>
          <div style={{ color: '#888' }}>→</div>
          <div style={{ border: '1px solid rgba(93,202,165,0.4)', borderRadius: '8px', padding: '10px 14px', textAlign: 'center', fontSize: '12px', minWidth: '100px', background: 'rgba(93,202,165,0.1)', color: '#5DCAA5' }}>
            Internal Network<br/><span style={{ fontSize: '10px', opacity: 0.8 }}>(Trusted)</span>
          </div>
        </div>

        <Label>Traffic flow rules in a DMZ</Label>
        
          <Step n={1}><strong>Internet → DMZ:</strong> Outer firewall allows filtered traffic from the Internet to reach public-facing servers in the DMZ (e.g., web requests to port 80).</Step>
          <Step n={2}><strong>DMZ → Internet:</strong> Servers in the DMZ can respond to external requests (HTTP responses, email delivery).</Step>
          <Step n={3}><strong>DMZ → Internal Network:</strong> BLOCKED by the inner firewall. Even if an attacker compromises a DMZ server, they cannot reach the internal network directly.</Step>
          <Step n={4}><strong>Internal → DMZ:</strong> Permitted for administration. Internal users can manage DMZ servers.</Step>
        

        <Label>Example</Label>
        <BodyText>
          A company runs a public website (web server), email server (SMTP), and DNS server. These are placed in the DMZ. An internet user visits the website — the request passes through the outer firewall to the DMZ web server. If a hacker breaks into the web server, the inner firewall prevents them from accessing the internal HR database or employee file servers.
        </BodyText>

        <Label>Internal firewall serves three purposes</Label>
        
          <Bullet>Adds more stringent filtering than the external firewall to protect enterprise servers from external attack.</Bullet>
          <Bullet>Provides two-way protection with respect to the DMZ — protecting the internal network from both the internet and the DMZ.</Bullet>
          <Bullet>Multiple internal firewalls can protect portions of the internal network from each other (e.g., HR department from Engineering department).</Bullet>
        
      </QuestionCard>

      {/* Q30 */}
      <QuestionCard
        id="q30"
        badge="Q30"
        title="State and explain 3 types of firewall configurations with a neat diagram."
        marks={6}
        badgeVariant="rep"
      >
        <BodyText>
          The three standard firewall configurations are based on how a bastion host (a hardened, purpose-built security server) is positioned within the network.
        </BodyText>

        <Label>Configuration 1 — Screened Host: Single-Homed Bastion Host</Label>
        <BodyText>
          The firewall consists of two components: a packet filtering router and a bastion host with a single network interface (connected only to the internal network).
        </BodyText>
        
          <Step n="R">The router is configured to allow traffic from the Internet ONLY to the bastion host. No internet traffic reaches the internal network directly.</Step>
          <Step n="B">The bastion host performs authentication and proxy functions. All internal users must go through the bastion host to reach the internet.</Step>
          <Step n="+">Provides two layers of security: the router (network layer) and the bastion host (application layer). Flexible — can allow some direct internet access.</Step>
          <Step n="−">If the bastion host is compromised, the entire internal network is at risk (single point of failure on the application proxy side).</Step>
        

        <Label>Configuration 2 — Screened Host: Dual-Homed Bastion Host</Label>
        <BodyText>
          Similar to configuration 1 but the bastion host has TWO network interfaces — one connected to the external router/internet side and one connected to the internal network. IP forwarding is disabled on the bastion host.
        </BodyText>
        
          <Step n="R">The packet filtering router sits between the internet and the bastion host. The bastion host sits between the router and the internal network.</Step>
          <Step n="B">Because the bastion host has two interfaces and IP forwarding is disabled, there is NO direct path from the internet to the internal network — all traffic must be explicitly proxied through the bastion host.</Step>
          <Step n="+">More secure than single-homed — the dual interface means even if the external interface is compromised, the internal network is still protected by the bastion host's internal interface.</Step>
          <Step n="−">If the bastion host is completely compromised, security fails. Higher cost due to dual-interface hardware.</Step>
        

        <Label>Configuration 3 — Screened Subnet (DMZ)</Label>
        <BodyText>
          This is the most secure configuration. It uses TWO packet filtering routers (outer and inner) to create an isolated subnetwork — the DMZ — between the internet and the internal network. The bastion host and any public-facing servers (web, mail, DNS) are placed in the DMZ.
        </BodyText>
        
          <Step n="O"><strong>Outer router:</strong> Filters traffic between the internet and the DMZ. Only allows traffic destined for the DMZ (e.g., HTTP to web server, SMTP to mail server).</Step>
          <Step n="D"><strong>DMZ:</strong> Contains the bastion host and public servers. Semi-trusted zone — accessible from internet but isolated from internal network.</Step>
          <Step n="I"><strong>Inner router:</strong> Filters traffic between the DMZ and the internal network. Only allows traffic that the bastion host explicitly proxies — DMZ cannot initiate connections to internal network directly.</Step>
        
        
        <Grid cols={2}>
          <Card title="Advantages">
            Three levels of defense. Internal network is invisible to the internet. Systems on the internal network cannot construct direct routes to the internet. Most secure of the three configurations.
          </Card>
          <Card title="Disadvantages">
            Most expensive and complex to configure. Requires two routers/firewalls. Higher maintenance overhead. Misconfiguration of either firewall can create security gaps.
          </Card>
        </Grid>

        <Table 
          headers={['Feature', 'Single-Homed Bastion', 'Dual-Homed Bastion', 'Screened Subnet (DMZ)']}
          rows={[
            ['Security level', 'Moderate', 'High', 'Highest'],
            ['Bastion host interfaces', '1', '2', '1 or 2'],
            ['Routers/Firewalls', '1 router + 1 bastion', '1 router + 1 dual-homed bastion', '2 routers + bastion host in DMZ'],
            ['Direct internet access', 'Possible via bastion', 'Not possible (IP forwarding disabled)', 'Not possible'],
            ['Failure impact', 'High — bastion compromise = network exposed', 'Moderate — dual interface adds protection', 'Low — attacker must break through both routers AND bastion']
          ]}
        />
      </QuestionCard>

      {/* Q31 */}
      <QuestionCard
        id="q31"
        badge="Q31"
        title="State the use of Digital Certificates. Describe the steps for digital certificate creation."
        marks={4}
        badgeVariant="rep"
      >
        <Label>What is a digital certificate?</Label>
        <BodyText>
          A digital certificate (also called a public key certificate) is an electronic document that binds a public key to an identity (person, organization, or server). It is issued and digitally signed by a trusted Certificate Authority (CA). It proves that the public key actually belongs to the claimed entity.
        </BodyText>
        
        <Label>Uses of digital certificates</Label>
        <Grid cols={2}>
          <Card title="Authentication">Proves the identity of a website, server, or person. HTTPS websites use SSL/TLS certificates to prove to browsers that the website is genuine (not a fake impersonation).</Card>
          <Card title="Secure communication">Used to establish encrypted communication channels (TLS/SSL). The certificate contains the server's public key used to start the key exchange.</Card>
          <Card title="Digital signatures">Email signing certificates (S/MIME) allow senders to digitally sign emails, proving authenticity and non-repudiation.</Card>
          <Card title="Code signing">Software developers use code-signing certificates to sign applications, proving the software has not been tampered with since it was signed.</Card>
        </Grid>

        <Label>Steps for digital certificate creation (X.509 format)</Label>
        
          <Step n={1}><strong>Key pair generation:</strong> The applicant (person or organization) generates an asymmetric key pair — a public key and a private key. The private key is kept secret; the public key will be included in the certificate.</Step>
          <Step n={2}><strong>Certificate Signing Request (CSR):</strong> The applicant creates a CSR — a digitally signed message containing their public key, identity information (name, organization, domain, country), and the algorithm used. The CSR is signed with the applicant's private key to prove they possess it.</Step>
          <Step n={3}><strong>Identity verification:</strong> The Certificate Authority (CA) verifies the applicant's identity through checks appropriate to the certificate type (e.g., domain validation — checks DNS records; organization validation — checks business registration).</Step>
          <Step n={4}><strong>Certificate issuance:</strong> Once verified, the CA creates the certificate containing: the applicant's public key, identity details, validity period (start and expiry date), the CA's identity, serial number, and the signature algorithm.</Step>
          <Step n={5}><strong>CA signature:</strong> The CA signs the entire certificate with its own private key. This signature is what makes the certificate trustworthy — anyone can verify the CA's signature using the CA's well-known public key.</Step>
          <Step n={6}><strong>Distribution:</strong> The signed certificate is delivered to the applicant and published in a certificate repository. Browsers and operating systems come pre-installed with root CA certificates, enabling automatic trust verification.</Step>
        
        
        <Note>X.509 certificate fields include: Version, Serial Number, Signature Algorithm, Issuer (CA name), Validity period (Not Before, Not After), Subject (owner's identity), Subject Public Key Info, and CA's Digital Signature.</Note>
      </QuestionCard>

      {/* Q32 */}
      <QuestionCard
        id="q32"
        badge="Q32"
        title="Differentiate between Firewall and Intrusion Detection System (any four points)."
        marks={4}
        badgeVariant="rep"
      >
        <Table 
          headers={['Feature', 'Firewall', 'Intrusion Detection System (IDS)']}
          rows={[
            ['Primary function', 'Acts as a barrier — filters and controls network traffic based on predefined rules. Prevents unauthorized access.', 'Monitors network or system activity to detect signs of intrusion or malicious behavior. Reports and alerts but does not block by default.'],
            ['Position in network', 'Placed at the boundary between internal network and external network (Internet). Traffic MUST pass through it.', 'Placed at strategic points within the network (can be inside the firewall). Monitors traffic passively without being in the data path.'],
            ['Action taken', 'Actively blocks or permits traffic in real time based on rules (packets are forwarded or dropped).', 'Passively monitors and generates alerts for administrators. An IPS (Intrusion Prevention System) can take active action.'],
            ['Scope of protection', 'Protects against external threats. Cannot detect attacks originating from inside the network (insider threats).', 'Can detect both external AND internal attacks — including malicious activity from inside the network.'],
            ['Encrypted traffic', 'Can block encrypted traffic but cannot inspect its contents.', 'Also cannot analyze encrypted traffic, but can detect patterns in the volume or timing of traffic.'],
            ['Detection mechanism', 'Rule-based: allows/denies based on IP, port, protocol — no intelligence about attack patterns.', 'Signature-based (matches known attack patterns) or Anomaly-based (detects deviations from normal behavior).'],
            ['Logged information', 'Logs allowed and blocked connections.', 'Logs detailed intrusion attempts, attack signatures, user activities, and system events.'],
            ['Best used for', 'First line of defense — preventing unauthorized network access at the perimeter.', 'Second line of defense — detecting attacks that bypass the firewall or originate internally.']
          ]}
        />
        <Note>Together, firewall + IDS forms a complete network security architecture. The firewall blocks what it can; the IDS monitors for what gets through or what originates internally.</Note>
      </QuestionCard>

      {/* Q33 */}
      <QuestionCard
        id="q33"
        badge="Q33"
        title="List two protocols in IPSec. State its function. / Define AH and ESP with respect to IP security."
        marks={2}
        badgeVariant="rep"
      >
        <Grid cols={2}>
          <Card title="AH — Authentication Header">
            Provides data integrity, data origin authentication, and replay protection for IP packets. It creates a hash of the entire packet (including the IP header) using a shared secret key, and attaches this as a header. The receiver recomputes the hash and compares it to verify the packet was not modified in transit. AH does NOT provide confidentiality (encryption) — the packet contents remain readable.
          </Card>
          <Card title="ESP — Encapsulating Security Payload">
            Provides confidentiality (encryption), data integrity, data origin authentication, and replay protection. ESP encrypts the packet payload (and optionally the header) so the contents cannot be read by anyone intercepting the packet. ESP is more commonly used than AH because it provides both encryption AND authentication in one protocol.
          </Card>
        </Grid>

        <Table 
          headers={['Service', 'AH', 'ESP']}
          rows={[
            ['Confidentiality (encryption)', 'No', 'Yes'],
            ['Authentication', 'Yes', 'Yes (optional)'],
            ['Integrity', 'Yes', 'Yes'],
            ['Replay protection', 'Yes', 'Yes'],
            ['Covers IP header', 'Yes (entire packet)', 'No (only payload in transport mode)']
          ]}
        />
        <Note>IPSec operates in two modes: Transport mode (only the payload is protected — used for host-to-host) and Tunnel mode (entire original IP packet is encapsulated — used for VPNs between gateways).</Note>
      </QuestionCard>

      {/* Q34 */}
      <QuestionCard
        id="q34"
        badge="Q34"
        title="State the features of (i) Network-based IDS (ii) Host-based IDS (iii) Honeypots."
        marks={6}
        badgeVariant="rep"
      >
        <Label>i. Network-Based IDS (NIDS)</Label>
        <BodyText>
          A Network Intrusion Detection System monitors traffic on a network segment by placing sensors at strategic points. It captures and analyzes network packets in real time to detect malicious activity such as DoS attacks, port scans, or exploit attempts.
        </BodyText>
        <Grid cols={2}>
          <Card title="How it works">NIDS sensors (placed at routers/switches) capture all passing network packets. Traffic is analyzed against a database of known attack signatures (signature-based) or compared against a normal traffic baseline (anomaly-based). Alerts are reported to a central management console.</Card>
          <Card title="Features">A few sensors can monitor a large network. Minimal impact on existing network infrastructure (passive device). Can operate in stealth mode — attackers cannot easily detect the NIDS. Centrally managed. Protects multiple hosts from a single sensor.</Card>
          <Card title="Advantages">One NIDS monitors an entire subnet. Little impact on the network. Can be secured against attack. Covers cross-platform environments (OS-independent).</Card>
          <Card title="Disadvantages">Cannot analyze encrypted traffic. Cannot tell if an attack was actually successful. May miss attacks involving fragmented packets. Struggles with high-bandwidth networks (may drop packets).</Card>
        </Grid>

        <Label>ii. Host-Based IDS (HIDS)</Label>
        <BodyText>
          A Host Intrusion Detection System is installed directly on individual computers/servers. It monitors system logs, audit trails, file integrity, user activity, and process behavior on that specific host to detect unauthorized or suspicious activity.
        </BodyText>
        <Grid cols={2}>
          <Card title="How it works">HIDS agents monitor the OS at the kernel level using audit trails and system logs. They detect unauthorized file modifications, privilege escalation, failed login attempts, and suspicious process activity. Alerts are sent to the administrator. Requires small agent software installed on each monitored host.</Card>
          <Card title="Features">Monitors events local to the host — detects attacks invisible to NIDS (e.g., insider attacks, Trojan horses). Can work in encrypted environments (since it monitors at the OS level, not network level). Detects software integrity breaches. Extremely precise — knows exactly which users and processes are involved.</Card>
          <Card title="Advantages">Can detect off-LAN attacks. More versatile. Can detect Trojan horses and insider attacks. Less bandwidth consumption. Requires less training than NIDS.</Card>
          <Card title="Disadvantages">Hard to manage — must be configured per host. IDS may be disabled if the host is attacked. Not suited for detecting network-wide scans. Vulnerable to DoS attacks. Audit logs can generate massive amounts of data requiring extra storage.</Card>
        </Grid>

        <Label>iii. Honeypot</Label>
        <BodyText>
          A honeypot is a decoy computer system or network resource deliberately set up to attract and trap attackers. It appears to be a real, valuable target (a web server, database, or file store) but is actually isolated and monitored. Any interaction with a honeypot is suspicious by definition — legitimate users have no reason to access it.
        </BodyText>
        <Grid cols={2}>
          <Card title="How it works">The honeypot is made to look attractive — it may appear to contain sensitive data, have known vulnerabilities, or seem poorly configured. When an attacker probes, accesses, or attacks the honeypot, every action is logged in detail without the attacker knowing they are being watched.</Card>
          <Card title="Purpose and features">Detects and studies new attack techniques. Diverts attackers away from real systems. Collects intelligence on attacker tools, methods, and origin. Helps administrators understand attacker behavior to improve defenses. Can be used to slow down attackers (tarpit honeypots).</Card>
          <Card title="Advantages">Captures previously unknown attack methods (zero-day exploits). Generates very few false positives — any activity is suspicious. Excellent research and intelligence-gathering tool. Low cost to deploy.</Card>
          <Card title="Disadvantages">Only detects attacks directed at it — misses attacks on other systems. A sophisticated attacker may recognize it as a honeypot and avoid it. Can be used by attackers as a launch point to attack other systems if not properly isolated. Legal/ethical concerns in some jurisdictions.</Card>
        </Grid>

        <Label>Comparison</Label>
        <Table 
          headers={['Feature', 'NIDS', 'HIDS', 'Honeypot']}
          rows={[
            ['Location', 'Network segment (router/switch)', 'Individual host/server', 'Isolated decoy system on network'],
            ['What it monitors', 'Network traffic (packets)', 'System logs, processes, files', 'Any interaction with decoy'],
            ['Scope', 'Entire network segment', 'Single host only', 'Attracts targeted attackers'],
            ['Encrypted traffic', 'Cannot analyze', 'Can monitor (OS level)', 'Captures it as-is'],
            ['Main purpose', 'Real-time detection of network attacks', 'Detailed host-level intrusion detection', 'Deception, intelligence gathering, research']
          ]}
        />
      </QuestionCard>

      <SectionLabel>Part B — New K-Scheme practice questions</SectionLabel>

      {/* NQ18 */}
      <QuestionCard
        id="nq18"
        badge="NQ18"
        title="Describe Stateful Packet Filter Firewall. How does it differ from a regular packet filter? State its advantages and limitations."
        marks={4}
        badgeVariant="new"
      >
        <Label>What is a Stateful Packet Filter?</Label>
        <BodyText>
          A stateful packet filter (also called a stateful inspection firewall or dynamic packet filtering) is an advanced form of packet filtering that tracks the state of active network connections. Unlike a simple (stateless) packet filter that evaluates each packet in isolation, a stateful firewall remembers the state of every active TCP/UDP session and uses this context to make more intelligent filtering decisions.
        </BodyText>

        <Label>How stateful filtering works</Label>
        
          <Step n={1}><strong>State table maintenance:</strong> When a new connection is initiated from inside the network, the firewall records it in a state table — logging the source IP, destination IP, source port, destination port, protocol, and connection state (SYN_SENT, ESTABLISHED, etc.).</Step>
          <Step n={2}><strong>Packet evaluation:</strong> When an incoming packet arrives, the firewall first checks the state table. If the packet belongs to an already-established, legitimate outgoing connection — it is automatically allowed without checking the full rule set.</Step>
          <Step n={3}><strong>ACK flag check:</strong> For TCP, the firewall uses the ACK flag to determine whether an incoming packet is a response to an earlier outgoing request. Packets with ACK set = response (allowed). Packets without ACK = unsolicited new connection (checked against rules).</Step>
          <Step n={4}><strong>Session termination:</strong> When a TCP FIN or RST is detected, the firewall removes the connection from the state table, no longer allowing traffic for that session.</Step>
        

        <Label>Stateful vs Stateless packet filter</Label>
        <Table 
          headers={['Feature', 'Stateless Packet Filter', 'Stateful Packet Filter']}
          rows={[
            ['Connection awareness', 'No — evaluates each packet independently with no memory of previous packets', 'Yes — tracks state of all active connections in a state table'],
            ['Security level', 'Lower — cannot distinguish a legitimate response from an unsolicited attack packet with the same IP/port', 'Higher — only allows incoming packets that are responses to legitimate outgoing connections'],
            ['UDP handling', 'UDP packets treated same as TCP — no way to track state', 'Creates pseudo-state for UDP connections based on timing'],
            ['Performance', 'Faster — less processing per packet', 'Slightly slower — state table lookup for each packet'],
            ['Spoofing resistance', 'Poor — a spoofed packet with a matching IP/port may pass', 'Better — spoofed packets without matching state table entries are dropped']
          ]}
        />

        <Label>Advantages and limitations</Label>
        <Grid cols={2}>
          <Card title="Advantages">
            More secure than stateless — can differentiate legitimate response packets from unsolicited attack packets. Provides better protection against TCP session hijacking and spoofing. Can handle complex protocols that use dynamic port allocation.
          </Card>
          <Card title="Limitations">
            State table can be exhausted by SYN flood attacks (attacker creates many half-open connections). Slightly higher memory and processing requirements. Still cannot inspect application-layer payload content. Does not protect against attacks embedded in legitimate sessions.
          </Card>
        </Grid>
      </QuestionCard>

      {/* NQ19 */}
      <QuestionCard
        id="nq19"
        badge="NQ19"
        title="Explain Vulnerability Assessment and Misuse Detection / Anomaly Detection in IDS."
        marks={4}
        badgeVariant="new"
      >
        <Label>Vulnerability Assessment</Label>
        <BodyText>
          Vulnerability assessment is the systematic process of identifying, quantifying, and prioritizing security weaknesses in a system, network, or application before attackers can exploit them. It is a proactive security activity performed on an ongoing basis.
        </BodyText>
        
          <Step n={1}><strong>Identification:</strong> Scan systems to discover potential security flaws — unpatched software, open ports, misconfigured services, weak passwords, missing encryption.</Step>
          <Step n={2}><strong>Analysis:</strong> Evaluate each discovered weakness — is it exploitable? What is the potential impact? Who/what is at risk?</Step>
          <Step n={3}><strong>Prioritization:</strong> Rank vulnerabilities by severity (e.g., CVSS scoring). Critical vulnerabilities that are easy to exploit and have high impact are addressed first.</Step>
          <Step n={4}><strong>Remediation:</strong> Patch, reconfigure, or redesign the affected components. Then re-scan to verify the fix.</Step>
        
        <Note>Vulnerability testing is invaluable for policy development, technology selection, and identifying unexpected dangers before an attacker can exploit them.</Note>

        <Label>Misuse Detection (Signature-Based IDS)</Label>
        <BodyText>
          Misuse detection (also called signature-based or knowledge-based detection) works by comparing observed system or network activity against a database of predefined attack signatures — patterns that represent known attack behaviors.
        </BodyText>
        <Grid cols={3}>
          <Card title="How it works">Each incoming event (network packet, log entry, system call) is compared to a library of attack signatures. If a match is found, an alert is raised. Similar to how antivirus software compares files against a virus definition database.</Card>
          <Card title="Advantages">Very low false positives for known attacks — if the signature matches exactly, it is almost certainly a real attack. Easy to explain and audit. Fast matching process.</Card>
          <Card title="Disadvantages">Cannot detect unknown attacks (zero-day exploits) — if there is no signature, the attack is invisible. Signature database must be constantly updated. Large signature database degrades performance. Attackers can slightly modify attacks to evade signature matching.</Card>
        </Grid>

        <Label>Anomaly Detection (Behavior-Based IDS)</Label>
        <BodyText>
          Anomaly detection establishes a baseline of "normal" system or network behavior, then alerts when observed activity deviates significantly from this baseline. It does not rely on known attack signatures.
        </BodyText>
        <Grid cols={3}>
          <Card title="How it works">During a training/learning phase, the IDS builds a profile of normal activity: typical bandwidth usage, normal protocols used, standard login times, usual process behavior. In detection phase, any significant deviation from this baseline triggers an alert.</Card>
          <Card title="Advantages">Can detect previously unknown attacks (zero-day exploits) that have no known signature. Can adapt to new threats. Detects insider threats — even legitimate users acting abnormally are flagged.</Card>
          <Card title="Disadvantages">High false positive rate — legitimate but unusual behavior may be flagged as an attack. Difficult to define what "normal" means in dynamic environments. Complex to configure and tune. Initial training period required before operational deployment.</Card>
        </Grid>

        <Label>Comparison</Label>
        <Table 
          headers={['Feature', 'Misuse Detection', 'Anomaly Detection']}
          rows={[
            ['Based on', 'Known attack signatures/patterns', 'Deviation from normal behavior baseline'],
            ['Detects unknown attacks', 'No', 'Yes'],
            ['False positive rate', 'Low (for known attacks)', 'High (legitimate unusual activity triggers alerts)'],
            ['Maintenance', 'Signature database must be regularly updated', 'Baseline must be regularly recalibrated']
          ]}
        />
      </QuestionCard>

    </div>
  );
};

export default Unit4Content;
