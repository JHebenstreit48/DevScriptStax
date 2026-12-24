const legacy = 'Networking/Legacy/ProtocolsAndStatuses';
const legacyUrl = '/networking/legacy/protocols-and-statuses/basics';

/**
 * Menu links whose page already exists under a different name.
 * Without this, a second copy of the page would be created.
 *
 * URL in the menu -> page file inside src/pages/mainTabs
 */
export const pageAliases: Record<string, string> = {
  '/networking/tcp-ip-model/layers/network-access/advanced/physical/negotiation-and-duplex/auto-negotiation':
    'Networking/TCPIPModel/Layers/NetworkAccess/Advanced/Physical/NegotiationAndDuplex/AutoNegAndAutoMDIMDIX.tsx',

  '/network-security/firewalls/basics/fundamentals/rules-and-policies':
    'NetworkSecurity/Firewalls/Basics/Fundamentals/HowFirewallsDecideRules.tsx',

  [`${legacyUrl}/telnet/introduction`]: `${legacy}/Basics/Telnet/TelnetBasics.tsx`,
  [`${legacyUrl}/telnet/ssh-cutover-playbook`]: `${legacy}/Advanced/DecommissionAndMigration/SSHCutoverPlaybook.tsx`,
  [`${legacyUrl}/pop3/mail-pop3-to-imap-migration`]: `${legacy}/Advanced/DecommissionAndMigration/MailPOP3IMAP.tsx`,
  [`${legacyUrl}/rip/introduction`]: `${legacy}/Basics/RIP/RIPOverview.tsx`,
  [`${legacyUrl}/rip/timers`]: `${legacy}/Advanced/RoutingLegacy/RIPTimers.tsx`,
  [`${legacyUrl}/isis/introduction`]: `${legacy}/Basics/ISIS/ISISOverview.tsx`,
  [`${legacyUrl}/isis/pdus`]: `${legacy}/Advanced/RoutingLegacy/ISISPDUs.tsx`,
};