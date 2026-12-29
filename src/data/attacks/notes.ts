// One line for each attack: name | what it is | a safe first step | source.
// The first steps are short summaries in our own words. This is a study project, not a response plan.

const LINES = `
Credential stuffing | Usernames and passwords leaked from one site are tried on another site. | Reset the passwords of the affected accounts and turn on multi-factor authentication. | MITRE ATT&CK T1110.004; OWASP Credential Stuffing
Password spraying | One common password, or a short list, is tried on many accounts to avoid lockouts. | Reset any account that was opened and turn on multi-factor authentication for all accounts. | MITRE ATT&CK T1110.003; OWASP Password Spraying Attack
Remote desktop attack | Someone tries to log in through a remote desktop service that is open to the internet. | Close remote desktop to the internet, or allow it only through a VPN. | MITRE ATT&CK T1021.001 and T1133
Brute force | Many passwords are guessed against one account until one works. | Lock or rate-limit the account, then turn on multi-factor authentication. | MITRE ATT&CK T1110.001 (Password Guessing)
SIM swapping | The attacker moves the victim's phone number to another SIM card to receive login codes. | Call the mobile company from another phone and block the number. | MITRE ATT&CK T1451 (SIM Card Swap)
MFA fatigue | The attacker has the password and sends login requests until the user accepts one. | Refuse the requests and change the password at once. | MITRE ATT&CK T1621
Kerberoasting | An attacker asks for service tickets and cracks the service passwords offline. | Change the service account passwords to long random ones. | MITRE ATT&CK T1558.003; CAPEC-509
Golden ticket | An attacker makes false Kerberos tickets with the master key of the Windows domain. | Call the security team. The domain's master key (krbtgt) must be reset twice. | MITRE ATT&CK T1558.001
Pass the hash | An attacker logs in with a stolen password hash and never learns the password. | Disconnect the affected machine and reset the passwords of its administrators. | MITRE ATT&CK T1550.002; CAPEC-644
Email forwarding rule | A hidden mailbox rule sends copies of emails to the attacker. | Delete the rule, change the password and sign out all devices. | MITRE ATT&CK T1114.003
App consent phishing | A harmful app asks for access to an account, and the user clicks Allow. | Remove the app's access in the account settings. | MITRE ATT&CK T1528
Rogue admin account | The attacker makes a new account to come back later. | Disable the account and check what it did in the logs. | MITRE ATT&CK T1136
Default password attack | The attacker logs in with the factory password of a device. | Change the password and check the device settings. | MITRE ATT&CK T1078.001; CAPEC-70
Session hijacking | A stolen session cookie lets the attacker use an account without the password. | Sign out of all sessions, then change the password. | MITRE ATT&CK T1539; OWASP Session Hijacking
DNS amplification | Small false requests make DNS servers send large replies to the victim. | Ask the internet provider to filter the traffic upstream. | MITRE ATT&CK T1498.002; CAPEC-490
Ping flood | The victim receives more ping messages than it can answer. | Limit or block ping messages at the firewall. | CAPEC-487 (ICMP Flood)
UDP flood | UDP packets are sent to many ports until the line or server is full. | Ask the internet provider to filter the traffic upstream. | CAPEC-486; MITRE ATT&CK T1498.001
HTTP flood | Many machines request pages at the same time, like a huge crowd of visitors. | Turn on rate limits, or a challenge page from the hosting provider. | CAPEC-488; MITRE ATT&CK T1499.002
DDoS | Many machines flood a service with traffic so that real users cannot reach it. | Contact the internet or hosting provider and ask them to filter the traffic upstream. | MITRE ATT&CK T1498; NIST SP 800-61 Rev. 2
SYN flood | The attacker starts many connections and never finishes them. | Turn on SYN cookies and call the hosting provider. | CAPEC-482 (TCP Flood); MITRE ATT&CK T1499.001
Slowloris | A few machines keep many connections open by sending data very slowly. | Set shorter time limits and limit the connections for each address. | CAPEC-469 (HTTP DoS); MITRE ATT&CK T1499
Clickjacking | A hidden page lies over a visible one, so a click does something else. | Log out of the site. The owner must forbid other pages from framing it. | OWASP Clickjacking; CAPEC-103
Cross-site request forgery | Another site makes the browser send a request while the user is logged in. | Undo the change and log out. The owner must add a secret token to each form. | OWASP CSRF; CAPEC-62
Website defacement | The attacker replaces a page with their own message. | Take the site offline, keep a copy for evidence and restore a clean backup. | MITRE ATT&CK T1491.002
Web skimming | A script on the payment page copies card details. | Take the payment page offline and tell the payment provider. | MITRE ATT&CK T1056.003 (Web Portal Capture)
Cross-site scripting | A script is placed in a trusted web page and runs in the browsers of its visitors. | Take the affected page or input offline until its output is encoded. | OWASP Cross Site Scripting (XSS)
SQL injection | Database commands are typed into a website input and the database runs them. | Keep the logs and take the affected page offline until its queries use parameters. | OWASP SQL Injection; MITRE ATT&CK T1190
Command injection | System commands are typed into a website input and the server runs them. | Take the page offline and keep the logs. | OWASP Command Injection; CAPEC-88
XML external entity attack | An XML file makes the server read a private file or another address. | Turn off external entities in the XML reader. | OWASP XXE Processing
Object injection | The server rebuilds an object from data that the attacker changed. | Take the feature offline. Do not load objects from users. | CAPEC-586
File inclusion | The server is made to load and run a file that the attacker chose. | Take the page offline and check the server for new files. | CAPEC-252
Path traversal | An address with "../" reaches files outside the web folder. | Block the requests and check which files were read. | OWASP Path Traversal; CAPEC-126
Forced browsing | Someone guesses the address of a private page that has no access check. | Add an access check and read the logs to see what was opened. | OWASP Forced Browsing; CAPEC-87
Web shell | A file on the server lets the attacker run commands through the browser. | Disconnect the server, keep a copy for evidence and call the security team. | MITRE ATT&CK T1505.003; CAPEC-650
Server-side request forgery | The server is made to send requests to its own internal network. | Block outgoing requests from the server except the ones it needs. | OWASP SSRF; CAPEC-664
Unpatched software exploit | A known weakness is used because an update was not installed. | Install the update, or take the service offline until you can. | MITRE ATT&CK T1190
HTTP request smuggling | Two servers read the same request in different ways, and a second request hides inside. | Call the hosting provider. Update both servers. | CAPEC-33
Domain hijacking | The attacker takes control of a domain name at the company that registers it. | Call the registrar and lock the domain. | MITRE ATT&CK T1584.001
DNS spoofing | False DNS records send people who type the right name to the wrong address. | Stop using the site, compare its address with a trusted DNS server, then clear the false record. | CAPEC-142 (DNS Cache Poisoning); NIST SP 800-81 Rev. 3
Typosquatting | A false site uses a name that is very close to the real one. | Close the page. If a password was typed, change it on the real site. | CAPEC-630; MITRE ATT&CK T1583.001
BGP hijacking | Another network announces the victim's addresses, so traffic takes the wrong route. | Call the internet provider to correct the routes. | NIST SP 800-189
Man-in-the-middle | Someone sits between the user and the real site and can read or change the traffic. | Do not click past the certificate warning. Leave that network and use a trusted one. | MITRE ATT&CK T1557 (Adversary-in-the-Middle); OWASP
Evil twin Wi-Fi | A false Wi-Fi network copies the name of a real one. | Disconnect, delete the saved network and use mobile data. | MITRE ATT&CK T1557.004; CAPEC-615
Wi-Fi jamming | Radio signals or false messages push devices off the Wi-Fi. | Use a cable and tell the network team where it happens. | CAPEC-604
ARP spoofing | One device pretends to have the address of another device on the local network. | Disconnect the device that sends the false messages. | MITRE ATT&CK T1557.002
DHCP spoofing | A false server gives devices wrong network settings. | Find the false server and unplug it. Then renew the settings. | MITRE ATT&CK T1557.003; CAPEC-697
Port scanning | A computer looks for open services before an attack. | Block the address and close services that are not needed. | MITRE ATT&CK T1046; CAPEC-300
DNS tunnelling | Data is hidden inside DNS requests to get past the firewall. | Disconnect the device that sends the requests. | MITRE ATT&CK T1071.004
Packet sniffing | Someone on the network reads traffic that is not encrypted. | Use encrypted connections and change passwords that were sent openly. | MITRE ATT&CK T1040; CAPEC-157
Ransomware | Files are encrypted and money is demanded for the key. | Disconnect the device from the network at once and tell the IT team. Keep backups offline. | MITRE ATT&CK T1486; NIST IR 8374
Wiper | The program destroys data and asks for nothing. | Disconnect the device and protect the backups. | MITRE ATT&CK T1485 and T1561
Cryptojacking | A hidden program uses the processor of the device to mine cryptocurrency. | Disconnect the device from the network and run a full malware scan. | MITRE ATT&CK T1496.001; NIST SP 800-83 Rev. 1
Malicious browser extension | A browser add-on reads pages or changes them. | Remove the add-on and change the passwords that were used. | MITRE ATT&CK T1176; CAPEC-698
Adware | A program shows adverts that the user did not ask for. | Remove the program and run a malware scan. | CAPEC-185 (Malicious Software Download)
Keylogger | A program or device records what is typed, usually to steal passwords. | Stop typing passwords on that device. Change them from a clean device. | MITRE ATT&CK T1056.001 (Keylogging)
Spyware | A program secretly records the screen, the microphone or the camera. | Disconnect the device and run a full malware scan. | MITRE ATT&CK T1113 and T1123
Clipboard hijacker | The program replaces a copied payment address with the attacker's address. | Stop payments and check the address by hand. Then run a malware scan. | MITRE ATT&CK T1115; CAPEC-637
Password stealer | The program takes passwords that are saved in the browser. | Change the passwords from a clean device and sign out all sessions. | MITRE ATT&CK T1555.003
Fileless malware | Harmful code runs in memory through normal system tools. | Disconnect the device, but leave it on, because the evidence is in memory. | MITRE ATT&CK T1059.001 and T1027.011
Bootkit | The program starts before the operating system, so normal scans may miss it. | Disconnect the device. The IT team must reinstall it from clean media. | MITRE ATT&CK T1542.003
Rootkit | The program hides itself and other programs from the system. | Disconnect the device. The IT team must reinstall it. | MITRE ATT&CK T1014; CAPEC-552
Malicious code package | A programmer installs a code package that has harmful code in it. | Remove the package and change the keys on that computer. | MITRE ATT&CK T1195.001; CAPEC-538
Poisoned software update | The attacker puts harmful code into a real program before it is sent to users. | Stop the update and follow the advice of the software maker. | MITRE ATT&CK T1195.002
Botnet infection | The device is one of many that obey the attacker. | Disconnect the device and run a full malware scan. | MITRE ATT&CK T1583.005
Remote access trojan | The attacker sees the screen and controls the device from far away. | Disconnect the device from the network and call the IT team. | MITRE ATT&CK T1219
Worm | A program copies itself from machine to machine without any help from a user. | Disconnect the infected machines from the network, then update the others. | NIST SP 800-83 Rev. 1; MITRE ATT&CK T1210
Macro malware | A document asks the user to turn on macros, which then run harmful code. | Close the document, disconnect the device and run a scan. | MITRE ATT&CK T1059.005 and T1204.002
Drive-by download | A web page installs a program without asking the user. | Disconnect the device, run a scan and update the browser. | MITRE ATT&CK T1189
Trojan | A harmful program that pretends to be a useful one. | Disconnect the device from the network and run a full malware scan. | NIST SP 800-83 Rev. 1; MITRE ATT&CK T1204.002
Email bombing | Hundreds of emails hide one important message, such as a payment notice. | Look for messages from your bank and tell the IT team. | MITRE ATT&CK T1667
Business email compromise | A message that seems to come from a manager or supplier asks for money. | Do not pay. Call the person on a number that you already know. | MITRE ATT&CK T1657 (Financial Theft)
Whaling | Spear phishing that is aimed at a senior manager. | Do not reply or click. Check by phone and report the message. | MITRE ATT&CK T1566; CAPEC-163
Spear phishing | A fake message written for one person or one organisation. | Do not reply or click. Check with the sender by phone and report the message to the IT team. | MITRE ATT&CK T1566.001 and T1566.002
QR code phishing | A QR code leads to a false login page. | Do not scan it. If a password was typed, change it on the real site. | MITRE ATT&CK T1660
Phishing | A fake message sent to many people to steal details or make them open something harmful. | Do not reply or click. Report the message. If a password was typed, change it on the real site. | MITRE ATT&CK T1566; NIST Small Business Cybersecurity Corner
Tech support scam | A caller pretends to be support staff and asks for control of the computer. | End the call. If the caller had control, disconnect the computer. | MITRE ATT&CK T1566.004 and T1219
Voice phishing (vishing) | A caller pretends to be a bank or an office to get details. | End the call and ring the official number. | MITRE ATT&CK T1566.004
SMS phishing (smishing) | A text message has a link to a false page. | Do not open the link. Report the message and delete it. | MITRE ATT&CK T1660; CAPEC-164
Social media phishing | A false message comes through a social network or chat app. | Do not click. Report the account that sent it. | MITRE ATT&CK T1566.003
RFID card cloning | A contactless card is copied from a short distance. | Cancel the card and check the entry logs. | CAPEC-399
Card skimming | A hidden reader on a machine copies the magnetic strip of a card. | Call the bank and block the card. | CAPEC-397
Dumpster diving | Someone finds useful papers or disks in the rubbish. | List what was thrown away and change any passwords on it. | CAPEC-406
Stolen device | A laptop or phone with data on it is stolen. | Lock or erase it from far away and change its passwords. | CAPEC-507 (Physical Theft)
Tailgating | Someone walks through a locked door behind a member of staff. | Tell the security desk and check the visitor list. | CAPEC-390 (Bypassing Physical Security)
USB baiting | A USB stick with harmful files is left for someone to find. | Do not plug it in. Give it to the IT team. | MITRE ATT&CK T1091
Shoulder surfing | Someone watches the screen or the keyboard. | Change the password that was seen. | CAPEC-508
Fake CAPTCHA (ClickFix) | A false check page tells the user to paste a command into the computer. | Do not paste it. If you did, disconnect the device and call the IT team. | MITRE ATT&CK T1204.004
Watering hole | The attacker infects a website that the target group often visits. | Stop visiting the site and scan the devices that did. | MITRE ATT&CK T1189
Pretexting | The attacker invents a story to get information from a person. | Give no more details. Check who the person is through an official number. | CAPEC-407
Leaked keys in code | A password or key is left in program code that others can read. | Cancel the key and make a new one. Deleting the line is not enough. | MITRE ATT&CK T1552.001
Cloud storage leak | Files in online storage can be opened by anyone. | Make the storage private and check the logs to see who opened it. | MITRE ATT&CK T1530
Data tampering | Someone changes stored data, such as marks or payments. | Keep the logs and compare the data with a backup. | MITRE ATT&CK T1565.001
Insider data theft | Someone with a genuine account copies data they are not allowed to take. | Keep the access logs and tell the security team and human resources. Do not confront the person. | MITRE ATT&CK T1052 and T1567; NIST SP 800-61 Rev. 2
`;

/** The note of each attack by name, in three lines. */
export const ATTACK_NOTES: Record<string, string> = {};
for (const line of LINES.trim().split('\n')) {
  const [name, what, firstStep, source] = line.split(' | ');
  ATTACK_NOTES[name] = `${what}\nFirst step: ${firstStep}\nSource: ${source}`;
}
