// attacks.ts - the starting tree for the cyber attack helper: 16 items, 15 questions.
//
// Questions ask what a victim or an administrator would notice.
// Each note has three lines: what the attack is, a safe first step, and the source.
// The first steps are short summaries in our own words. This is a study project, not a response plan.

import type { Tree } from '../core/tree.ts';
import { ask, item } from './build.ts';

function note(what: string, firstStep: string, source: string): string {
  return `${what}\nFirst step: ${firstStep}\nSource: ${source}`;
}

const bruteForce = item('Brute force', note(
  'Many passwords are guessed against one account until one works.',
  'Lock or rate-limit the account, then turn on multi-factor authentication.',
  'MITRE ATT&CK T1110.001 (Password Guessing)'));

const credentialStuffing = item('Credential stuffing', note(
  'Usernames and passwords leaked from one site are tried on another site.',
  'Reset the passwords of the affected accounts and turn on multi-factor authentication.',
  'MITRE ATT&CK T1110.004; OWASP Credential Stuffing'));

const passwordSpraying = item('Password spraying', note(
  'One common password, or a short list, is tried on many accounts to avoid lockouts.',
  'Reset any account that was opened and turn on multi-factor authentication for all accounts.',
  'MITRE ATT&CK T1110.003; OWASP Password Spraying Attack'));

const dnsSpoofing = item('DNS spoofing', note(
  'False DNS records send people who type the right name to the wrong address.',
  'Stop using the site, compare its address with a trusted DNS server, then clear the false record.',
  'CAPEC-142 (DNS Cache Poisoning); NIST SP 800-81 Rev. 3'));

const manInTheMiddle = item('Man-in-the-middle', note(
  'Someone sits between the user and the real site and can read or change the traffic.',
  'Do not click past the certificate warning. Leave that network and use a trusted one.',
  'MITRE ATT&CK T1557 (Adversary-in-the-Middle); OWASP'));

const ddos = item('DDoS', note(
  'Many machines flood a service with traffic so that real users cannot reach it.',
  'Contact the internet or hosting provider and ask them to filter the traffic upstream.',
  'MITRE ATT&CK T1498; NIST SP 800-61 Rev. 2'));

const sqlInjection = item('SQL injection', note(
  'Database commands are typed into a website input and the database runs them.',
  'Keep the logs and take the affected page offline until its queries use parameters.',
  'OWASP SQL Injection; MITRE ATT&CK T1190'));

const crossSiteScripting = item('Cross-site scripting', note(
  'A script is placed in a trusted web page and runs in the browsers of its visitors.',
  'Take the affected page or input offline until its output is encoded.',
  'OWASP Cross Site Scripting (XSS)'));

const ransomware = item('Ransomware', note(
  'Files are encrypted and money is demanded for the key.',
  'Disconnect the device from the network at once and tell the IT team. Keep backups offline.',
  'MITRE ATT&CK T1486; NIST IR 8374'));

const cryptojacking = item('Cryptojacking', note(
  'A hidden program uses the processor of the device to mine cryptocurrency.',
  'Disconnect the device from the network and run a full malware scan.',
  'MITRE ATT&CK T1496.001; NIST SP 800-83 Rev. 1'));

const worm = item('Worm', note(
  'A program copies itself from machine to machine without any help from a user.',
  'Disconnect the infected machines from the network, then update the others.',
  'NIST SP 800-83 Rev. 1; MITRE ATT&CK T1210'));

const keylogger = item('Keylogger', note(
  'A program or device records what is typed, usually to steal passwords.',
  'Stop typing passwords on that device. Change them from a clean device.',
  'MITRE ATT&CK T1056.001 (Keylogging)'));

const trojan = item('Trojan', note(
  'A harmful program that pretends to be a useful one.',
  'Disconnect the device from the network and run a full malware scan.',
  'NIST SP 800-83 Rev. 1; MITRE ATT&CK T1204.002'));

const spearPhishing = item('Spear phishing', note(
  'A fake message written for one person or one organisation.',
  'Do not reply or click. Check with the sender by phone and report the message to the IT team.',
  'MITRE ATT&CK T1566.001 and T1566.002'));

const phishing = item('Phishing', note(
  'A fake message sent to many people to steal details or make them open something harmful.',
  'Do not reply or click. Report the message. If a password was typed, change it on the real site.',
  'MITRE ATT&CK T1566; NIST Small Business Cybersecurity Corner'));

const insiderDataTheft = item('Insider data theft', note(
  'Someone with a genuine account copies data they are not allowed to take.',
  'Keep the access logs and tell the security team and human resources. Do not confront the person.',
  'MITRE ATT&CK T1052 and T1567; NIST SP 800-61 Rev. 2'));

/** Makes a new copy each time, because operations change the tree in place. */
export function createAttackTree(): Tree {
  const loginAttacks = ask('a-many-accounts', 'Are the failures spread across many different accounts?',
    ask('a-reused', 'Had the affected users reused a password that leaked from another site?',
      credentialStuffing,
      passwordSpraying),
    bruteForce);

  const siteAttacks = ask('a-connection', 'Do users get a certificate warning or the wrong site, while the real server looks healthy?',
    ask('a-wrong-ip', "Does the site's name lead to the wrong IP address?",
      dnsSpoofing,
      manInTheMiddle),
    ask('a-flood', 'Is the site slow or unreachable because of a flood of traffic?',
      ddos,
      ask('a-sql', 'Do the server logs show SQL code inside form fields or web addresses?',
        sqlInjection,
        crossSiteScripting)));

  const harmfulPrograms = ask('a-visible', 'Are files locked, or is the processor always busy?',
    ask('a-ransom', 'Is there a demand for payment to unlock files?',
      ransomware,
      cryptojacking),
    ask('a-spread', 'Did the program spread to other devices without anyone opening it?',
      worm,
      ask('a-keys', 'Does the security scan say that it records what is typed?',
        keylogger,
        trojan)));

  const peopleAttacks = ask('a-message', 'Did it start with a message asking for a click, a file to be opened or private details?',
    ask('a-personal', 'Does the message use personal details, such as a name, a job or a real project?',
      spearPhishing,
      phishing),
    insiderDataTheft);

  // The items above are single objects, so copy them before anyone changes the tree.
  return structuredClone({
    root: ask('a-online', 'Is the main sign on a website, a login page or a connection to a site?',
      ask('a-failed-logins', 'Do the login logs show many failed attempts?', loginAttacks, siteAttacks),
      ask('a-program', 'Was an unknown program found running on a device?', harmfulPrograms, peopleAttacks)),
  });
}
