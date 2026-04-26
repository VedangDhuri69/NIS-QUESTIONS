/**
 * src/data/units.js
 *
 * Static metadata for all five course units.
 * This is the single source of truth for unit titles, descriptions,
 * and content summaries used throughout the application.
 *
 * To add a new unit:
 * 1. Add a new object to this array with the next id.
 * 2. Add the corresponding route in src/App.jsx.
 */

const units = [
  {
    id: 1,
    title: "Unit 1: Introduction to Networking",
    description:
      "Explore the foundational concepts of computer networking, including network types, topologies, and the OSI model.",
    contentSummary:
      "This unit covers the basics of networking — how devices communicate, the OSI and TCP/IP models, and the difference between LAN, WAN, and MAN networks.",
    topics: ["OSI Model", "Network Topologies", "LAN / WAN / MAN", "IP Addressing Basics"],
    color: "indigo",
  },
  {
    id: 2,
    title: "Unit 2: Network Protocols",
    description:
      "Dive deep into the protocols that power the internet, including TCP/IP, HTTP, DNS, and DHCP.",
    contentSummary:
      "This unit examines how data travels across networks through standardised protocols, focusing on IP, TCP, UDP, and application-layer services.",
    topics: ["TCP vs UDP", "HTTP / HTTPS", "DNS Resolution", "DHCP & NAT"],
    color: "violet",
  },
  {
    id: 3,
    title: "Unit 3: Network Security",
    description:
      "Learn about cyber threats, attack vectors, and the tools and techniques used to secure modern networks.",
    contentSummary:
      "This unit explores network vulnerabilities, common attack types, and defensive strategies including firewalls, VPNs, and encryption.",
    topics: ["Firewalls & IDS", "Encryption Basics", "Common Attacks", "VPN & Tunneling"],
    color: "sky",
  },
  {
    id: 4,
    title: "Unit 4: Routing & Switching",
    description:
      "Understand how routers and switches direct traffic across networks and the protocols they rely on.",
    contentSummary:
      "This unit covers static and dynamic routing, switching concepts, VLANs, and spanning tree protocol in enterprise environments.",
    topics: ["Static & Dynamic Routing", "VLANs", "Spanning Tree Protocol", "OSPF & RIP"],
    color: "teal",
  },
  {
    id: 5,
    title: "Unit 5: Wireless & Cloud Networking",
    description:
      "Investigate wireless standards, cloud infrastructure, and how modern applications are deployed at scale.",
    contentSummary:
      "This unit wraps up the course by examining Wi-Fi standards, cloud networking models (IaaS, PaaS, SaaS), and SDN principles.",
    topics: ["Wi-Fi Standards (802.11)", "Cloud Models", "SDN Concepts", "Network Virtualisation"],
    color: "amber",
  },
];

export default units;
