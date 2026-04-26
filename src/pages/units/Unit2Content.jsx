/**
 * src/pages/units/Unit2Content.jsx
 * Unit II — Complete Solutions
 * User Authentication and Access Control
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

export default function Unit2Content() {
  return (
    <div>
      <SectionLabel>Part A — Repeated questions (high priority for exams)</SectionLabel>

      {/* Q11 */}
      <QuestionCard
        id="u2q11"
        badge="Q11"
        badgeVariant="rep"
        marks="4 marks"
        marksVariant="m4"
        title="List any four biometric mechanisms / Explain the working of biometric access control with an example."
      >
        <Label>What is biometric access control?</Label>
        <BodyText>
          Biometric access control is a security system that uses unique physical or behavioural
          characteristics of a person to verify identity and grant access. It replaces traditional passwords with
          biological traits that cannot be stolen, lost, or forgotten.
        </BodyText>

        <Label>How biometric system works (block diagram flow)</Label>
        <Step n={1}>
          <strong>Sensor:</strong> A hardware device (camera, fingerprint scanner, microphone) captures the biometric
          input from the user.
        </Step>
        <Step n={2}>
          <strong>Pre-processing:</strong> Raw data is cleaned and enhanced to remove noise (e.g., image sharpening
          for fingerprint).
        </Step>
        <Step n={3}>
          <strong>Feature Extractor:</strong> Software identifies unique data points (e.g., fingerprint ridge
          patterns, iris rings). These are called match points.
        </Step>
        <Step n={4}>
          <strong>Template Generator:</strong> Match points are converted into a digital template using an algorithm
          and stored in a database during enrollment.
        </Step>
        <Step n={5}>
          <strong>Matcher:</strong> When access is requested, a new scan is taken and compared with the stored
          template. If similarity exceeds a threshold, access is granted.
        </Step>
        <Step n={6}>
          <strong>Application Device:</strong> The door lock, computer, or system receives the match result and
          grants or denies access.
        </Step>

        <Hr />

        <Label>Four biometric mechanisms (types)</Label>
        <Grid cols={2}>
          <Card>
            <strong>1. Fingerprint identification</strong>
            Fingerprint ridges are unique from birth and do not change with age. The scanner captures the ridge pattern and compares it with stored templates. Most commonly used biometric — found in phones, laptops, and attendance systems.
          </Card>
          <Card>
            <strong>2. Retina scan</strong>
            Analyzes the capillary blood vessels at the back of the eye using low-intensity infrared light. The pattern stays the same throughout life. Extremely accurate but requires close proximity to scanner. Used in high-security areas.
          </Card>
          <Card>
            <strong>3. Iris scan</strong>
            Analyzes over 200 data points in the colored ring (iris) surrounding the pupil. Unique for every individual, even identical twins. More hygienic than fingerprint — works without physical contact.
          </Card>
          <Card>
            <strong>4. Voice pattern analysis</strong>
            Analyzes pitch, tone, cadence, and frequency of a person's voice. Used in phone-based authentication systems. May be affected by illness (cold, etc.) which changes voice characteristics.
          </Card>
          <Card>
            <strong>5. Face recognition</strong>
            Uses relative distances between facial landmarks (eyes, nose, jaw) to generate a unique faceprint. Used in smartphones and surveillance. Can be affected by changes in lighting or aging.
          </Card>
          <Card>
            <strong>6. Hand geometry</strong>
            Measures the shape and dimensions of a person's hand — length of fingers, width of palm. Used in physical access control (e.g., workplace entry systems). Less accurate than fingerprint or iris.
          </Card>
        </Grid>

        <Note>
          Example: An employee places their finger on the scanner at an office entrance. The system reads
          the ridges, converts them into a template, compares it with the stored template in the database. If the match
          score is above the threshold, the door unlocks.
        </Note>
      </QuestionCard>

      {/* Q12 */}
      <QuestionCard
        id="u2q12"
        badge="Q12"
        badgeVariant="rep"
        marks="4 marks"
        marksVariant="m4"
        title="Explain any two password attacks (Piggybacking, Shoulder Surfing, Dumpster Diving, Guessing)."
      >
        <Label>Attack 1: Shoulder Surfing</Label>
        <BodyText className="mb-2">
          Shoulder surfing is a password attack technique in which the attacker
          directly observes a victim entering their password, PIN, or other sensitive information — usually by looking
          over their shoulder.
        </BodyText>
        <Grid cols={2}>
          <Card>
            <strong>How it happens</strong>
            The attacker physically positions themselves near the victim — at an ATM, a cybercafe, an airport kiosk, or on public transport — and watches the screen or keypad as the person types their credentials.
          </Card>
          <Card>
            <strong>Long-distance variant</strong>
            Can also be done from a distance using binoculars, a camera, or other vision-enhancing tools, making it difficult for the victim to notice.
          </Card>
          <Card>
            <strong>Common targets</strong>
            ATM PIN entry, password typing at public computers, mobile phone unlock codes, credit card POS terminal entry, public payphone PIN codes.
          </Card>
          <Card>
            <strong>Prevention</strong>
            Shield the keypad or screen with your body or cupped hand while typing. Use privacy screen filters on laptops. Be aware of surroundings in public places.
          </Card>
        </Grid>

        <Hr />

        <Label>Attack 2: Dumpster Diving</Label>
        <BodyText className="mb-2">
          Dumpster diving is the act of searching through discarded trash —
          physical or digital — to find sensitive information such as passwords, login credentials, company directories,
          printed emails, or storage media.
        </BodyText>
        <Grid cols={2}>
          <Card>
            <strong>What can be found</strong>
            Printed password lists, company phone directories, old hard drives, CDs/DVDs, printed emails, bank statements, network diagrams, employee ID badges.
          </Card>
          <Card>
            <strong>Why it works</strong>
            People throw away documents without destroying them. Most dumpsters have no locks. Staff are often unaware of the information value of discarded material.
          </Card>
          <Card>
            <strong>Famous example</strong>
            Jerry Schneider (1968) found Pacific Telephone's equipment ordering documentation in the trash and used it to fraudulently order and resell hundreds of thousands of dollars worth of telephone equipment.
          </Card>
          <Card>
            <strong>Prevention</strong>
            Cross-cut shredding of all paper documents before disposal. Proper erasure/destruction of storage media. Staff training on secure disposal. Locked document bins.
          </Card>
        </Grid>
      </QuestionCard>

      {/* Q13 */}
      <QuestionCard
        id="u2q13"
        badge="Q13"
        badgeVariant="rep"
        marks="4 marks"
        marksVariant="m4"
        title="Describe Piggybacking and Dumpster Diving / Shoulder Surfing in detail."
      >
        <Label>Piggybacking (Tailgating)</Label>
        <BodyText className="mb-2">
          Piggybacking is a physical security attack where an unauthorized person
          gains entry to a restricted area by closely following an authorized person who has used their access card, PIN,
          or credentials to open a door — without using their own authorization.
        </BodyText>
        <Grid cols={2}>
          <Card>
            <strong>How it works</strong>
            The attacker waits near a secured door. When an authorized employee uses their access card, the attacker quickly walks in behind them before the door closes, taking advantage of the employee's social courtesy not to close the door on someone.
          </Card>
          <Card>
            <strong>Wi-Fi Piggybacking</strong>
            A second form involves using another person's wireless Internet connection without their permission. The attacker connects to an unprotected Wi-Fi network owned by a subscriber — sometimes called &quot;Wi-Fi squatting.&quot;
          </Card>
          <Card>
            <strong>Laptop variant</strong>
            An attacker asks to &quot;borrow&quot; an employee's laptop for a few minutes, during which they quickly install malicious software (keylogger, backdoor).
          </Card>
          <Card>
            <strong>Prevention</strong>
            Install door sensors / man-traps (one person per entry). Train employees never to allow tailgating. Use two-factor access (card + PIN). Security cameras at entry points.
          </Card>
        </Grid>
        <Note>
          Key distinction: &quot;Tailgating&quot; implies the authorized person does NOT consent; &quot;Piggybacking&quot; typically implies consent. Both are security threats regardless.
        </Note>

        <Hr />

        <Label>Shoulder Surfing (cross-reference with Q12 for full detail)</Label>
        <BodyText>
          Shoulder surfing is direct observation of someone entering a password, PIN, or sensitive data. It
          exploits physical proximity rather than technical means. Commonly occurs at ATMs, public computers, and mobile
          phones. Prevention: shield your screen/keypad with your body when entering credentials.
        </BodyText>
      </QuestionCard>

      {/* Q14 */}
      <QuestionCard
        id="u2q14"
        badge="Q14"
        badgeVariant="rep"
        marks="4 marks"
        marksVariant="m4"
        title="State the features of (i) DAC — Discretionary Access Control (ii) MAC — Mandatory Access Control."
      >
        <Label>i. Discretionary Access Control (DAC)</Label>
        <BodyText className="mb-2">
          DAC is an access control mechanism where the owner of a resource (file,
          folder, system) has the discretion to decide who can access it and what actions they can perform. Also called
          Identity-Based Access Control (IBAC).
        </BodyText>
        <Grid cols={2}>
          <Card>
            <strong>Owner controls access</strong>
            The user who creates or owns a file or object sets the access permissions. They can grant or revoke access rights to other users at any time.
          </Card>
          <Card>
            <strong>ACL-based</strong>
            Uses Discretionary Access Control Lists (DACLs) — a list of ACEs (Access Control Entries) specifying which users/groups can read, write, or execute each resource.
          </Card>
          <Card>
            <strong>Operating system model</strong>
            Used in UNIX/Linux (rwxr-xr-x file permissions) and Windows. Example: &quot;rw-r--r-- file.txt&quot; means owner can read+write, others can only read.
          </Card>
          <Card>
            <strong>Drawback</strong>
            Relies on end user to set correct security levels — incorrect permissions may be granted. Also, a subject's permissions are inherited by any program they execute (privilege escalation risk).
          </Card>
        </Grid>

        <Hr />

        <Label>ii. Mandatory Access Control (MAC)</Label>
        <BodyText className="mb-2">
          MAC is an access control mechanism where a central policy administrator
          (the system/OS, not the individual user) enforces access rules based on security labels and clearances. Users
          cannot alter access permissions regardless of resource ownership. Also called Rule-Based Access Control.
        </BodyText>
        <Grid cols={2}>
          <Card>
            <strong>Labels and levels</strong>
            Every object (file, laptop, project) is assigned a classification label (e.g., Confidential, Secret, Top Secret). Subjects (users, processes) are assigned a privilege/clearance level.
          </Card>
          <Card>
            <strong>Hierarchy-based</strong>
            Access is only granted if the subject's clearance level is equal to or higher than the object's classification. A &quot;Secret&quot; user cannot access &quot;Top Secret&quot; files.
          </Card>
          <Card>
            <strong>No user override</strong>
            Individual users have no power to modify security policies or grant access. Only the central administrator can make changes — making it far more restrictive than DAC.
          </Card>
          <Card>
            <strong>Use case</strong>
            Used in government, military, and defense systems where strict data confidentiality is critical. Examples: Bell-LaPadula model (confidentiality), Biba model (integrity).
          </Card>
        </Grid>

          <Table
            headers={["Feature", "DAC", "MAC"]}
            rows={[
              ["Who controls access", "Resource owner (user)", "Central system administrator"],
              ["Flexibility", "High — users can change permissions", "Low — no user can override policy"],
              ["Security level", "Lower — dependent on user decisions", "Higher — enforced by system"],
              ["Based on", "Identity of user (IBAC)", "Security labels and clearance levels"],
              ["Common use", "General OS (UNIX, Windows)", "Government/military/defense systems"]
            ]}
          />
      </QuestionCard>

      {/* Q15 */}
      <QuestionCard
        id="u2q15"
        badge="Q15"
        badgeVariant="rep"
        marks="4 marks"
        marksVariant="m4"
        title="Explain the terms Authorization and Authentication with respect to security."
      >
        <Label>Authentication</Label>
        <BodyText className="mb-2">
          Authentication is the process of verifying the identity of a user,
          system, service, or application. It answers the question: &quot;Are you who you claim to be?&quot; It is the first step in
          access control — you must be authenticated before you can be authorized.
        </BodyText>
        <Grid cols={2}>
          <Card>
            <strong>Purpose</strong>
            To prevent unauthorized users from gaining access. It validates that credentials (username, password, biometric) match a registered identity in the system.
          </Card>
          <Card>
            <strong>How it works</strong>
            The entity whose identity needs to be proved is the claimant. The system verifying the identity is the verifier. Authentication succeeds when the claimant's credentials match the verifier's records.
          </Card>
          <Card>
            <strong>Types of authentication factors</strong>
            Something you know (password, PIN) | Something you have (OTP token, smart card) | Something you are (biometric — fingerprint, iris).
          </Card>
          <Card>
            <strong>Authentication attacks</strong>
            Brute force (trial-and-error guessing), Insufficient authentication (site allows access without proper verification), Weak password recovery (attacker can reset another user's password).
          </Card>
        </Grid>
        <Note>
          Example: When you type your Gmail username and password, Google authenticates you — verifying your identity against its database before allowing you in.
        </Note>

        <Hr />

        <Label>Authorization</Label>
        <BodyText className="mb-2">
          Authorization is the process of determining what an already-authenticated user is allowed to do — what resources they can access and what actions they can perform.
          It answers: &quot;What are you allowed to do?&quot; Authorization always comes after authentication.
        </BodyText>
        <Grid cols={2}>
          <Card>
            <strong>Purpose</strong>
            To restrict authenticated users to only the data and actions they are permitted to use. Prevents privilege escalation and unauthorized data access even by legitimate users.
          </Card>
          <Card>
            <strong>How it works</strong>
            The system checks the user's privileges/permissions (stored in an ACL or role definition) and either permits or denies the requested operation on a specific resource.
          </Card>
          <Card>
            <strong>Implementation methods</strong>
            Access Control Lists (ACLs), Role-Based Access Control (RBAC), Attribute-Based Access Control (ABAC), Capability Lists.
          </Card>
          <Card>
            <strong>Principle of least privilege</strong>
            A core authorization principle — users should only be given the minimum access rights needed to perform their job, and nothing more.
          </Card>
        </Grid>

          <Table
            headers={["Aspect", "Authentication", "Authorization"]}
            rows={[
              ["Question answered", "Who are you?", "What can you do?"],
              ["Happens", "First (before authorization)", "Second (after authentication)"],
              ["Based on", "Credentials (password, biometric)", "Permissions / access rights / roles"],
              ["Example", "Login with username + password", "Employee can read files but not delete them"]
            ]}
          />
      </QuestionCard>

      {/* Q16 */}
      <QuestionCard
        id="u2q16"
        badge="Q16"
        badgeVariant="rep"
        marks="2 marks"
        marksVariant="m2"
        title="Identify any four individual user responsibilities in computer security."
      >
        <BodyText className="mb-2">
          Every individual user plays a critical role in maintaining computer security. The four key responsibilities are:
        </BodyText>
        <Step n={1}>
          <strong>Use strong, unique passwords:</strong> Select passwords that are long, complex (mix of letters,
          numbers, symbols), and different for each account. Never write passwords down or share them. Change passwords
          periodically.
        </Step>
        <Step n={2}>
          <strong>Keep software and OS updated:</strong> Install security patches, hotfixes, and service packs
          promptly. Unpatched software is one of the most common entry points for attackers.
        </Step>
        <Step n={3}>
          <strong>Be aware of social engineering and phishing:</strong> Do not click on suspicious links or email
          attachments. Verify the identity of anyone requesting sensitive information before providing it.
        </Step>
        <Step n={4}>
          <strong>Follow secure disposal practices:</strong> Shred sensitive documents before discarding. Erase
          storage media properly. Do not leave sensitive information visible on screen in public areas.
        </Step>

        <Bullet>
          <strong>Bonus:</strong> Lock your workstation when leaving your desk. Report suspicious activity to the
          IT/security team immediately. Use only authorized software and devices on corporate networks.
        </Bullet>
      </QuestionCard>

      {/* Q17 */}
      <QuestionCard
        id="u2q17"
        badge="Q17"
        badgeVariant="rep"
        marks="4 marks"
        marksVariant="m4"
        title="Describe any four password selection criteria (password selection strategies)."
      >
        <BodyText className="mb-2">
          Password selection criteria are guidelines and strategies used to
          create passwords that are hard to guess, hard to crack, yet memorable enough for authorized users. The four main
          strategies are:
        </BodyText>
        <Grid cols={2}>
          <Card>
            <strong>1. User education</strong>
            Inform users about the importance of choosing strong, hard-to-guess passwords. Provide clear guidelines: minimum length (8+ characters), mix of uppercase, lowercase, numbers, and special characters. Warn against using names, birthdays, or common words. Regular reminders and awareness programs reinforce good habits.
          </Card>
          <Card>
            <strong>2. Computer-generated passwords</strong>
            The system generates random, complex passwords rather than allowing user choice. These are highly secure because they are random in nature and follow no predictable pattern. Drawback: they are hard to remember, so users may write them down — introducing a new physical security risk.
          </Card>
          <Card>
            <strong>3. Reactive password checking</strong>
            The system periodically runs its own password-cracking program against the current password database. If any password is found to be easily guessable or weak, the system automatically cancels it and notifies the user to change it. Acts as a proactive housekeeping measure.
          </Card>
          <Card>
            <strong>4. Proactive password checking</strong>
            The most promising approach. Users choose their own passwords but the system evaluates each one in real time and accepts or rejects it based on a strength policy. If the password is too weak (dictionary word, too short, common pattern), the system immediately rejects it and asks the user to try again. Balances security with user autonomy.
          </Card>
        </Grid>
        <Note>
          Additional technique: Salting — the system adds a random value (salt) to each password before
          hashing and storing it. This prevents two users with the same password from having the same stored hash, and
          defeats pre-computed &quot;rainbow table&quot; attacks.
        </Note>
      </QuestionCard>

      <SectionLabel>Part B — New K-Scheme practice questions (high risk for upcoming exams)</SectionLabel>

      {/* NQ6 */}
      <QuestionCard
        id="u2nq6"
        badge="NQ6"
        badgeVariant="new"
        marks="6 marks"
        marksVariant="m6"
        title="Compare DAC, MAC, RBAC, and ABAC on the basis of: security level, flexibility, administration ease, and use case."
      >
        <Label>Overview of all four access control models</Label>
        <Grid cols={2}>
          <Card>
            <strong>DAC — Discretionary Access Control</strong>
            Resource owners set permissions. Access rights are attached to each resource individually. The owner decides who can read, write, or execute their files.
          </Card>
          <Card>
            <strong>MAC — Mandatory Access Control</strong>
            A central authority enforces access based on security labels (Top Secret, Secret, Confidential) and subject clearance levels. No individual user can override policies.
          </Card>
          <Card>
            <strong>RBAC — Role-Based Access Control</strong>
            Access is based on the user's role (job function) in the organization. Users are assigned to roles; roles are assigned permissions. Access changes when the user's role changes.
          </Card>
          <Card>
            <strong>ABAC — Attribute-Based Access Control</strong>
            Access decisions are based on multiple attributes of the user, resource, and environment (e.g., department, time of day, location, device type). Highly granular and flexible.
          </Card>
        </Grid>

        <Hr />

        <Label>Detailed comparison table</Label>
        <Table
          headers={["Feature", "DAC", "MAC", "RBAC", "ABAC"]}
          rows={[
            ["Who decides access", "Resource owner (user)", "Central policy administrator", "System admin assigns roles; roles carry permissions", "Policy engine evaluates multiple attributes automatically"],
            ["Security level", "Low — user errors can expose data", "Very High — no user override possible", "Medium-High — consistent role-based rules", "Very High — fine-grained and context-aware"],
            ["Flexibility", "High — owner can change permissions freely", "Very Low — rigid labels and levels", "Moderate — roles can be updated centrally", "Very High — conditions can be highly customized"],
            ["Administration ease", "Easy for small systems; becomes complex at scale", "Complex — labeling everything requires effort", "Easier at scale — manage roles, not individuals", "Complex — defining and maintaining attribute policies is demanding"],
            ["Scalability", "Poor — managing per-user permissions grows quickly", "Moderate", "Good — add user to role, not to every resource", "Excellent — rules scale via attributes without modifying access lists"],
            ["Based on", "Identity of user", "Security classification labels", "Job role / function", "Combination of attributes (user + resource + environment)"],
            ["Example use case", "UNIX/Linux file permissions, Windows NTFS", "Military, government, intelligence agencies", "Hospital (doctor/nurse/admin roles), corporate IT", "Cloud platforms (AWS IAM policies), Zero Trust security"],
            ["Standard example", "\"Owner can read/write; others read-only\"", "\"Secret-cleared users cannot access Top Secret files\"", "\"All 'Doctors' can view patient records\"", "\"Finance staff can access reports only during 9am–5pm from office IP\""]
          ]}
        />
        <Note>
          Summary for exam: DAC = owner decides. MAC = system enforces labels. RBAC = job role decides.
          ABAC = multiple attributes decide. For modern enterprise security, RBAC and ABAC are preferred over DAC due to
          better scalability and consistency.
        </Note>
      </QuestionCard>

      {/* NQ7 */}
      <QuestionCard
        id="u2nq7"
        badge="NQ7"
        badgeVariant="new"
        marks="4 marks"
        marksVariant="m4"
        title="Explain Multi-factor Authentication (MFA) with a suitable example. Why is MFA more secure than single-factor authentication?"
      >
        <Label>What is Multi-factor Authentication (MFA)?</Label>
        <BodyText className="mb-2">
          Multi-factor Authentication (MFA) is a security mechanism that requires
          a user to provide two or more independent verification factors from different categories to prove their identity
          before gaining access. Even if one factor is compromised, the attacker cannot gain access without the others.
        </BodyText>

        <Label>The three authentication factor categories</Label>
        <Grid cols={3}>
          <Card>
            <strong>Factor 1: Something you know</strong>
            Password, PIN, security question answer, passphrase. This is knowledge-based authentication.
          </Card>
          <Card>
            <strong>Factor 2: Something you have</strong>
            OTP (One-Time Password) sent to phone, hardware token (RSA SecurID), smart card, authenticator app (Google Authenticator).
          </Card>
          <Card>
            <strong>Factor 3: Something you are</strong>
            Biometric: fingerprint scan, iris scan, face recognition, voice recognition. Based on unique physical traits.
          </Card>
        </Grid>

        <Label>Step-by-step example (Online Banking with MFA)</Label>
        <Step n={1}>
          User visits the bank website and enters their username and password. (Factor 1: Something you know)
        </Step>
        <Step n={2}>
          The bank's system verifies the password is correct, then sends a 6-digit OTP to the user's registered
          mobile number via SMS. (Factor 2: Something you have)
        </Step>
        <Step n={3}>
          The user enters the OTP on the website within 30 seconds. Only now is access granted to the bank account.
        </Step>
        <Step n={4}>
          For a high-value transaction (e.g., fund transfer), the bank may additionally ask for a fingerprint scan on
          the mobile app. (Factor 3: Something you are)
        </Step>

        <Hr />

        <Label>Why MFA is more secure than single-factor authentication</Label>
        <Bullet>
          In single-factor authentication, if the password is stolen (via phishing, keylogger, data breach), the
          attacker gains complete access immediately.
        </Bullet>
        <Bullet>
          With MFA, stealing the password alone is not enough. The attacker would also need physical possession of
          the user's phone (for OTP) or the user's biometrics — making attacks exponentially harder.
        </Bullet>
        <Bullet>
          MFA protects against phishing, credential stuffing, brute force attacks, and keyloggers — all of which only
          capture the first factor.
        </Bullet>

        <Note>
          Real-world statistic: Microsoft reports that MFA blocks 99.9% of automated credential-based
          attacks, even when the password has been compromised.
        </Note>
      </QuestionCard>

      {/* NQ8 */}
      <QuestionCard
        id="u2nq8"
        badge="NQ8"
        badgeVariant="new"
        marks="4 marks"
        marksVariant="m4"
        title="Explain Token-based Authentication. What are the types of tokens used in access control systems?"
      >
        <Label>What is Token-based Authentication?</Label>
        <BodyText className="mb-2">
          Token-based authentication is a security mechanism in which a user
          first provides their credentials (username + password), and upon successful verification, the system issues a
          digital token. This token is then used for all subsequent access requests during the session — instead of
          re-sending the password each time. The token proves the user's identity and defines their permissions.
        </BodyText>

        <Label>How it works (step by step)</Label>
        <Step n={1}>
          <strong>Request:</strong> User sends login credentials (username and password) to the authentication server.
        </Step>
        <Step n={2}>
          <strong>Verification:</strong> The server verifies the credentials against the database.
        </Step>
        <Step n={3}>
          <strong>Token issued:</strong> If valid, the server generates a signed token (e.g., JWT — JSON Web Token) and sends it back to the client.
        </Step>
        <Step n={4}>
          <strong>Token used:</strong> For every subsequent request to access a resource, the client includes the token in the request header. The server validates the token without checking the password again.
        </Step>
        <Step n={5}>
          <strong>Expiry:</strong> Tokens have a limited validity period (e.g., 30 minutes). After expiry, re-authentication is required — reducing risk from token theft.
        </Step>

        <Hr />

        <Label>Types of tokens in access control systems</Label>
        <Grid cols={2}>
          <Card>
            <strong>1. Hardware tokens (physical)</strong>
            A small physical device (like a key fob or USB dongle) that generates a time-based OTP or stores a cryptographic key. Example: RSA SecurID token — generates a new 6-digit code every 60 seconds. Must be physically possessed by the user.
          </Card>
          <Card>
            <strong>2. Software tokens (authenticator apps)</strong>
            A mobile app that generates time-based OTPs (TOTP). Example: Google Authenticator, Microsoft Authenticator. Works like a hardware token but runs on a smartphone — no dedicated hardware needed.
          </Card>
          <Card>
            <strong>3. JWT (JSON Web Token)</strong>
            A compact, digitally signed digital token used in web applications and APIs. Contains claims (user ID, roles, expiry time) encoded in Base64. Server validates the signature to trust the token without database lookup on each request.
          </Card>
          <Card>
            <strong>4. Smart card / Magnetic stripe card</strong>
            A physical card containing an embedded chip or magnetic stripe storing authentication credentials. Used in physical access control (office entry) and contactless payment systems. Must be combined with a PIN for two-factor security.
          </Card>
        </Grid>
        <Note>
          Advantage: Token-based authentication is stateless — the server does not need to store session
          data, making it scalable for distributed systems and APIs.
        </Note>
      </QuestionCard>

      {/* NQ9 */}
      <QuestionCard
        id="u2nq9"
        badge="NQ9"
        badgeVariant="new"
        marks="4 marks"
        marksVariant="m4"
        title="Define Authorization. State and explain the goals of Authorization in an information security context."
      >
        <Label>Definition of Authorization</Label>
        <BodyText className="mb-2">
          Authorization is the process of determining and enforcing what an
          authenticated user, process, or system is permitted to do — which resources they can access and what operations
          they can perform on those resources. Authorization always follows authentication. While authentication verifies
          identity, authorization controls capability.
        </BodyText>

        <Label>Goals of Authorization in information security</Label>
        <Step n={1}>
          <strong>Prevent unauthorized access to resources:</strong> Ensure that authenticated users can only access
          data, systems, and services that they have been explicitly permitted to use. For example, a bank teller can
          view account balances but cannot approve large transactions — authorization enforces this boundary.
        </Step>
        <Step n={2}>
          <strong>Enforce the Principle of Least Privilege (PoLP):</strong> Users should only have the minimum
          permissions necessary to perform their specific job tasks, and nothing more. This limits the damage that can
          be done if an account is compromised or if an insider acts maliciously.
        </Step>
        <Step n={3}>
          <strong>Prevent privilege escalation:</strong> Ensure that users cannot gain higher-level permissions than
          they are entitled to. Without proper authorization controls, a regular user might execute commands or access
          files reserved for administrators.
        </Step>
        <Step n={4}>
          <strong>Enable Audit and Accountability:</strong> Authorization systems log all access attempts (both
          successful and denied), creating an audit trail. This supports forensic investigation after a security
          incident and deters insider misuse because users know their actions are recorded.
        </Step>
        <Step n={5}>
          <strong>Separation of Duties (SoD):</strong> Authorization enforces that no single user has complete
          control over a critical process. For example, in financial systems, the person who initiates a payment cannot
          also approve it — preventing fraud. Authorization policies implement this at the system level.
        </Step>

        <Hr />

        <Label>Authorization in the AAA security model</Label>
        <Grid cols={3}>
          <Card>
            <strong>Authentication</strong>
            Verify identity (&quot;Who are you?&quot;). Grants entry into the system.
          </Card>
          <Card>
            <strong>Authorization</strong>
            Determine permissions (&quot;What can you do?&quot;). Controls what authenticated users can access.
          </Card>
          <Card>
            <strong>Audit (Accounting)</strong>
            Record actions (&quot;What did you do?&quot;). Maintains logs of all access events for review and compliance.
          </Card>
        </Grid>
        <Note>
          Example: A hospital employee logs in (Authentication). The system checks their role — &quot;Nurse&quot; —
          and grants access to patient vitals but not billing records (Authorization). All their access events are logged
          in the audit trail (Audit).
        </Note>
      </QuestionCard>
    </div>
  );
}
