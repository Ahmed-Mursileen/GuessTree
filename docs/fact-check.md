# Fact check

This file is made by `npm run facts`. Do not edit it by hand.

Please check every answer. Each one must be true and must stay true.
The answers about characters were compared with the introduction of each character's English Wikipedia article on 30 December 2026.
Words such as "mainly" and "well-known" are a judgement, not a fact.

## Answers we are unsure about

| Item | Question | Our answer | Why it is unsure |
|---|---|---|---|
| Allama Iqbal | Is your character a well-known figure of Pakistan? | Yes | He died in 1938, before Pakistan was created. We say yes because he is widely honoured there as its national poet. |
| Fawad Khan | Is your character known mainly for singing? | No | He has also worked as a singer. We say no because he is known mainly for acting. |
| Nusrat Fateh Ali Khan | Was your character already famous before 1990? | Yes | He was well known in Pakistan before 1990, but some players may think of his later fame abroad. |
| Usain Bolt | Is your character known for a team sport? | No | He also ran relays, which are a team event. We say no because sprinting is an individual sport. |
| Darth Vader | Was your character created by a novelist? | No | The novel of the film came out in 1976, before the film. The character was still created by a film-maker. |
| Password spraying | Had the affected users reused a password that leaked from another site? | No | The attacker guesses common passwords, so no leak is needed. A user may still have reused a password by chance. |
| Credential stuffing | Had the affected users reused a password that leaked from another site? | Yes | True by definition, but an administrator may only learn it by asking the users or checking a breach list. |
| Man-in-the-middle | Do users get a certificate warning or the wrong site, while the real server looks healthy? | Yes | Not every such attack causes a certificate warning. |
| Man-in-the-middle | Does the site's name lead to the wrong IP address? | No | False DNS records are one way to get in the middle. Then both names are correct and the tree says DNS spoofing. |
| SQL injection | Do the server logs show SQL code inside form fields or web addresses? | Yes | Web servers usually log addresses. They do not always log what was typed in forms. |
| Cross-site scripting | Do users get a certificate warning or the wrong site, while the real server looks healthy? | No | An injected script can also send visitors to another site. |
| Cryptojacking | Was an unknown program found running on a device? | Yes | Mining can also run inside a web page, with no program on the device. |
| Worm | Are files locked, or is the processor always busy? | No | Some worms slow the device down, and some also lock files (then the tree says ransomware). |
| Keylogger | Was an unknown program found running on a device? | Yes | A hardware keylogger is a small device on the cable, so a scan finds no program. |
| Trojan | Does the security scan say that it records what is typed? | No | Some trojans carry a keylogger. Then the tree gives the more exact name, keylogger. |
| Insider data theft | Is the main sign on a website, a login page or a connection to a site? | No | Data can also be copied out through a website. |

One more point about names: MITRE ATT&CK lists password spraying (T1110.003) and credential stuffing (T1110.004)
as kinds of brute force (T1110). In our tree "Brute force" means guessing many passwords for one account (T1110.001).

## Characters

32 items, 31 questions, height 6 (smallest possible 5), average depth 5.125.

| # | Item | Depth | Answers from the root |
|---|---|---|---|
| 1 | Wasim Akram | 5 | Is your character a well-known figure of Pakistan? **Yes**<br>Is your character known mainly for sport or entertainment? **Yes**<br>Is your character known mainly for sport? **Yes**<br>Is your character known for playing cricket? **Yes**<br>Is your character known mainly as a bowler? **Yes** |
| 2 | Babar Azam | 5 | Is your character a well-known figure of Pakistan? **Yes**<br>Is your character known mainly for sport or entertainment? **Yes**<br>Is your character known mainly for sport? **Yes**<br>Is your character known for playing cricket? **Yes**<br>Is your character known mainly as a bowler? **No** |
| 3 | Jahangir Khan | 5 | Is your character a well-known figure of Pakistan? **Yes**<br>Is your character known mainly for sport or entertainment? **Yes**<br>Is your character known mainly for sport? **Yes**<br>Is your character known for playing cricket? **No**<br>Is your character known for a racket sport? **Yes** |
| 4 | Arshad Nadeem | 5 | Is your character a well-known figure of Pakistan? **Yes**<br>Is your character known mainly for sport or entertainment? **Yes**<br>Is your character known mainly for sport? **Yes**<br>Is your character known for playing cricket? **No**<br>Is your character known for a racket sport? **No** |
| 5 | Nusrat Fateh Ali Khan | 5 | Is your character a well-known figure of Pakistan? **Yes**<br>Is your character known mainly for sport or entertainment? **Yes**<br>Is your character known mainly for sport? **No**<br>Is your character known mainly for singing? **Yes**<br>Was your character already famous before 1990? **Yes** **(UNSURE)** |
| 6 | Atif Aslam | 5 | Is your character a well-known figure of Pakistan? **Yes**<br>Is your character known mainly for sport or entertainment? **Yes**<br>Is your character known mainly for sport? **No**<br>Is your character known mainly for singing? **Yes**<br>Was your character already famous before 1990? **No** |
| 7 | Fawad Khan | 5 | Is your character a well-known figure of Pakistan? **Yes**<br>Is your character known mainly for sport or entertainment? **Yes**<br>Is your character known mainly for sport? **No**<br>Is your character known mainly for singing? **No** **(UNSURE)**<br>Did your character play Maula Jatt in the 2022 film? **Yes** |
| 8 | Mahira Khan | 5 | Is your character a well-known figure of Pakistan? **Yes**<br>Is your character known mainly for sport or entertainment? **Yes**<br>Is your character known mainly for sport? **No**<br>Is your character known mainly for singing? **No**<br>Did your character play Maula Jatt in the 2022 film? **No** |
| 9 | Abdus Salam | 4 | Is your character a well-known figure of Pakistan? **Yes**<br>Is your character known mainly for sport or entertainment? **No**<br>Did your character win a Nobel Prize? **Yes**<br>Is your character known as a scientist? **Yes** |
| 10 | Malala Yousafzai | 4 | Is your character a well-known figure of Pakistan? **Yes**<br>Is your character known mainly for sport or entertainment? **No**<br>Did your character win a Nobel Prize? **Yes**<br>Is your character known as a scientist? **No** |
| 11 | Allama Iqbal | 4 | Is your character a well-known figure of Pakistan? **Yes** **(UNSURE)**<br>Is your character known mainly for sport or entertainment? **No**<br>Did your character win a Nobel Prize? **No**<br>Is your character famous as a poet? **Yes** |
| 12 | Abdul Sattar Edhi | 5 | Is your character a well-known figure of Pakistan? **Yes**<br>Is your character known mainly for sport or entertainment? **No**<br>Did your character win a Nobel Prize? **No**<br>Is your character famous as a poet? **No**<br>Is your character known mainly for running a charity? **Yes** |
| 13 | Muhammad Ali Jinnah | 5 | Is your character a well-known figure of Pakistan? **Yes**<br>Is your character known mainly for sport or entertainment? **No**<br>Did your character win a Nobel Prize? **No**<br>Is your character famous as a poet? **No**<br>Is your character known mainly for running a charity? **No** |
| 14 | Spider-Man | 5 | Is your character a well-known figure of Pakistan? **No**<br>Is your character fictional? **Yes**<br>Is your character a comic-book superhero? **Yes**<br>Is your character from Marvel comics? **Yes**<br>Did your character get powers from a spider bite? **Yes** |
| 15 | Black Panther | 6 | Is your character a well-known figure of Pakistan? **No**<br>Is your character fictional? **Yes**<br>Is your character a comic-book superhero? **Yes**<br>Is your character from Marvel comics? **Yes**<br>Did your character get powers from a spider bite? **No**<br>Is your character from the country of Wakanda? **Yes** |
| 16 | Iron Man | 6 | Is your character a well-known figure of Pakistan? **No**<br>Is your character fictional? **Yes**<br>Is your character a comic-book superhero? **Yes**<br>Is your character from Marvel comics? **Yes**<br>Did your character get powers from a spider bite? **No**<br>Is your character from the country of Wakanda? **No** |
| 17 | Superman | 6 | Is your character a well-known figure of Pakistan? **No**<br>Is your character fictional? **Yes**<br>Is your character a comic-book superhero? **Yes**<br>Is your character from Marvel comics? **No**<br>Does your character have superhuman powers? **Yes**<br>Was your character born on the planet Krypton? **Yes** |
| 18 | Wonder Woman | 6 | Is your character a well-known figure of Pakistan? **No**<br>Is your character fictional? **Yes**<br>Is your character a comic-book superhero? **Yes**<br>Is your character from Marvel comics? **No**<br>Does your character have superhuman powers? **Yes**<br>Was your character born on the planet Krypton? **No** |
| 19 | Batman | 5 | Is your character a well-known figure of Pakistan? **No**<br>Is your character fictional? **Yes**<br>Is your character a comic-book superhero? **Yes**<br>Is your character from Marvel comics? **No**<br>Does your character have superhuman powers? **No** |
| 20 | Harry Potter | 5 | Is your character a well-known figure of Pakistan? **No**<br>Is your character fictional? **Yes**<br>Is your character a comic-book superhero? **No**<br>Was your character created by a novelist? **Yes**<br>Is your character a wizard? **Yes** |
| 21 | James Bond | 5 | Is your character a well-known figure of Pakistan? **No**<br>Is your character fictional? **Yes**<br>Is your character a comic-book superhero? **No**<br>Was your character created by a novelist? **Yes**<br>Is your character a wizard? **No** |
| 22 | Jack Sparrow | 5 | Is your character a well-known figure of Pakistan? **No**<br>Is your character fictional? **Yes**<br>Is your character a comic-book superhero? **No**<br>Was your character created by a novelist? **No**<br>Is your character a pirate? **Yes** |
| 23 | Darth Vader | 5 | Is your character a well-known figure of Pakistan? **No**<br>Is your character fictional? **Yes**<br>Is your character a comic-book superhero? **No**<br>Was your character created by a novelist? **No** **(UNSURE)**<br>Is your character a pirate? **No** |
| 24 | Lionel Messi | 6 | Is your character a well-known figure of Pakistan? **No**<br>Is your character fictional? **No**<br>Is your character known mainly for sport? **Yes**<br>Is your character known for a team sport? **Yes**<br>Is your character known for playing football (soccer)? **Yes**<br>Did your character play football for Argentina? **Yes** |
| 25 | Cristiano Ronaldo | 6 | Is your character a well-known figure of Pakistan? **No**<br>Is your character fictional? **No**<br>Is your character known mainly for sport? **Yes**<br>Is your character known for a team sport? **Yes**<br>Is your character known for playing football (soccer)? **Yes**<br>Did your character play football for Argentina? **No** |
| 26 | Virat Kohli | 5 | Is your character a well-known figure of Pakistan? **No**<br>Is your character fictional? **No**<br>Is your character known mainly for sport? **Yes**<br>Is your character known for a team sport? **Yes**<br>Is your character known for playing football (soccer)? **No** |
| 27 | Serena Williams | 5 | Is your character a well-known figure of Pakistan? **No**<br>Is your character fictional? **No**<br>Is your character known mainly for sport? **Yes**<br>Is your character known for a team sport? **No**<br>Is your character known for playing tennis? **Yes** |
| 28 | Usain Bolt | 6 | Is your character a well-known figure of Pakistan? **No**<br>Is your character fictional? **No**<br>Is your character known mainly for sport? **Yes**<br>Is your character known for a team sport? **No** **(UNSURE)**<br>Is your character known for playing tennis? **No**<br>Is your character known for sprinting? **Yes** |
| 29 | Muhammad Ali (boxer) | 6 | Is your character a well-known figure of Pakistan? **No**<br>Is your character fictional? **No**<br>Is your character known mainly for sport? **Yes**<br>Is your character known for a team sport? **No**<br>Is your character known for playing tennis? **No**<br>Is your character known for sprinting? **No** |
| 30 | Michael Jackson | 5 | Is your character a well-known figure of Pakistan? **No**<br>Is your character fictional? **No**<br>Is your character known mainly for sport? **No**<br>Is your character known mainly for singing? **Yes**<br>Was your character already famous before 1990? **Yes** |
| 31 | Taylor Swift | 5 | Is your character a well-known figure of Pakistan? **No**<br>Is your character fictional? **No**<br>Is your character known mainly for sport? **No**<br>Is your character known mainly for singing? **Yes**<br>Was your character already famous before 1990? **No** |
| 32 | Shah Rukh Khan | 4 | Is your character a well-known figure of Pakistan? **No**<br>Is your character fictional? **No**<br>Is your character known mainly for sport? **No**<br>Is your character known mainly for singing? **No** |

## Cyber attacks

16 items, 15 questions, height 5 (smallest possible 4), average depth 4.125.

| # | Item | Depth | Answers from the root |
|---|---|---|---|
| 1 | Credential stuffing | 4 | Is the main sign on a website, a login page or a connection to a site? **Yes**<br>Do the login logs show many failed attempts? **Yes**<br>Are the failures spread across many different accounts? **Yes**<br>Had the affected users reused a password that leaked from another site? **Yes** **(UNSURE)** |
| 2 | Password spraying | 4 | Is the main sign on a website, a login page or a connection to a site? **Yes**<br>Do the login logs show many failed attempts? **Yes**<br>Are the failures spread across many different accounts? **Yes**<br>Had the affected users reused a password that leaked from another site? **No** **(UNSURE)** |
| 3 | Brute force | 3 | Is the main sign on a website, a login page or a connection to a site? **Yes**<br>Do the login logs show many failed attempts? **Yes**<br>Are the failures spread across many different accounts? **No** |
| 4 | DNS spoofing | 4 | Is the main sign on a website, a login page or a connection to a site? **Yes**<br>Do the login logs show many failed attempts? **No**<br>Do users get a certificate warning or the wrong site, while the real server looks healthy? **Yes**<br>Does the site's name lead to the wrong IP address? **Yes** |
| 5 | Man-in-the-middle | 4 | Is the main sign on a website, a login page or a connection to a site? **Yes**<br>Do the login logs show many failed attempts? **No**<br>Do users get a certificate warning or the wrong site, while the real server looks healthy? **Yes** **(UNSURE)**<br>Does the site's name lead to the wrong IP address? **No** **(UNSURE)** |
| 6 | DDoS | 4 | Is the main sign on a website, a login page or a connection to a site? **Yes**<br>Do the login logs show many failed attempts? **No**<br>Do users get a certificate warning or the wrong site, while the real server looks healthy? **No**<br>Is the site slow or unreachable because of a flood of traffic? **Yes** |
| 7 | SQL injection | 5 | Is the main sign on a website, a login page or a connection to a site? **Yes**<br>Do the login logs show many failed attempts? **No**<br>Do users get a certificate warning or the wrong site, while the real server looks healthy? **No**<br>Is the site slow or unreachable because of a flood of traffic? **No**<br>Do the server logs show SQL code inside form fields or web addresses? **Yes** **(UNSURE)** |
| 8 | Cross-site scripting | 5 | Is the main sign on a website, a login page or a connection to a site? **Yes**<br>Do the login logs show many failed attempts? **No**<br>Do users get a certificate warning or the wrong site, while the real server looks healthy? **No** **(UNSURE)**<br>Is the site slow or unreachable because of a flood of traffic? **No**<br>Do the server logs show SQL code inside form fields or web addresses? **No** |
| 9 | Ransomware | 4 | Is the main sign on a website, a login page or a connection to a site? **No**<br>Was an unknown program found running on a device? **Yes**<br>Are files locked, or is the processor always busy? **Yes**<br>Is there a demand for payment to unlock files? **Yes** |
| 10 | Cryptojacking | 4 | Is the main sign on a website, a login page or a connection to a site? **No**<br>Was an unknown program found running on a device? **Yes** **(UNSURE)**<br>Are files locked, or is the processor always busy? **Yes**<br>Is there a demand for payment to unlock files? **No** |
| 11 | Worm | 4 | Is the main sign on a website, a login page or a connection to a site? **No**<br>Was an unknown program found running on a device? **Yes**<br>Are files locked, or is the processor always busy? **No** **(UNSURE)**<br>Did the program spread to other devices without anyone opening it? **Yes** |
| 12 | Keylogger | 5 | Is the main sign on a website, a login page or a connection to a site? **No**<br>Was an unknown program found running on a device? **Yes** **(UNSURE)**<br>Are files locked, or is the processor always busy? **No**<br>Did the program spread to other devices without anyone opening it? **No**<br>Does the security scan say that it records what is typed? **Yes** |
| 13 | Trojan | 5 | Is the main sign on a website, a login page or a connection to a site? **No**<br>Was an unknown program found running on a device? **Yes**<br>Are files locked, or is the processor always busy? **No**<br>Did the program spread to other devices without anyone opening it? **No**<br>Does the security scan say that it records what is typed? **No** **(UNSURE)** |
| 14 | Spear phishing | 4 | Is the main sign on a website, a login page or a connection to a site? **No**<br>Was an unknown program found running on a device? **No**<br>Did it start with a message asking for a click, a file to be opened or private details? **Yes**<br>Does the message use personal details, such as a name, a job or a real project? **Yes** |
| 15 | Phishing | 4 | Is the main sign on a website, a login page or a connection to a site? **No**<br>Was an unknown program found running on a device? **No**<br>Did it start with a message asking for a click, a file to be opened or private details? **Yes**<br>Does the message use personal details, such as a name, a job or a real project? **No** |
| 16 | Insider data theft | 3 | Is the main sign on a website, a login page or a connection to a site? **No** **(UNSURE)**<br>Was an unknown program found running on a device? **No**<br>Did it start with a message asking for a click, a file to be opened or private details? **No** |

## Notes shown with each attack

The first steps are short summaries in our own words, based on the source named under each one.

**Credential stuffing**  
Usernames and passwords leaked from one site are tried on another site.  
First step: Reset the passwords of the affected accounts and turn on multi-factor authentication.  
Source: MITRE ATT&CK T1110.004; OWASP Credential Stuffing

**Password spraying**  
One common password, or a short list, is tried on many accounts to avoid lockouts.  
First step: Reset any account that was opened and turn on multi-factor authentication for all accounts.  
Source: MITRE ATT&CK T1110.003; OWASP Password Spraying Attack

**Brute force**  
Many passwords are guessed against one account until one works.  
First step: Lock or rate-limit the account, then turn on multi-factor authentication.  
Source: MITRE ATT&CK T1110.001 (Password Guessing)

**DNS spoofing**  
False DNS records send people who type the right name to the wrong address.  
First step: Stop using the site, compare its address with a trusted DNS server, then clear the false record.  
Source: CAPEC-142 (DNS Cache Poisoning); NIST SP 800-81 Rev. 3

**Man-in-the-middle**  
Someone sits between the user and the real site and can read or change the traffic.  
First step: Do not click past the certificate warning. Leave that network and use a trusted one.  
Source: MITRE ATT&CK T1557 (Adversary-in-the-Middle); OWASP

**DDoS**  
Many machines flood a service with traffic so that real users cannot reach it.  
First step: Contact the internet or hosting provider and ask them to filter the traffic upstream.  
Source: MITRE ATT&CK T1498; NIST SP 800-61 Rev. 2

**SQL injection**  
Database commands are typed into a website input and the database runs them.  
First step: Keep the logs and take the affected page offline until its queries use parameters.  
Source: OWASP SQL Injection; MITRE ATT&CK T1190

**Cross-site scripting**  
A script is placed in a trusted web page and runs in the browsers of its visitors.  
First step: Take the affected page or input offline until its output is encoded.  
Source: OWASP Cross Site Scripting (XSS)

**Ransomware**  
Files are encrypted and money is demanded for the key.  
First step: Disconnect the device from the network at once and tell the IT team. Keep backups offline.  
Source: MITRE ATT&CK T1486; NIST IR 8374

**Cryptojacking**  
A hidden program uses the processor of the device to mine cryptocurrency.  
First step: Disconnect the device from the network and run a full malware scan.  
Source: MITRE ATT&CK T1496.001; NIST SP 800-83 Rev. 1

**Worm**  
A program copies itself from machine to machine without any help from a user.  
First step: Disconnect the infected machines from the network, then update the others.  
Source: NIST SP 800-83 Rev. 1; MITRE ATT&CK T1210

**Keylogger**  
A program or device records what is typed, usually to steal passwords.  
First step: Stop typing passwords on that device. Change them from a clean device.  
Source: MITRE ATT&CK T1056.001 (Keylogging)

**Trojan**  
A harmful program that pretends to be a useful one.  
First step: Disconnect the device from the network and run a full malware scan.  
Source: NIST SP 800-83 Rev. 1; MITRE ATT&CK T1204.002

**Spear phishing**  
A fake message written for one person or one organisation.  
First step: Do not reply or click. Check with the sender by phone and report the message to the IT team.  
Source: MITRE ATT&CK T1566.001 and T1566.002

**Phishing**  
A fake message sent to many people to steal details or make them open something harmful.  
First step: Do not reply or click. Report the message. If a password was typed, change it on the real site.  
Source: MITRE ATT&CK T1566; NIST Small Business Cybersecurity Corner

**Insider data theft**  
Someone with a genuine account copies data they are not allowed to take.  
First step: Keep the access logs and tell the security team and human resources. Do not confront the person.  
Source: MITRE ATT&CK T1052 and T1567; NIST SP 800-61 Rev. 2
