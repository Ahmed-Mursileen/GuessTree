// The questions and items of the cyber attack helper, in the same list format as the characters.
// Questions ask what a victim or an administrator would notice.

export const ACCOUNTS = `
Do the login logs show many failed attempts?
  Are the failures spread across many different accounts?
    Had the affected users reused a password that leaked from another site?
      Credential stuffing
      Password spraying
    Are the attempts aimed at a remote desktop service?
      Remote desktop attack
      Brute force
  Did the user's phone lose its signal or show login requests that nobody made?
    Did the phone lose its signal?
      SIM swapping
      MFA fatigue
    Is the sign in the Windows domain logs of a company?
      Is one account asking for tickets to many services?
        Kerberoasting
        Does a login ticket have an impossible lifetime or a user who does not exist?
          Golden ticket
          Pass the hash
      Was something new added, such as an app, a mail rule or a user?
        Was it a rule that forwards emails to an outside address?
          Email forwarding rule
          Was it an app that the user allowed to read the account?
            App consent phishing
            Rogue admin account
        Was the password still the one set by the factory?
          Default password attack
          Session hijacking
`;

export const AVAILABILITY = `
Does the site receive far more traffic than usual?
  Is the traffic mostly one odd kind, such as pings, UDP packets or DNS replies?
    Is the traffic mostly DNS replies that nobody asked for?
      DNS amplification
      Is the traffic mostly ping messages?
        Ping flood
        UDP flood
    Does the traffic look like ordinary page visits?
      HTTP flood
      DDoS
  Are there many half-open connections?
    SYN flood
    Slowloris
`;

export const WEBSITE = `
Did visitors or users notice it in the browser?
  Did a user's account do something that the user did not want?
    Did the user click a button that was hidden under another page?
      Clickjacking
      Cross-site request forgery
    Does every visitor see a page that the attacker changed?
      Website defacement
      Were card details copied from the payment page?
        Web skimming
        Cross-site scripting
  Do the server logs show code or commands inside the input?
    Is it a database command or a system command?
      Is it SQL code?
        SQL injection
        Command injection
      Is it XML that points to an outside file?
        XML external entity attack
        Object injection
    Do the requests ask for files or pages that should be private?
      Do the addresses contain "../" or the name of a file to load?
        Does the server run the file that it was given?
          File inclusion
          Path traversal
        Forced browsing
      Was a strange new file found in the web folder?
        Web shell
        Does the server send requests to its own internal network?
          Server-side request forgery
          Was the software missing a known security update?
            Unpatched software exploit
            HTTP request smuggling
`;

export const NETWORK = `
Do users reach the wrong site or get a certificate warning?
  Does the site's name lead to the wrong IP address?
    Was the registration of the domain name changed?
      Domain hijacking
      DNS spoofing
    Was the name of the site misspelled?
      Typosquatting
      Did the internet routes to the network change?
        BGP hijacking
        Man-in-the-middle
  Is the problem only on Wi-Fi?
    Is there a second Wi-Fi network with the same name?
      Evil twin Wi-Fi
      Wi-Fi jamming
    Do devices get wrong addresses or network settings?
      Do two IP addresses share the same hardware (MAC) address?
        ARP spoofing
        DHCP spoofing
      Does one computer try many ports in a short time?
        Port scanning
        Are there many long and strange DNS requests?
          DNS tunnelling
          Packet sniffing
`;

export const MALWARE = `
Are files locked or destroyed, is the device very slow, or do adverts appear?
  Are files locked or destroyed?
    Is there a demand for payment to unlock files?
      Ransomware
      Wiper
    Is the processor always busy?
      Cryptojacking
      Did it come from a browser add-on?
        Malicious browser extension
        Adware
  Does the program steal or record information?
    Does it record typing, the screen or the microphone?
      Does it record what is typed?
        Keylogger
        Spyware
      Does it change a payment address that was copied?
        Clipboard hijacker
        Password stealer
    Does it hide deep in the system or only in memory?
      Does it live only in memory, without a normal file?
        Fileless malware
        Does it start before the operating system?
          Bootkit
          Rootkit
      Did it come inside trusted software, such as an update or a code package?
        Was it a package that a programmer installed?
          Malicious code package
          Poisoned software update
        Does an outsider control the device?
          Does the device work together with many others to attack or send spam?
            Botnet infection
            Remote access trojan
          Did it spread to other devices without anyone opening it?
            Worm
            Did it start when a document with macros was opened?
              Macro malware
              Did it install when the user only visited a website?
                Drive-by download
                Trojan
`;

export const MESSAGES = `
Did it come by email?
  Was the mailbox flooded with hundreds of emails?
    Email bombing
    Does the message use personal details, such as a name, a job or a real project?
      Does it ask for a payment or for new bank details?
        Business email compromise
        Was the target a senior manager?
          Whaling
          Spear phishing
      Does it ask the user to scan a QR code?
        QR code phishing
        Phishing
  Was it a phone call?
    Did the caller say that the computer has a problem?
      Tech support scam
      Voice phishing (vishing)
    Was it a text message (SMS)?
      SMS phishing (smishing)
      Social media phishing
`;

export const PHYSICAL_AND_DATA = `
Was someone physically there, or was an object stolen or copied?
  Was a card copied?
    Was the card copied without touching it?
      RFID card cloning
      Card skimming
    Was a device or paper taken?
      Was it taken from the rubbish?
        Dumpster diving
        Stolen device
      Did someone follow a member of staff through a door?
        Tailgating
        Was a USB stick left for someone to find?
          USB baiting
          Shoulder surfing
  Did a website or a person trick the user?
    Did a web page ask the user to paste a command?
      Fake CAPTCHA (ClickFix)
      Was a website that the group often visits infected?
        Watering hole
        Pretexting
    Was private data left open to everyone?
      Was a password or key left inside program code?
        Leaked keys in code
        Cloud storage leak
      Was data changed instead of copied?
        Data tampering
        Insider data theft
`;
