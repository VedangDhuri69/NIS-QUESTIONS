/**
 * src/pages/units/Unit4Content.jsx
 * Unit IV — Secure Network Design & Management (Access Control, AAA, Network Hardening)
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

export default function Unit4Content() {
  return (
    <div>
      <SectionLabel>Part A — Repeated questions (high priority)</SectionLabel>

      {/* Q1 */}
      <QuestionCard
        id="u4q1"
        badge="Q1"
        badgeVariant="rep"
        marks="2 marks"
        marksVariant="m2"
        title="Define: (i) Access Control (ii) Authentication (iii) Authorization (iv) Accountability"
      >
        <Grid cols={2}>
          <Card title="Access Control">
            The process of selectively restricting or permitting access to
            resources (files, systems, networks). Determines WHO can access WHAT
            resource and under WHAT conditions. Implemented through policies,
            mechanisms, and technologies.
          </Card>
          <Card title="Authentication">
            The process of verifying the identity of a user, system, or entity
            claiming a particular identity. Proves "you are who you say you
            are." Methods: Something you know (password), something you have
            (OTP), something you are (biometrics).
          </Card>
          <Card title="Authorization">
            After authentication, determines what resources and operations the
            authenticated user is permitted to access or perform. "What are you
            allowed to do?" Implemented via ACLs, roles, policies, capabilities.
          </Card>
          <Card title="Accountability">
            Ensures that actions of an entity can be traced back to that entity
            — maintaining logs, audit trails, and records. Deters malicious
            insiders and supports forensic investigation. Implemented via
            logging, SIEM, non-repudiation mechanisms.
          </Card>
        </Grid>
      </QuestionCard>

      {/* Q2 */}
      <QuestionCard
        id="u4q2"
        badge="Q2"
        badgeVariant="rep"
        marks="4 marks"
        marksVariant="m4"
        title="Explain AAA Framework: Authentication, Authorization, and Accounting. Explain RADIUS and TACACS+."
      >
        <Label>AAA Framework</Label>
        <BodyText>
          AAA (Authentication, Authorization, Accounting) is a framework for
          intelligently controlling access to computer resources, enforcing
          policies, auditing usage, and providing information for billing. Most
          commonly implemented using RADIUS or TACACS+ protocols with a central
          AAA server.
        </BodyText>
        <Grid cols={3}>
          <Card title="Authentication">
            Verifies user identity. User submits credentials → AAA server
            verifies → grants or denies. Supports: passwords, tokens,
            certificates, biometrics.
          </Card>
          <Card title="Authorization">
            After authentication, defines what resources/actions the user can
            access. Based on role, group membership, or explicit policies
            configured on the AAA server.
          </Card>
          <Card title="Accounting">
            Records what the user did during the session: login time, logout
            time, data transferred, commands executed, resources accessed. Used
            for auditing, billing, and forensics.
          </Card>
        </Grid>
        <Hr />
        <Table
          headers={["Feature", "RADIUS", "TACACS+"]}
          rows={[
            [
              "Full form",
              "Remote Authentication Dial-In User Service",
              "Terminal Access Controller Access Control System Plus",
            ],
            [
              "Developer",
              "Livingston Enterprises (1991), RFC 2865",
              "Cisco Systems (proprietary)",
            ],
            [
              "Transport",
              "UDP (ports 1812 auth, 1813 accounting)",
              "TCP (port 49) — more reliable",
            ],
            [
              "Encryption",
              "Encrypts only the password field",
              "Encrypts the entire packet body",
            ],
            [
              "AAA separation",
              "Combines Authentication + Authorization",
              "Separates A, A, and A into independent packets",
            ],
            [
              "Protocol support",
              "Originally for dial-up; extended for Ethernet, Wi-Fi (802.1X)",
              "Designed for device (router/switch) management",
            ],
            [
              "Primary use",
              "Network access control (Wi-Fi, VPN, NAC)",
              "Network device administration (CLI commands on routers/switches)",
            ],
          ]}
        />
        <Note>
          Modern enterprise uses both: RADIUS for user network access (802.1X
          Wi-Fi, VPN), TACACS+ for privileged access to network devices (SSH to
          routers). Cisco ISE is a common AAA server supporting both.
        </Note>
      </QuestionCard>

      {/* Q3 */}
      <QuestionCard
        id="u4q3"
        badge="Q3"
        badgeVariant="rep"
        marks="4 marks"
        marksVariant="m4"
        title="Explain the models of Access Control: DAC, MAC, RBAC, ABAC."
      >
        <Grid cols={2}>
          <Card title="DAC — Discretionary Access Control">
            Resource owners decide who can access their resources. Owner can
            grant and revoke permissions at will. Most flexible but least
            secure. Example: Windows/Linux file permissions where file owner
            sets read/write/execute for user/group/others. Used in: Personal
            computing, small organizations.
          </Card>
          <Card title="MAC — Mandatory Access Control">
            Access controlled by central authority based on security labels.
            Users and resources are assigned classification levels (Top Secret,
            Secret, Confidential, Unclassified). Users can only access resources
            at their clearance level or below. Most restrictive. Used in:
            Military, government, intelligence agencies. Example: SELinux
            enforces MAC policies.
          </Card>
          <Card title="RBAC — Role-Based Access Control">
            Permissions assigned to roles (job functions), not individuals.
            Users assigned to roles that grant them appropriate permissions.
            Easy to manage in large organizations — change user's role, not
            individual permissions. Example: "Doctor" role has access to patient
            records; "Receptionist" role has access to appointment scheduling
            only. Most widely used in enterprise.
          </Card>
          <Card title="ABAC — Attribute-Based Access Control">
            Access decisions based on attributes of user, resource, environment,
            and action combined. Most flexible and granular. Policies expressed
            as rules: "Grant access IF user.department=HR AND
            resource.sensitivity=low AND time=business_hours AND action=read."
            Used in: Cloud computing (AWS IAM policies), XACML-based systems.
          </Card>
        </Grid>
        <Table
          headers={[
            "Model",
            "Control by",
            "Flexibility",
            "Complexity",
            "Use case",
          ]}
          rows={[
            [
              "DAC",
              "Resource owner",
              "Very High",
              "Low",
              "Personal computers, small businesses",
            ],
            [
              "MAC",
              "Central authority / labels",
              "Low",
              "High",
              "Military, government classified systems",
            ],
            [
              "RBAC",
              "Roles / job functions",
              "Medium",
              "Medium",
              "Enterprise applications, HR systems",
            ],
            [
              "ABAC",
              "Dynamic attribute policies",
              "Very High",
              "Very High",
              "Cloud, complex enterprise, zero trust",
            ],
          ]}
        />
      </QuestionCard>

      {/* Q4 */}
      <QuestionCard
        id="u4q4"
        badge="Q4"
        badgeVariant="rep"
        marks="4 marks"
        marksVariant="m4"
        title="What is Multi-Factor Authentication (MFA)? Explain the three factors of authentication with examples."
      >
        <Label>MFA Definition</Label>
        <BodyText>
          Multi-Factor Authentication (MFA) is a security mechanism that
          requires users to present two or more independent verification factors
          from different categories before access is granted. Even if one factor
          is compromised, the account remains secure.
        </BodyText>
        <Label>The Three Factors of Authentication</Label>
        <Grid cols={3}>
          <Card title="Factor 1: Something You KNOW">
            Knowledge-based. The most common but weakest factor alone.
            <br />
            <br />
            Examples: Password, PIN, passphrase, security questions (mother's
            maiden name), CAPTCHA.
            <br />
            <br />
            Weakness: Can be guessed, phished, keylogged, or stolen in data
            breaches.
          </Card>
          <Card title="Factor 2: Something You HAVE">
            Possession-based. Requires the attacker to physically steal a
            device.
            <br />
            <br />
            Examples: OTP via SMS, authenticator app (Google Authenticator,
            Microsoft Authenticator), hardware token (RSA SecurID, YubiKey),
            smart card, email OTP link.
            <br />
            <br />
            Weakness: Devices can be lost/stolen; SIM swapping attacks can
            compromise SMS OTP.
          </Card>
          <Card title="Factor 3: Something You ARE">
            Biometric-based. Hardest to replicate but cannot be changed if
            compromised.
            <br />
            <br />
            Examples: Fingerprint scanner, facial recognition, iris scan, voice
            recognition, keystroke dynamics, gait analysis.
            <br />
            <br />
            Weakness: Privacy concerns; biometric data if stolen cannot be
            "reset" like a password; high false accept/reject rates.
          </Card>
        </Grid>
        <Label>Real-World MFA Examples</Label>
        <Grid cols={2}>
          <Card title="Bank ATM">
            PIN (something you know) + ATM card (something you have) = 2FA.
          </Card>
          <Card title="Gmail 2FA">
            Password (factor 1) + Google Authenticator TOTP code (factor 2).
          </Card>
          <Card title="iPhone unlock">
            PIN/Password (factor 1) + Face ID (factor 3) = 2FA.
          </Card>
          <Card title="VPN Access">
            Password (factor 1) + YubiKey hardware token (factor 2) + Device
            certificate (factor 2) = MFA.
          </Card>
        </Grid>
        <Note>
          FIDO2/WebAuthn is the modern standard for passwordless authentication
          using hardware security keys and biometrics. It eliminates phishable
          passwords entirely while maintaining strong MFA security.
        </Note>
      </QuestionCard>

      {/* Q5 */}
      <QuestionCard
        id="u4q5"
        badge="Q5"
        badgeVariant="rep"
        marks="4 marks"
        marksVariant="m4"
        title="What is Network Hardening? Explain various network hardening techniques."
      >
        <Label>Network Hardening Definition</Label>
        <BodyText>
          Network hardening is the process of securing a network infrastructure
          by reducing its attack surface — eliminating unnecessary services,
          closing unused ports, applying security patches, configuring security
          controls, and following security best practices to make it resistant
          to cyberattacks.
        </BodyText>
        <Label>Network Hardening Techniques</Label>
        <Grid cols={2}>
          <Card title="Patch Management">
            Regularly update operating systems, firmware, and applications to
            fix known security vulnerabilities. Prioritize critical patches. Use
            automated patch management tools (WSUS, SCCM, Ansible). Unpatched
            systems are the #1 cause of breaches.
          </Card>
          <Card title="Disable Unnecessary Services">
            Turn off all services and protocols that are not required. Telnet →
            use SSH. FTP → use SFTP. HTTP → use HTTPS. Disable unused ports on
            switches. Each running service is a potential attack vector.
          </Card>
          <Card title="Firewall Configuration">
            Implement deny-all by default rule. Only allow explicitly required
            traffic (whitelist approach). Egress filtering to prevent data
            exfiltration. Review and audit firewall rules regularly.
          </Card>
          <Card title="Strong Password Policies">
            Enforce: minimum length (12+ chars), complexity, regular rotation
            (for privileged accounts), no password reuse, lockout after failed
            attempts. Use password managers and privileged access management
            (PAM) for admin accounts.
          </Card>
          <Card title="Network Segmentation">
            Divide network into security zones (VLANs, DMZ, OT/IT separation).
            Implement micro-segmentation. Limits lateral movement if an attacker
            gains a foothold in one segment.
          </Card>
          <Card title="Encryption in Transit">
            Enforce TLS 1.2/1.3 for all web traffic. Use SSH instead of Telnet
            for device management. IPSec for site-to-site VPNs. WPA3 for Wi-Fi.
            Never transmit credentials or sensitive data in plaintext.
          </Card>
          <Card title="Security Auditing &amp; Logging">
            Enable comprehensive logging on all network devices. Forward logs to
            a SIEM (Security Information and Event Management) system. Set up
            alerts for suspicious activity. Regularly review audit logs.
          </Card>
          <Card title="Principle of Least Privilege">
            Users and services should have only the minimum permissions needed
            to perform their function. No users with unnecessary admin rights.
            Service accounts with only the permissions they need.
          </Card>
        </Grid>
      </QuestionCard>

      {/* Q6 */}
      <QuestionCard
        id="u4q6"
        badge="Q6"
        badgeVariant="rep"
        marks="4 marks"
        marksVariant="m4"
        title="Explain NAT (Network Address Translation). What are its types? How does it enhance security?"
      >
        <Label>NAT Definition</Label>
        <BodyText>
          Network Address Translation (NAT) is a method of mapping private IP
          addresses of a local network to a public IP address (or vice versa)
          when traffic passes through a router/gateway. Allows multiple devices
          with private IPs to share a single public IP address for internet
          access.
        </BodyText>
        <Label>Types of NAT</Label>
        <Grid cols={2}>
          <Card title="Static NAT (One-to-One)">
            One private IP permanently maps to one public IP. Used when an
            internal server must be consistently reachable from the internet
            (web server, mail server). Security benefit: Limited — only
            restricts which public IP is used.
          </Card>
          <Card title="Dynamic NAT (Many-to-Many)">
            Pool of public IPs. Private IPs map to a public IP from the pool
            dynamically as connections are made. When connection ends, public IP
            returned to pool. Less common today due to IPv4 exhaustion.
          </Card>
          <Card title="PAT / NAT Overload (Most common)">
            Port Address Translation — many private IPs map to a single public
            IP, differentiated by unique port numbers. Home routers use this.
            Also called NAPT (Network Address Port Translation). Allows hundreds
            of devices to share one public IP.
          </Card>
          <Card title="NAT64">
            Translates between IPv6 and IPv4 addresses. Allows IPv6-only
            networks to communicate with IPv4-only systems. Important during
            IPv4-to-IPv6 migration.
          </Card>
        </Grid>
        <Label>How NAT Enhances Security</Label>
        <Grid cols={2}>
          <Card title="Hides Internal Network">
            External attackers cannot directly address internal hosts because
            they only see the public IP. Private IP addresses (10.x.x.x,
            192.168.x.x) are hidden from the internet.
          </Card>
          <Card title="Implicit Firewall Effect">
            NAT gateways only allow return traffic for connections initiated
            from inside. Unsolicited inbound connections from the internet are
            dropped automatically.
          </Card>
          <Card title="Reduces Attack Surface">
            Internal hosts are not directly routable from the internet, reducing
            the number of exposed targets for port scanning and direct attacks.
          </Card>
          <Card title="Limitations">
            NAT is NOT a substitute for a proper firewall. It does not inspect
            traffic content or prevent outbound malware. NAT traversal
            techniques can bypass it. IPv6's large address space may reduce NAT
            usage.
          </Card>
        </Grid>
      </QuestionCard>

      <SectionLabel>Part B — New K-Scheme questions</SectionLabel>

      {/* NQ1 */}
      <QuestionCard
        id="u4nq1"
        badge="NQ1"
        badgeVariant="new"
        marks="4 marks"
        marksVariant="m4"
        title="What is SIEM (Security Information and Event Management)? Explain its components and role in SOC."
      >
        <Label>SIEM Definition</Label>
        <BodyText>
          SIEM (Security Information and Event Management) is a security
          solution that aggregates log data from across the organization's IT
          infrastructure — network devices, servers, applications, endpoints —
          and provides real-time analysis, correlation, alerting, and reporting
          for security incident detection and compliance.
        </BodyText>
        <Label>SIEM Core Functions</Label>
        <Grid cols={2}>
          <Card title="Log Collection">
            Collects logs from diverse sources: firewalls, IDS/IPS, routers,
            switches, servers, Active Directory, cloud services, applications.
            Uses agents (Syslog, Windows Event Forwarding) or API integrations.
          </Card>
          <Card title="Event Correlation">
            Applies correlation rules to identify patterns across multiple
            events that individually seem benign but together indicate an
            attack. Example: 10 failed logins + 1 success from same IP = brute
            force.
          </Card>
          <Card title="Real-Time Alerting">
            Generates alerts when correlation rules or ML models detect
            suspicious activity. Alerts sent to SOC analysts via ticketing
            systems (Jira, ServiceNow) or messaging (PagerDuty).
          </Card>
          <Card title="Dashboards &amp; Reporting">
            Visual dashboards showing security posture, active threats, and
            compliance status. Automated reports for regulatory compliance
            (PCI-DSS, HIPAA, ISO 27001).
          </Card>
          <Card title="Threat Intelligence">
            Integration with external threat feeds (VirusTotal, MISP,
            STIX/TAXII) to correlate internal events with known IOCs (Indicators
            of Compromise).
          </Card>
          <Card title="Forensics &amp; Incident Response">
            Historical log search and investigation capabilities. Supports IR
            teams in determining root cause, scope, and timeline of security
            incidents.
          </Card>
        </Grid>
        <Label>SIEM in a SOC (Security Operations Center)</Label>
        <Flow
          steps={[
            { label: "Log Sources" },
            { label: "SIEM Collection" },
            { label: "Correlation Engine" },
            { label: "Alert → SOC Analyst" },
            { label: "Incident Response" },
          ]}
        />
        <Note>
          Popular SIEM solutions: Splunk, IBM QRadar, Microsoft Sentinel
          (cloud-native), Elastic SIEM, LogRhythm. Modern SIEMs integrate with
          SOAR (Security Orchestration, Automation &amp; Response) to automate
          repetitive response tasks.
        </Note>
      </QuestionCard>

      {/* NQ2 */}
      <QuestionCard
        id="u4nq2"
        badge="NQ2"
        badgeVariant="new"
        marks="4 marks"
        marksVariant="m4"
        title="Explain the concept of Network Forensics. What are the steps in digital forensics investigation?"
      >
        <Label>Network Forensics Definition</Label>
        <BodyText>
          Network forensics is the monitoring, capture, storing, and analysis of
          network packets and events for the purposes of information gathering,
          legal evidence, or intrusion detection. Used after a security incident
          to determine what happened, when, how, and by whom.
        </BodyText>
        <Label>Digital Forensics Investigation Steps</Label>
        <Step n={1}>
          <strong>Identification:</strong> Recognize that an incident has
          occurred. Determine scope — which systems/networks are affected.
          Preserve evidence before it's overwritten or destroyed.
        </Step>
        <Step n={2}>
          <strong>Preservation (Evidence Integrity):</strong> Create forensic
          copies (bit-exact images) of storage and capture network traffic
          dumps. Use write blockers. Document chain of custody. Calculate hash
          (MD5/SHA-256) of evidence before and after to prove no tampering.
        </Step>
        <Step n={3}>
          <strong>Collection:</strong> Gather all relevant evidence: pcap files,
          log files, memory dumps, disk images, firewall logs, IDS alerts.
          Document collection methodology.
        </Step>
        <Step n={4}>
          <strong>Examination:</strong> Extract relevant information from
          collected evidence. Filter out noise. Reconstruct packets, sessions,
          and data flows using tools like Wireshark, Zeek, NetworkMiner.
        </Step>
        <Step n={5}>
          <strong>Analysis:</strong> Correlate evidence to build a timeline of
          events. Identify attacker IP, entry point, methods used, data
          accessed, lateral movement, and exfiltrated data. Map to MITRE ATT&CK
          framework.
        </Step>
        <Step n={6}>
          <strong>Reporting:</strong> Document findings in a clear, factual, and
          technically accurate report. Include executive summary and technical
          details. Report must be admissible in court if legal action is taken.
        </Step>
        <Step n={7}>
          <strong>Lessons Learned:</strong> Identify gaps in security controls
          that allowed the incident. Implement remediation. Update incident
          response playbooks. Share intelligence with industry peers if
          appropriate.
        </Step>
        <Label>Key Tools</Label>
        <Grid cols={2}>
          <Card title="Wireshark">
            Open-source packet analyzer. Captures and analyzes network traffic.
            Reconstructs TCP streams, dissects protocols, applies display
            filters.
          </Card>
          <Card title="Zeek (formerly Bro)">
            Network traffic analyzer that generates detailed logs of network
            activity in structured format. Better for long-term network
            monitoring than real-time capture.
          </Card>
          <Card title="NetworkMiner">
            Network forensic analysis tool for Windows. Extracts files, images,
            and credentials from pcap files. Passive OS fingerprinting.
          </Card>
          <Card title="Autopsy / Sleuth Kit">
            Digital forensics platform for disk image analysis. File system
            analysis, keyword search, timeline analysis, hash analysis.
          </Card>
        </Grid>
      </QuestionCard>
    </div>
  );
}
