# Fact check

This file is made by `npm run facts`. Do not edit it by hand.

Every answer must be true and must stay true. To read an item's answers, follow the lines up from its name.
The answers were compared with English Wikipedia articles on 30 December 2026, partly by a script that looked for
countries, titles and years on both sides of each question. That finds many mistakes, but not all of them.
Words such as "mainly" and "well-known" are a judgement, not a fact.

These people had no article there, so please check them yourself: Shahbaz Ahmed, Kaleemullah Khan, Zaid Ali T, Irfan Junejo, Ducky Bhai, Junaid Akram, Nimra Ahmad.

Politicians are left out on purpose, because our rules do not allow questions about politics.

## Answers we are unsure about

| Item | Question | Our answer | Why it is unsure |
|---|---|---|---|
| Allama Iqbal | Is your character a well-known figure of Pakistan? | Yes | He died in 1938, before Pakistan was created. We say yes because he is honoured there as its national poet. |
| Saadat Hasan Manto | Is your character a well-known figure of Pakistan? | Yes | He wrote most of his work in India and moved to Lahore in 1948. Both countries claim him. |
| Mirza Ghalib | Is your character a well-known figure of Pakistan? | No | He lived in Delhi and died in 1869. He is loved in Pakistan too, so a player may say yes. |
| Amir Khan (boxer) | Is your character a well-known figure of Pakistan? | No | He is British, from a Pakistani family. |
| Pikachu | Does your character come from a comic, an animation or a video game? | Yes | Pokémon began as a video game. We ask about anime first, and he is in the anime too. |
| Burka Avenger | Is your character from a Pakistani or Indian cartoon? | Yes | She is a Pakistani cartoon hero, and some players may call her a comic hero. |
| Zuko | Is your character a child aged twelve or younger? | No | He is sixteen in the story. |
| Percy Jackson | Is your character a human? | Yes | He is half human and half god. |
| Darth Vader | Is your character a robot or an alien creature? | No | He is a human with many machine parts. |
| Vegeta | Was your character an enemy of Goku at first? | Yes | True at the start. Later he fights on the same side. |
| Catwoman | Was your character first created as a villain? | Yes | She is often a hero today. |
| Harley Quinn | Was your character first created as a villain? | Yes | She is often a hero today. |
| Moon Knight | Does your character have supernatural powers? | Yes | This depends on the story. In some comics he has no powers. |
| Abida Parveen | Is your character known mainly for qawwali? | No | She sings Sufi poems and ghazals. Some people also call her a qawwali singer. |
| Arooj Aftab | Was your character already famous before 2010? | No | Some of her early songs were shared online before 2010. |
| Fahad Mustafa | Is your character known mainly as a comedian, a TV host or a film-maker? | Yes | He is also a drama actor. We say yes because of Jeeto Pakistan. |
| Humayun Saeed | Was your character already a film star before 2000? | No | He had one film in 1999, but he became famous later. |
| Imran Khan | Is your character known mainly for sport? | Yes | He later became a politician. We ask only about cricket. |
| Jacques Kallis | Is your character a bowler or an all-rounder? | Yes | He batted more than he bowled, but he is known as an all-rounder. |
| Johan Cruyff | Is your character a midfielder? | No | He played as a forward and sometimes in midfield. |
| Lamine Yamal | Is your character a midfielder? | No | He is a winger, which most people count as a forward. |
| Bob Marley | Is your character best known as a member of a band or group? | No | His band was called the Wailers. We say no because he is known by his own name. |
| Michael Jackson | Is your character best known as a member of a band or group? | No | He began in the Jackson 5. We say no because he is known as a solo singer. |
| Beyoncé | Is your character best known as a member of a band or group? | No | She began in Destiny’s Child. We say no because she is known as a solo singer. |
| Will Smith | Is your character known mainly for action, martial arts or superhero films? | No | He has made many action films and many others. |
| Dwayne Johnson (The Rock) | Is your character known mainly for sport? | No | He was a wrestler first. We say no because he is now known for films. |
| J. Robert Oppenheimer | Did your character win a Nobel Prize? | No | He was nominated but never won. |
| Ertugrul | Is your character linked to the Ottoman Empire? | Yes | He was the father of its founder. The TV character is based on him. |
| Password spraying | Had the affected users reused a password that leaked from another site? | No | The attacker guesses common passwords, so no leak is needed. A user may still have reused one by chance. |
| Man-in-the-middle | Do users reach the wrong site or get a certificate warning? | Yes | Not every such attack causes a certificate warning. |
| Man-in-the-middle | Does the site's name lead to the wrong IP address? | No | False DNS records are one way to get in the middle. Then the tree says DNS spoofing. |
| Evil twin Wi-Fi | Do users reach the wrong site or get a certificate warning? | No | Users of a false network can also see a warning. |
| DDoS | Does the traffic look like ordinary page visits? | No | The other floods in this group are kinds of DDoS. This name means mixed traffic from many machines. |
| SYN flood | Does the site receive far more traffic than usual? | No | A large SYN flood also brings much traffic. The half-open connections are the clearer sign. |
| SQL injection | Do the server logs show code or commands inside the input? | Yes | Web servers do not always log what was typed in forms. |
| Cross-site scripting | Did visitors or users notice it in the browser? | Yes | Some scripts run without any visible sign. |
| Keylogger | Was a harmful or unknown program found on a device? | Yes | A hardware keylogger is a small device on the cable, so a scan finds no program. |
| Trojan | Does the program steal or record information? | No | Some trojans also steal data. Then the tree gives the more exact name. |
| Insider data theft | Is the main sign on a website, an online account or the network? | No | Data can also be copied out through a website. |

One more point about names: MITRE ATT&CK lists password spraying (T1110.003) and credential stuffing (T1110.004)
as kinds of brute force (T1110). In our tree "Brute force" means guessing many passwords for one account (T1110.001).

## Characters

819 items, 818 questions, height 14 (smallest possible 10), average depth 10.27.

```text
Is your character fictional (not a real person)?
  YES  Does your character come from a comic, an animation or a video game?
    YES  Is your character from an anime, or from Marvel or DC comics?
      YES  Is your character from Marvel or DC comics?
        YES  Is your character from Marvel?
          YES  Did your character appear in the film Avengers: Endgame?
            YES  Does your character come from another planet or world?
              YES  Was your character one of the heroes in the first Guardians of the Galaxy film?
                YES  Does your character look like an animal or a plant?
                  YES  Does your character look like a tree?
                    YES  [Groot]
                    NO   [Rocket Raccoon]
                  NO   Is your character a daughter of Thanos?
                    YES  [Gamora]
                    NO   [Drax]
                NO   Is your character from Asgard?
                  YES  Is your character the god of thunder?
                    YES  [Thor]
                    NO   [Loki]
                  NO   [Thanos]
              NO   Was your character one of the Avengers in the first Avengers film (2012)?
                YES  Is your character a scientist or an inventor?
                  YES  Does your character turn into a green giant?
                    YES  [Hulk]
                    NO   [Iron Man]
                  NO   Does your character carry a round shield?
                    YES  [Captain America]
                    NO   Is your character known for a bow and arrows?
                      YES  [Hawkeye]
                      NO   [Black Widow]
                NO   Is your character named after an animal, an insect or a spider?
                  YES  Is your character named after an insect or a spider?
                    YES  Can your character shrink?
                      YES  [Ant-Man]
                      NO   [Spider-Man]
                    NO   Is your character the king of Wakanda?
                      YES  [Black Panther]
                      NO   [Falcon]
                  NO   Does your character use magic?
                    YES  Was your character a surgeon?
                      YES  [Doctor Strange]
                      NO   [Scarlet Witch]
                    NO   Does your character have a metal arm or an eye patch?
                      YES  Does your character have a metal arm?
                        YES  [Winter Soldier]
                        NO   [Nick Fury]
                      NO   Is your character the leader of the Guardians of the Galaxy?
                        YES  [Star-Lord]
                        NO   [Captain Marvel]
            NO   Is your character part of the X-Men films?
              YES  Does your character control metal, the weather or minds?
                YES  Does your character control the weather?
                  YES  [Storm]
                  NO   Does your character control metal?
                    YES  [Magneto]
                    NO   [Professor X]
                NO   Does your character heal very quickly?
                  YES  Does your character have metal claws?
                    YES  [Wolverine]
                    NO   [Deadpool]
                  NO   Does your character shoot beams from the eyes?
                    YES  [Cyclops]
                    NO   [Mystique]
              NO   Is your character mainly an enemy of the heroes?
                YES  Is your character an enemy of Spider-Man?
                  YES  Is your character an alien creature that joins with a human?
                    YES  [Venom]
                    NO   [Green Goblin]
                  NO   [Doctor Doom]
                NO   Does your character have supernatural powers?
                  YES  Is your character linked to an Egyptian god?
                    YES  [Moon Knight]
                    NO   Does your character hunt vampires?
                      YES  [Blade]
                      NO   [Ghost Rider]
                  NO   Is your character a teenager from a Pakistani family?
                    YES  [Ms. Marvel (Kamala Khan)]
                    NO   Does your character work as a lawyer?
                      YES  [Daredevil]
                      NO   [The Punisher]
          NO   Was your character first created as a villain?
            YES  Is your character a woman?
              YES  Does your character use plants as weapons?
                YES  [Poison Ivy]
                NO   Is your character a cat burglar?
                  YES  [Catwoman]
                  NO   [Harley Quinn]
              NO   Are your character's crimes about jokes, riddles or fear?
                YES  Does your character look like a clown?
                  YES  [The Joker]
                  NO   Does your character leave riddles?
                    YES  [The Riddler]
                    NO   [Scarecrow]
                NO   Does your character have a scarred face or a breathing mask?
                  YES  Does your character toss a coin to decide?
                    YES  [Two-Face]
                    NO   [Bane]
                  NO   Is your character the main enemy of Superman?
                    YES  [Lex Luthor]
                    NO   [The Penguin]
            NO   Does your character live in Gotham City?
              YES  Is your character a young partner of Batman?
                YES  Is your character a girl or a woman?
                  YES  [Batgirl]
                  NO   [Robin]
                NO   Is your character a butler?
                  YES  [Alfred Pennyworth]
                  NO   [Batman]
              NO   Was your character born on the planet Krypton?
                YES  Is your character a girl or a woman?
                  YES  [Supergirl]
                  NO   [Superman]
                NO   Is your character linked to old myths or magic?
                  YES  Does your character rule a kingdom under the sea?
                    YES  [Aquaman]
                    NO   Does your character say a magic word to change from a boy into a hero?
                      YES  [Shazam]
                      NO   [Wonder Woman]
                  NO   Does your character use a ring or a bow?
                    YES  Does your character get power from a ring?
                      YES  [Green Lantern]
                      NO   [Green Arrow]
                    NO   Is your character the fastest runner of all?
                      YES  [The Flash]
                      NO   [Cyborg]
        NO   Is your character from Naruto, Dragon Ball, One Piece, Pokémon or Doraemon?
          YES  Is your character from Naruto or Dragon Ball?
            YES  Is your character from Naruto?
              YES  Was your character a member of Team 7 as a child?
                YES  Does your character carry a nine-tailed fox inside?
                  YES  [Naruto Uzumaki]
                  NO   Is your character from the Uchiha clan?
                    YES  [Sasuke Uchiha]
                    NO   [Sakura Haruno]
                NO   Is your character from the Uchiha clan?
                  YES  Is your character the older brother of Sasuke?
                    YES  [Itachi Uchiha]
                    NO   [Madara Uchiha]
                  NO   [Kakashi Hatake]
              NO   Was your character an enemy of Goku at first?
                YES  Is your character the prince of the Saiyans?
                  YES  [Vegeta]
                  NO   [Frieza]
                NO   Is your character the son of Goku?
                  YES  [Gohan]
                  NO   [Goku]
            NO   Is your character from One Piece?
              YES  Does your character fight mainly with swords or kicks?
                YES  Does your character fight with three swords?
                  YES  [Roronoa Zoro]
                  NO   [Sanji]
                NO   Can your character stretch like rubber?
                  YES  [Monkey D. Luffy]
                  NO   Is your character a reindeer?
                    YES  [Tony Tony Chopper]
                    NO   [Nami]
              NO   Is your character from Pokémon?
                YES  Is your character a human?
                  YES  [Ash Ketchum]
                  NO   Does your character use electric attacks?
                    YES  [Pikachu]
                    NO   [Meowth]
                NO   Is your character a robot cat?
                  YES  [Doraemon]
                  NO   Does your character wear glasses?
                    YES  [Nobita]
                    NO   Is your character a girl?
                      YES  [Shizuka]
                      NO   [Gian]
          NO   Is your character from Attack on Titan, Demon Slayer, Jujutsu Kaisen, Death Note or Bleach?
            YES  Is your character from Attack on Titan or Demon Slayer?
              YES  Is your character from Attack on Titan?
                YES  Can your character turn into a titan?
                  YES  [Eren Yeager]
                  NO   Does your character wear a red scarf?
                    YES  [Mikasa Ackerman]
                    NO   [Levi Ackerman]
                NO   Did your character turn into a demon?
                  YES  [Nezuko Kamado]
                  NO   Does your character have yellow hair?
                    YES  [Zenitsu Agatsuma]
                    NO   [Tanjiro Kamado]
              NO   Is your character from Jujutsu Kaisen?
                YES  Is your character a teacher who covers his eyes?
                  YES  [Satoru Gojo]
                  NO   Is your character the King of Curses?
                    YES  [Ryomen Sukuna]
                    NO   [Yuji Itadori]
                NO   Is your character from Death Note?
                  YES  Is your character a god of death?
                    YES  [Ryuk]
                    NO   Is your character the detective who hunts Kira?
                      YES  [L]
                      NO   [Light Yagami]
                  NO   [Ichigo Kurosaki]
            NO   Is your character from One-Punch Man, My Hero Academia or Hunter x Hunter?
              YES  Is your character from One-Punch Man?
                YES  Is your character bald?
                  YES  [Saitama]
                  NO   [Genos]
                NO   Is your character from Hunter x Hunter?
                  YES  Does your character have white hair?
                    YES  [Killua Zoldyck]
                    NO   [Gon Freecss]
                  NO   Is your character called the Symbol of Peace?
                    YES  [All Might]
                    NO   [Izuku Midoriya (Deku)]
              NO   Is your character from a Studio Ghibli film, Shin-chan or Spy x Family?
                YES  Is your character from a Studio Ghibli film?
                  YES  Is your character a human girl?
                    YES  [Chihiro]
                    NO   [Totoro]
                  NO   Is your character from Spy x Family?
                    YES  Is your character a spy?
                      YES  [Loid Forger]
                      NO   [Anya Forger]
                    NO   [Shin-chan]
                NO   Is your character a detective or a bounty hunter?
                  YES  Is your character trapped in the body of a child?
                    YES  [Detective Conan]
                    NO   [Spike Spiegel]
                  NO   Is your character a robot, or part human and part ghoul?
                    YES  Is your character a robot?
                      YES  [Astro Boy]
                      NO   [Ken Kaneki]
                    NO   Is your character an alchemist?
                      YES  [Edward Elric]
                      NO   Does your character fight in a sailor uniform?
                        YES  [Sailor Moon]
                        NO   [Lelouch]
      NO   Is your character best known from a video game?
        YES  Is your character known for fighting with guns?
          YES  Is your character from a Grand Theft Auto (GTA) game?
            YES  Is your character from GTA V?
              YES  Is your character a retired bank robber with a wife and two children?
                YES  [Michael De Santa]
                NO   Does your character live in a trailer in the desert?
                  YES  [Trevor Philips]
                  NO   [Franklin Clinton]
              NO   Is your character from GTA San Andreas?
                YES  [Carl Johnson (CJ)]
                NO   Is your character from GTA Vice City?
                  YES  [Tommy Vercetti]
                  NO   [Niko Bellic]
            NO   Is your character mainly a soldier or a government agent?
              YES  Is your character from Call of Duty?
                YES  Does your character wear a skull mask?
                  YES  [Ghost (Call of Duty)]
                  NO   [Captain Price]
                NO   Does your character fight zombies?
                  YES  [Leon Kennedy]
                  NO   Does your character wear green armour and a helmet?
                    YES  [Master Chief]
                    NO   [Solid Snake]
              NO   Is your character from The Last of Us?
                YES  Is your character immune to the infection?
                  YES  [Ellie]
                  NO   [Joel]
                NO   Does your character hunt for treasure in old ruins?
                  YES  Is your character a woman?
                    YES  [Lara Croft]
                    NO   [Nathan Drake]
                  NO   Is your character an outlaw in the Wild West?
                    YES  [Arthur Morgan]
                    NO   Does your character have a barcode on the back of the head?
                      YES  [Agent 47]
                      NO   [Max Payne]
          NO   Is your character from a Nintendo game?
            YES  Is your character a human or an elf-like person?
              YES  Is your character a princess?
                YES  Is your character from the Mario games?
                  YES  [Princess Peach]
                  NO   [Princess Zelda]
                NO   Is your character a plumber?
                  YES  Does your character wear a green cap?
                    YES  [Luigi]
                    NO   [Mario]
                  NO   [Link]
              NO   Does your character have a shell or a saddle?
                YES  Does your character kidnap Princess Peach?
                  YES  [Bowser]
                  NO   [Yoshi]
                NO   Is your character a gorilla?
                  YES  [Donkey Kong]
                  NO   [Kirby]
            NO   Does your character look like a human?
              YES  Is your character from Street Fighter, Mortal Kombat or Tekken?
                YES  Is your character from Mortal Kombat?
                  YES  Does your character use ice?
                    YES  [Sub-Zero]
                    NO   [Scorpion]
                  NO   Is your character from Street Fighter?
                    YES  Is your character a woman?
                      YES  [Chun-Li]
                      NO   [Ryu]
                    NO   [Jin Kazama]
                NO   Does your character fight gods or hunt monsters?
                  YES  Is your character a Spartan warrior called the God of War?
                    YES  [Kratos]
                    NO   [Geralt of Rivia]
                  NO   Is your character from a mobile game or a block-building game?
                    YES  Is your character made of blocks?
                      YES  [Steve (Minecraft)]
                      NO   [Jake (Subway Surfers)]
                    NO   Is your character an assassin with a hood?
                      YES  [Ezio Auditore]
                      NO   Can your character turn back time with a dagger?
                        YES  [The Prince (Prince of Persia)]
                        NO   [Cloud Strife]
              NO   Is your character an animal?
                YES  Is your character a hedgehog?
                  YES  [Sonic the Hedgehog]
                  NO   Is your character a fox?
                    YES  [Tails]
                    NO   [Red (Angry Birds)]
                NO   Is your character meant to scare or hurt the player?
                  YES  Does your character explode?
                    YES  [Creeper (Minecraft)]
                    NO   [Freddy Fazbear]
                  NO   Does your character eat dots in a maze?
                    YES  [Pac-Man]
                    NO   [Crewmate (Among Us)]
        NO   Is your character best known from a full-length animated film?
          YES  Is your character a human?
            YES  Is your character a princess or a queen?
              YES  Is your character from Frozen?
                YES  Does your character have ice powers?
                  YES  [Elsa]
                  NO   [Anna]
                NO   Does your character have a cruel stepmother?
                  YES  Does your character lose a glass slipper?
                    YES  [Cinderella]
                    NO   [Snow White]
                  NO   Does your character have very long magic hair?
                    YES  [Rapunzel]
                    NO   Does your character have a pet tiger?
                      YES  [Jasmine]
                      NO   [Belle]
              NO   Is your character a girl or a woman?
                YES  Does your character sail across the ocean?
                  YES  [Moana]
                  NO   [Mulan]
                NO   Does your character fly on a magic carpet?
                  YES  [Aladdin]
                  NO   Does your character become friends with a dragon?
                    YES  [Hiccup]
                    NO   [Gru]
            NO   Is your character an animal or a fish?
              YES  Does your character live in the sea?
                YES  Does your character forget things quickly?
                  YES  [Dory]
                  NO   [Nemo]
                NO   Is your character from The Lion King?
                  YES  Is your character the villain?
                    YES  [Scar]
                    NO   [Simba]
                  NO   Is your character from Shrek?
                    YES  Does your character wear boots and a hat?
                      YES  [Puss in Boots]
                      NO   [Donkey (Shrek)]
                    NO   Does your character do kung fu?
                      YES  [Po (Kung Fu Panda)]
                      NO   Is your character a rat who cooks?
                        YES  [Remy (Ratatouille)]
                        NO   [Sid (Ice Age)]
              NO   Is your character a toy, a robot or a car?
                YES  Is your character a toy?
                  YES  Is your character a cowboy?
                    YES  [Woody]
                    NO   [Buzz Lightyear]
                  NO   Is your character a racing car?
                    YES  [Lightning McQueen]
                    NO   Does your character clean up rubbish on Earth?
                      YES  [WALL-E]
                      NO   [Baymax]
                NO   Is your character a dragon or a mermaid?
                  YES  Is your character a dragon?
                    YES  [Toothless]
                    NO   [Ariel]
                  NO   Is your character made of snow?
                    YES  [Olaf]
                    NO   [Shrek]
          NO   Is your character a human?
            YES  Is your character from The Simpsons, Family Guy or Rick and Morty?
              YES  Is your character from The Simpsons?
                YES  Is your character the father of the family?
                  YES  [Homer Simpson]
                  NO   [Bart Simpson]
                NO   Is your character from Family Guy?
                  YES  Is your character a baby?
                    YES  [Stewie Griffin]
                    NO   [Peter Griffin]
                  NO   Is your character an old scientist?
                    YES  [Rick Sanchez]
                    NO   [Morty Smith]
              NO   Is your character from a Pakistani or Indian cartoon?
                YES  Is your character from Pakistan?
                  YES  Is your character a teacher who fights with books and pens?
                    YES  [Burka Avenger]
                    NO   [Commander Safeguard]
                  NO   Is your character a strong boy who loves laddus?
                    YES  [Chhota Bheem]
                    NO   Does your character love samosas?
                      YES  [Motu]
                      NO   [Patlu]
                NO   Is your character a child aged twelve or younger?
                  YES  Does your character have special powers?
                    YES  Is your character one of the Powerpuff Girls?
                      YES  Does your character have black hair?
                        YES  [Buttercup]
                        NO   [Blossom]
                      NO   Can your character control air?
                        YES  [Aang]
                        NO   [Ben 10]
                    NO   Does your character have a secret laboratory?
                      YES  [Dexter (Dexter's Laboratory)]
                      NO   Does your character explore with a monkey called Boots?
                        YES  [Dora the Explorer]
                        NO   [Phineas Flynn]
                  NO   Is your character known for fighting?
                    YES  Does your character become strong by eating spinach?
                      YES  [Popeye]
                      NO   Does your character control fire?
                        YES  [Zuko]
                        NO   [Kim Possible]
                    NO   Does your character live in the Stone Age?
                      YES  [Fred Flintstone]
                      NO   Does your character solve mysteries with a dog?
                        YES  [Shaggy Rogers]
                        NO   [Johnny Bravo]
            NO   Does your character live under the sea in Bikini Bottom?
              YES  Does your character work at the Krusty Krab?
                YES  Is your character the owner?
                  YES  [Mr. Krabs]
                  NO   Does your character cook Krabby Patties?
                    YES  [SpongeBob SquarePants]
                    NO   [Squidward Tentacles]
                NO   Is your character a starfish?
                  YES  [Patrick Star]
                  NO   [Plankton]
              NO   Is your character from Disney or Looney Tunes?
                YES  Is your character a bird?
                  YES  Is your character a duck?
                    YES  Does your character wear a sailor suit?
                      YES  [Donald Duck]
                      NO   [Daffy Duck]
                    NO   Does your character run very fast and say "beep beep"?
                      YES  [Road Runner]
                      NO   [Tweety]
                  NO   Is your character a mouse or a dog?
                    YES  Is your character a mouse?
                      YES  [Mickey Mouse]
                      NO   [Goofy]
                    NO   Does your character love carrots?
                      YES  [Bugs Bunny]
                      NO   [Perry the Platypus]
                NO   Is your character a pet cat?
                  YES  Does your character chase a mouse called Jerry?
                    YES  [Tom]
                    NO   Does your character love lasagne?
                      YES  [Garfield]
                      NO   [Oggy]
                  NO   Is your character a dog?
                    YES  Does your character solve mysteries with friends?
                      YES  [Scooby-Doo]
                      NO   [Courage the Cowardly Dog]
                    NO   Is your character a mouse?
                      YES  [Jerry]
                      NO   Is your character a pig?
                        YES  [Peppa Pig]
                        NO   [Pink Panther]
    NO   Is your character from Harry Potter, Star Wars or The Lord of the Rings?
      YES  Is your character from Harry Potter?
        YES  Is your character a pupil in the same year as Harry?
          YES  Is your character one of Harry's two best friends?
            YES  Is your character a girl?
              YES  [Hermione Granger]
              NO   [Ron Weasley]
            NO   Does your character have a scar like a lightning bolt?
              YES  [Harry Potter]
              NO   [Draco Malfoy]
          NO   Was your character headmaster of Hogwarts at some time?
            YES  Did your character teach Potions?
              YES  [Severus Snape]
              NO   [Albus Dumbledore]
            NO   Is your character half giant?
              YES  [Rubeus Hagrid]
              NO   [Lord Voldemort]
        NO   Is your character from Star Wars?
          YES  Is your character a robot or an alien creature?
            YES  Is your character a robot?
              YES  Is your character gold and shaped like a human?
                YES  [C-3PO]
                NO   [R2-D2]
              NO   Is your character small and green?
                YES  [Yoda]
                NO   [Chewbacca]
            NO   Is your character known for using a lightsaber?
              YES  Does your character wear a black helmet and mask?
                YES  [Darth Vader]
                NO   Is your character the son of Anakin Skywalker?
                  YES  [Luke Skywalker]
                  NO   [Obi-Wan Kenobi]
              NO   Is your character a princess?
                YES  [Princess Leia]
                NO   [Han Solo]
          NO   Is your character a hobbit, or was he one long ago?
            YES  Did your character have the Ring for many years before Frodo?
              YES  Did your character go on a journey with thirteen dwarves?
                YES  [Bilbo Baggins]
                NO   [Gollum]
              NO   Does your character work as a gardener?
                YES  [Samwise Gamgee]
                NO   [Frodo Baggins]
            NO   Is your character a wizard or the Dark Lord?
              YES  Is your character a wizard?
                YES  [Gandalf]
                NO   [Sauron]
              NO   Is your character an elf?
                YES  [Legolas]
                NO   [Aragorn]
      NO   Is your character best known from a TV series?
        YES  Is your character from a sitcom (a funny series)?
          YES  Is your character from Friends?
            YES  Is your character Monica's brother or husband?
              YES  Does your character study dinosaurs?
                YES  [Ross Geller]
                NO   [Chandler Bing]
              NO   Is your character an actor who loves food?
                YES  [Joey Tribbiani]
                NO   [Rachel Green]
            NO   Is your character from The Office?
              YES  Is your character the boss?
                YES  [Michael Scott]
                NO   [Dwight Schrute]
              NO   Is your character from a British or Pakistani series?
                YES  Is your character from a Pakistani series?
                  YES  [Momo (Bulbulay)]
                  NO   [Mr. Bean]
                NO   Is your character a physicist?
                  YES  [Sheldon Cooper]
                  NO   [Barney Stinson]
          NO   Is your character from Game of Thrones or Breaking Bad?
            YES  Is your character from Game of Thrones?
              YES  Did your character grow up with the Stark family?
                YES  Is your character a girl?
                  YES  [Arya Stark]
                  NO   [Jon Snow]
                NO   Does your character have dragons?
                  YES  [Daenerys Targaryen]
                  NO   Is your character a queen?
                    YES  [Cersei Lannister]
                    NO   [Tyrion Lannister]
              NO   Is your character a lawyer?
                YES  [Saul Goodman]
                NO   Was your character a chemistry teacher?
                  YES  [Walter White]
                  NO   [Jesse Pinkman]
            NO   Is your character from Money Heist?
              YES  Does your character plan the robbery from outside?
                YES  [The Professor (Money Heist)]
                NO   Is your character a woman?
                  YES  [Tokyo (Money Heist)]
                  NO   [Berlin (Money Heist)]
              NO   Is your character a child or a teenager?
                YES  Is your character from Stranger Things?
                  YES  Can your character move things with her mind?
                    YES  [Eleven]
                    NO   [Dustin Henderson]
                  NO   [Wednesday Addams]
                NO   Is your character a criminal or a killer?
                  YES  Does your character lead a gang in Birmingham?
                    YES  [Thomas Shelby]
                    NO   [Dexter Morgan]
                  NO   Does your character play deadly games for money?
                    YES  [Seong Gi-hun (Squid Game)]
                    NO   [Jack Bauer]
        NO   Is your character a human?
          YES  Is your character from a South Asian film or story?
            YES  Is your character from a Hindi film?
              YES  Is your character the bandit in Sholay?
                YES  [Gabbar Singh]
                NO   Is your character an engineering student in 3 Idiots?
                  YES  [Rancho (3 Idiots)]
                  NO   [Munna Bhai]
              NO   Does your character carry a magic bag called Zanbeel?
                YES  [Umro Ayyar]
                NO   Does your character fight with a gandasa?
                  YES  [Maula Jatt]
                  NO   [Baahubali]
            NO   Is your character mainly a spy, a soldier, a detective or a criminal?
              YES  Is your character mainly a criminal, an outlaw or a killer?
                YES  Is your character a mafia or drug boss?
                  YES  Is your character known as the Godfather?
                    YES  [Vito Corleone]
                    NO   [Tony Montana]
                  NO   Did your character live hundreds of years ago?
                    YES  Is your character a pirate?
                      YES  [Jack Sparrow]
                      NO   [Robin Hood]
                    NO   Is your character a villain?
                      YES  Is your character the enemy of Sherlock Holmes?
                        YES  [Professor Moriarty]
                        NO   [Hannibal Lecter]
                      NO   Does your character love fast cars and family?
                        YES  [Dominic Toretto]
                        NO   [John Wick]
                NO   Is your character from the Sherlock Holmes stories?
                  YES  Is your character a doctor?
                    YES  [Dr. Watson]
                    NO   [Sherlock Holmes]
                  NO   Is your character a British spy?
                    YES  [James Bond]
                    NO   Did your character fight in the Vietnam War?
                      YES  [Rambo]
                      NO   [Ethan Hunt]
              NO   Is your character a child or a teenager?
                YES  Is your character a girl?
                  YES  Does your character fight in the Hunger Games?
                    YES  [Katniss Everdeen]
                    NO   Does your character fall in love with a vampire?
                      YES  [Bella Swan]
                      NO   [Alice (Alice in Wonderland)]
                  NO   Is your character a boy who never grows up?
                    YES  [Peter Pan]
                    NO   [Percy Jackson]
                NO   Is your character from a science fiction film?
                  YES  Does your character take the red pill?
                    YES  [Neo]
                    NO   [Cooper (Interstellar)]
                  NO   Is your character an adventurer or a masked hero?
                    YES  Does your character wear a black mask?
                      YES  [Zorro]
                      NO   Was your character raised by apes?
                        YES  [Tarzan]
                        NO   [Indiana Jones]
                    NO   Is your character known for boxing or running?
                      YES  Is your character a boxer?
                        YES  [Rocky Balboa]
                        NO   [Forrest Gump]
                      NO   Does your character own a chocolate factory?
                        YES  [Willy Wonka]
                        NO   [Jack Dawson (Titanic)]
          NO   Is your character meant to be scary?
            YES  Is your character a doll or a clown?
              YES  Is your character a doll?
                YES  [Chucky]
                NO   [Pennywise]
              NO   Is your character a vampire?
                YES  [Dracula]
                NO   [Frankenstein's Monster]
            NO   Is your character a giant creature?
              YES  Is your character an ape?
                YES  [King Kong]
                NO   [Godzilla]
              NO   Is your character a machine or a puppet?
                YES  Was your character sent from the future?
                  YES  [The Terminator]
                  NO   [Pinocchio]
                NO   Is your character a vampire?
                  YES  [Edward Cullen]
                  NO   [E.T.]
  NO   Is your character a well-known figure of Pakistan?
    YES  Is your character known mainly for sport?
      YES  Is your character a cricketer?
        YES  Is your character mainly a bowler?
          YES  Is your character a spin bowler?
            YES  Did your character play for Pakistan before 2000?
              YES  Does your character bowl leg spin?
                YES  [Abdul Qadir]
                NO   [Saqlain Mushtaq]
              NO   Did your character play for the women's team?
                YES  [Sana Mir]
                NO   [Saeed Ajmal]
            NO   Did your character play for Pakistan before 2000?
              YES  Is your character called the Sultan of Swing or the hero of The Oval in 1954?
                YES  Is your character called the Sultan of Swing?
                  YES  [Wasim Akram]
                  NO   [Fazal Mahmood]
                NO   Is your character called the Rawalpindi Express?
                  YES  [Shoaib Akhtar]
                  NO   [Waqar Younis]
              NO   Does your character bowl with the left arm?
                YES  Did your character take three top wickets in the 2017 Champions Trophy final?
                  YES  [Mohammad Amir]
                  NO   Is your character famous for a fast spell to Shane Watson in the 2015 World Cup?
                    YES  [Wahab Riaz]
                    NO   [Shaheen Shah Afridi]
                NO   Did your character play for Pakistan before 2018?
                  YES  Was your character player of the tournament in the 2017 Champions Trophy?
                    YES  [Hasan Ali]
                    NO   [Umar Gul]
                  NO   Did your character hit two sixes in the last over against Afghanistan in the 2022 Asia Cup?
                    YES  [Naseem Shah]
                    NO   [Haris Rauf]
          NO   Is your character known as an all-rounder or a wicketkeeper?
            YES  Is your character a wicketkeeper?
              YES  Did your character play for Pakistan before 2000?
                YES  Did your character play in the 1992 World Cup final?
                  YES  [Moin Khan]
                  NO   [Rashid Latif]
                NO   Was your character captain when Pakistan won the 2017 Champions Trophy?
                  YES  [Sarfaraz Ahmed]
                  NO   Did your character play for Pakistan before 2010?
                    YES  [Kamran Akmal]
                    NO   [Mohammad Rizwan]
              NO   Does your character have the nickname "Boom Boom" or "The Professor"?
                YES  Is your character called "Boom Boom"?
                  YES  [Shahid Afridi]
                  NO   [Mohammad Hafeez]
                NO   Did your character play for Pakistan before 1997?
                  YES  Was your character captain when Pakistan won the 1992 World Cup?
                    YES  [Imran Khan]
                    NO   [Abdul Razzaq]
                  NO   Does your character bowl leg spin?
                    YES  [Shadab Khan]
                    NO   Did your character play for the women's team?
                      YES  [Fatima Sana]
                      NO   [Shoaib Malik]
            NO   Did your character play for Pakistan before 2000?
              YES  Was your character in the team that won the 1992 World Cup?
                YES  Did your character hit a six off the last ball in Sharjah in 1986?
                  YES  [Javed Miandad]
                  NO   [Inzamam-ul-Haq]
                NO   Did your character score 194 against India in 1997?
                  YES  [Saeed Anwar]
                  NO   Did your character score 337 in a Test match in 1958?
                    YES  [Hanif Mohammad]
                    NO   [Zaheer Abbas]
              NO   Does your character bat with the left hand?
                YES  Did your character play for the women's team?
                  YES  [Bismah Maroof]
                  NO   Did your character score 210 not out against Zimbabwe in 2018?
                    YES  [Fakhar Zaman]
                    NO   [Saim Ayub]
                NO   Did your character score 313 against Sri Lanka in 2009?
                  YES  [Younis Khan]
                  NO   Was your character captain when Pakistan became the top Test team in 2016?
                    YES  [Misbah-ul-Haq]
                    NO   [Babar Azam]
        NO   Does your character's sport use a ball?
          YES  Is your character a hockey player?
            YES  Did your character play for Pakistan before 1985?
              YES  Is your character called the Flying Horse?
                YES  [Samiullah Khan]
                NO   [Hassan Sardar]
              NO   Is your character famous for scoring from penalty corners?
                YES  [Sohail Abbas]
                NO   [Shahbaz Ahmed]
            NO   Is your character a squash player?
              YES  Did your character win the British Open ten times in a row?
                YES  [Jahangir Khan]
                NO   [Jansher Khan]
              NO   Is your character a tennis player?
                YES  [Aisam-ul-Haq Qureshi]
                NO   Is your character a snooker player?
                  YES  [Muhammad Asif]
                  NO   [Kaleemullah Khan]
          NO   Is your character a mountain climber?
            YES  Was your character the first Pakistani man or woman to climb Mount Everest?
              YES  Did your character climb it in 2000?
                YES  [Nazir Sabir]
                NO   [Samina Baig]
              NO   Was your character in the first winter climb of Nanga Parbat?
                YES  [Muhammad Ali Sadpara]
                NO   [Naila Kiani]
            NO   Does your character throw the javelin?
              YES  [Arshad Nadeem]
              NO   Did your character win a boxing medal at the 1988 Olympics?
                YES  [Hussain Shah]
                NO   [Muhammad Waseem]
      NO   Is your character known mainly for music, films, TV or online videos?
        YES  Is your character known mainly for music?
          YES  Was your character already famous before 1990?
            YES  Is your character known mainly for ghazals?
              YES  Is your character known for singing "Hum Dekhenge"?
                YES  [Iqbal Bano]
                NO   Is your character known for "Chupke Chupke Raat Din"?
                  YES  [Ghulam Ali]
                  NO   [Mehdi Hassan]
              NO   Is your character a pop singer?
                YES  Is your character known for "Dil Dil Pakistan"?
                  YES  [Junaid Jamshed]
                  NO   [Nazia Hassan]
                NO   Is your character known for "Lambi Judai" or for Saraiki songs?
                  YES  Is your character known for "Lambi Judai"?
                    YES  [Reshma]
                    NO   [Attaullah Khan Esakhelvi]
                  NO   Is your character called Malika-e-Tarannum?
                    YES  [Noor Jehan]
                    NO   Is your character known mainly for qawwali?
                      YES  [Nusrat Fateh Ali Khan]
                      NO   [Abida Parveen]
            NO   Was your character already famous before 2010?
              YES  Is your character known for "Billo De Ghar" or "Boohey Barian"?
                YES  Is your character known for "Billo De Ghar"?
                  YES  [Abrar-ul-Haq]
                  NO   [Hadiqa Kiani]
                NO   Is your character from the band Junoon or the family of Nusrat Fateh Ali Khan?
                  YES  Is your character from the band Junoon?
                    YES  [Ali Azmat]
                    NO   [Rahat Fateh Ali Khan]
                  NO   Is your character known for the song "Channo"?
                    YES  [Ali Zafar]
                    NO   [Atif Aslam]
              NO   Is your character known for "Pasoori", "Afreen Afreen" or "Kana Yaari" on Coke Studio?
                YES  Is your character known for "Pasoori"?
                  YES  [Ali Sethi]
                  NO   Is your character known for "Afreen Afreen"?
                    YES  [Momina Mustehsan]
                    NO   [Kaifi Khalil]
                NO   Did your character win a Grammy award?
                  YES  [Arooj Aftab]
                  NO   Is your character a member of the rap duo Young Stunners?
                    YES  [Talha Anjum]
                    NO   Is your character known for the song "Jo Tu Na Mila"?
                      YES  [Asim Azhar]
                      NO   [Aima Baig]
          NO   Is your character known mainly for online videos?
            YES  Did your character make funny family videos in Canada?
              YES  [Zaid Ali T]
              NO   Is your character known for travel vlogs?
                YES  [Irfan Junejo]
                NO   Is your character known for roasting videos?
                  YES  [Ducky Bhai]
                  NO   Is your character also a singer?
                    YES  [Mooroo]
                    NO   [Junaid Akram]
            NO   Is your character an actress?
              YES  Did your character act with Shah Rukh Khan, Irrfan Khan or Sridevi in an Indian film?
                YES  Did your character act with Shah Rukh Khan?
                  YES  [Mahira Khan]
                  NO   Did your character act with Irrfan Khan?
                    YES  [Saba Qamar]
                    NO   [Sajal Aly]
                NO   Was your character already famous before 2005?
                  YES  Was your character a film star in the 1970s?
                    YES  [Shabnam]
                    NO   [Reema Khan]
                  NO   Did your character star in "Tere Bin" or "Kabhi Main Kabhi Tum"?
                    YES  Did your character star in "Tere Bin"?
                      YES  [Yumna Zaidi]
                      NO   [Hania Aamir]
                    NO   Did your character star in "Mere Paas Tum Ho"?
                      YES  [Ayeza Khan]
                      NO   [Mehwish Hayat]
              NO   Is your character known mainly as a comedian, a TV host or a film-maker?
                YES  Is your character known mainly as a comedian?
                  YES  Did your character star in "Loose Talk"?
                    YES  [Moin Akhtar]
                    NO   Is your character known as "Azizi"?
                      YES  [Sohail Ahmed]
                      NO   [Umer Sharif]
                  NO   Did your character host "Neelam Ghar" or "Jeeto Pakistan"?
                    YES  Did your character host "Neelam Ghar"?
                      YES  [Tariq Aziz]
                      NO   [Fahad Mustafa]
                    NO   Did your character win an Oscar?
                      YES  [Sharmeen Obaid-Chinoy]
                      NO   [Anwar Maqsood]
                NO   Was your character already a film star before 2000?
                  YES  Is your character known mainly for Punjabi action films?
                    YES  Did your character play Maula Jatt in the 1979 film?
                      YES  [Sultan Rahi]
                      NO   [Shaan Shahid]
                    NO   Is your character called the Chocolate Hero?
                      YES  [Waheed Murad]
                      NO   [Nadeem Baig]
                  NO   Did your character act in The Legend of Maula Jatt (2022)?
                    YES  Did your character play Maula Jatt in the 2022 film?
                      YES  [Fawad Khan]
                      NO   [Hamza Ali Abbasi]
                    NO   Did your character act in "Mere Paas Tum Ho", "Tere Bin" or "Ishq Murshid"?
                      YES  Did your character act in "Mere Paas Tum Ho"?
                        YES  Did your character act in "The Crown"?
                          YES  [Humayun Saeed]
                          NO   [Adnan Siddiqui]
                        NO   Did your character act in "Tere Bin"?
                          YES  [Wahaj Ali]
                          NO   [Bilal Abbas Khan]
                      NO   Did your character play the lead in "Parizaad" or "Yakeen Ka Safar"?
                        YES  Did your character play the lead in "Parizaad"?
                          YES  [Ahmed Ali Akbar]
                          NO   [Ahad Raza Mir]
                        NO   Did your character star in "Khuda Aur Mohabbat" season 3?
                          YES  [Feroze Khan]
                          NO   [Danish Taimoor]
        NO   Is your character famous as a writer or a poet?
          YES  Is your character known mainly for poetry?
            YES  Did your character write "Lab Pe Aati Hai Dua" or "Hum Dekhenge"?
              YES  Did your character write "Lab Pe Aati Hai Dua"?
                YES  [Allama Iqbal]
                NO   [Faiz Ahmad Faiz]
              NO   Did your character write the book "Khushbu" or the ghazal "Ranjish Hi Sahi"?
                YES  Did your character write the book "Khushbu"?
                  YES  [Parveen Shakir]
                  NO   [Ahmad Faraz]
                NO   Did your character write the poem "Dastoor"?
                  YES  [Habib Jalib]
                  NO   [Jaun Elia]
            NO   Did your character's writing become popular after 2000?
              YES  Does your character write novels in English?
                YES  [Mohsin Hamid]
                NO   Did your character write "Zindagi Gulzar Hai"?
                  YES  [Umera Ahmad]
                  NO   [Nimra Ahmad]
              NO   Is your character known for short stories or detective novels?
                YES  Did your character write "Toba Tek Singh"?
                  YES  [Saadat Hasan Manto]
                  NO   [Ibn-e-Safi]
                NO   Did your character write the novel "Raja Gidh"?
                  YES  [Bano Qudsia]
                  NO   Is your character known for the TV talks "Zavia"?
                    YES  [Ashfaq Ahmed]
                    NO   [Mushtaq Ahmad Yusufi]
          NO   Is your character known mainly for science or computers?
            YES  Did your character win a Nobel Prize?
              YES  [Abdus Salam]
              NO   Is your character known for Pakistan's nuclear programme?
                YES  [Abdul Qadeer Khan]
                NO   Did your character pass Microsoft exams as a child?
                  YES  [Arfa Karim]
                  NO   Did your character work on the discovery of gravitational waves?
                    YES  [Nergis Mavalvala]
                    NO   [Atta-ur-Rahman (scientist)]
            NO   Did your character serve in the armed forces?
              YES  Did your character fly for the Air Force?
                YES  Did your character receive the Nishan-e-Haider?
                  YES  [Rashid Minhas]
                  NO   [M. M. Alam]
                NO   Did your character fight in the 1965 war?
                  YES  [Raja Aziz Bhatti]
                  NO   [Karnal Sher Khan]
              NO   Is your character known mainly for helping sick or poor people?
                YES  Did your character run a hospital programme for leprosy or kidney patients?
                  YES  Did your character fight leprosy?
                    YES  [Ruth Pfau]
                    NO   [Adeebul Hasan Rizvi]
                  NO   Did your character start a large ambulance service?
                    YES  [Abdul Sattar Edhi]
                    NO   [Hakim Muhammad Saeed]
                NO   Did your character win a Nobel Prize?
                  YES  [Malala Yousafzai]
                  NO   Is your character a painter?
                    YES  [Sadequain]
                    NO   Is your character an economist?
                      YES  [Mahbub ul Haq]
                      NO   Is your character called Quaid-e-Azam?
                        YES  [Muhammad Ali Jinnah]
                        NO   [Fatima Jinnah]
    NO   Is your character known mainly for sport?
      YES  Is your character a football (soccer) player or a cricketer?
        YES  Is your character a cricketer?
          YES  Did your character play for India?
            YES  Did your character play for India before 2000?
              YES  Was your character captain of India in a World Cup final?
                YES  Was your character captain in 1983?
                  YES  [Kapil Dev]
                  NO   [Sourav Ganguly]
                NO   Is your character called "The Wall"?
                  YES  [Rahul Dravid]
                  NO   Did your character score two triple hundreds in Test cricket?
                    YES  [Virender Sehwag]
                    NO   [Sachin Tendulkar]
              NO   Did your character play in the 2011 World Cup final?
                YES  Is your character a wicketkeeper?
                  YES  [MS Dhoni]
                  NO   Did your character hit six sixes in one over in 2007?
                    YES  [Yuvraj Singh]
                    NO   [Virat Kohli]
                NO   Is your character mainly a bowler?
                  YES  [Jasprit Bumrah]
                  NO   [Rohit Sharma]
            NO   Did your character play for Australia or England?
              YES  Did your character play for Australia?
                YES  Is your character mainly a bowler?
                  YES  Did your character play before 2005?
                    YES  Is your character a spin bowler?
                      YES  [Shane Warne]
                      NO   [Glenn McGrath]
                    NO   Does your character bowl with the left arm?
                      YES  [Mitchell Starc]
                      NO   [Pat Cummins]
                  NO   Did your character play in the 2003 World Cup final?
                    YES  Is your character a wicketkeeper?
                      YES  [Adam Gilchrist]
                      NO   [Ricky Ponting]
                    NO   Did your character play before 1950?
                      YES  [Don Bradman]
                      NO   [Steve Smith]
                NO   Is your character mainly a bowler?
                  YES  Was your character hit for six sixes in one over in 2007?
                    YES  [Stuart Broad]
                    NO   [James Anderson]
                  NO   Is your character known as an all-rounder?
                    YES  Did your character play in the 2019 World Cup final?
                      YES  [Ben Stokes]
                      NO   [Ian Botham]
                    NO   Is your character a wicketkeeper?
                      YES  [Jos Buttler]
                      NO   [Joe Root]
              NO   Did your character play for South Africa or the West Indies?
                YES  Did your character play for South Africa?
                  YES  Is your character a bowler or an all-rounder?
                    YES  Is your character an all-rounder?
                      YES  [Jacques Kallis]
                      NO   [Dale Steyn]
                    NO   Is your character called "Mr. 360"?
                      YES  [AB de Villiers]
                      NO   [Hashim Amla]
                  NO   Did your character play before 1995?
                    YES  Did your character score 400 not out in a Test match?
                      YES  [Brian Lara]
                      NO   [Viv Richards]
                    NO   Is your character called the "Universe Boss"?
                      YES  [Chris Gayle]
                      NO   [Dwayne Bravo]
                NO   Did your character play for Sri Lanka?
                  YES  Is your character mainly a bowler?
                    YES  Is your character a spin bowler?
                      YES  [Muttiah Muralitharan]
                      NO   [Lasith Malinga]
                    NO   Is your character a wicketkeeper?
                      YES  [Kumar Sangakkara]
                      NO   [Sanath Jayasuriya]
                  NO   Did your character play for New Zealand?
                    YES  Is your character a wicketkeeper?
                      YES  [Brendon McCullum]
                      NO   [Kane Williamson]
                    NO   Did your character play for Afghanistan?
                      YES  [Rashid Khan]
                      NO   [Shakib Al Hasan]
          NO   Did your character play for a country in Europe?
            YES  Did your character play for England, France or Spain?
              YES  Did your character play for England?
                YES  Was your character already famous before 2010?
                  YES  Did your character play for Real Madrid?
                    YES  [David Beckham]
                    NO   [Wayne Rooney]
                  NO   Is your character a striker?
                    YES  [Harry Kane]
                    NO   [Jude Bellingham]
                NO   Did your character play for France?
                  YES  Was your character already famous before 2005?
                    YES  Did your character play for Arsenal?
                      YES  [Thierry Henry]
                      NO   [Zinedine Zidane]
                    NO   Did your character score three goals in the 2022 World Cup final?
                      YES  [Kylian Mbappé]
                      NO   [Karim Benzema]
                  NO   Is your character a midfielder?
                    YES  Did your character score the winning goal in the 2010 World Cup final?
                      YES  [Andrés Iniesta]
                      NO   [Xavi]
                    NO   Is your character a defender?
                      YES  [Sergio Ramos]
                      NO   [Lamine Yamal]
              NO   Is your character a goalkeeper?
                YES  Did your character play for Germany?
                  YES  [Manuel Neuer]
                  NO   [Gianluigi Buffon]
                NO   Is your character a midfielder?
                  YES  Did your character play for Croatia?
                    YES  [Luka Modrić]
                    NO   [Kevin De Bruyne]
                  NO   Did your character play for Norway or Sweden?
                    YES  Did your character play for Norway?
                      YES  [Erling Haaland]
                      NO   [Zlatan Ibrahimović]
                    NO   Did your character play for Portugal?
                      YES  [Cristiano Ronaldo]
                      NO   Did your character play for Poland?
                        YES  [Robert Lewandowski]
                        NO   [Johan Cruyff]
            NO   Did your character play for a country in South America?
              YES  Did your character play for Brazil?
                YES  Was your character already famous before 2005?
                  YES  Did your character play in the 1970 World Cup final?
                    YES  [Pelé]
                    NO   Did your character score both goals in the 2002 World Cup final?
                      YES  [Ronaldo Nazário]
                      NO   [Ronaldinho]
                  NO   Did your character play with Messi at Barcelona?
                    YES  [Neymar]
                    NO   [Vinícius Júnior]
                NO   Did your character play for Argentina?
                  YES  Did your character score the "Hand of God" goal?
                    YES  [Diego Maradona]
                    NO   [Lionel Messi]
                  NO   [Luis Suárez]
              NO   Did your character play for Egypt or South Korea?
                YES  Did your character play for Egypt?
                  YES  [Mohamed Salah]
                  NO   [Son Heung-min]
                NO   Did your character play for Ivory Coast?
                  YES  [Didier Drogba]
                  NO   Did your character play for Senegal?
                    YES  [Sadio Mané]
                    NO   [Samuel Eto'o]
        NO   Is your character a boxer, a wrestler or an MMA fighter?
          YES  Is your character a professional wrestler?
            YES  Was your character already famous before 2000?
              YES  Is your character known as "The Deadman"?
                YES  [The Undertaker]
                NO   [Hulk Hogan]
              NO   Is your character from India?
                YES  [The Great Khali]
                NO   Is your character known for "You can't see me"?
                  YES  [John Cena]
                  NO   [Roman Reigns]
            NO   Is your character an MMA fighter?
              YES  Is your character from Ireland?
                YES  [Conor McGregor]
                NO   [Khabib Nurmagomedov]
              NO   Was your character a heavyweight boxer?
                YES  Was your character already famous before 1970?
                  YES  [Muhammad Ali (boxer)]
                  NO   [Mike Tyson]
                NO   Is your character from the Philippines?
                  YES  [Manny Pacquiao]
                  NO   Is your character from Britain?
                    YES  [Amir Khan (boxer)]
                    NO   [Floyd Mayweather]
          NO   Does your character's sport use a ball?
            YES  Is your character a tennis player?
              YES  Is your character from Spain, Switzerland or Serbia?
                YES  Is your character from Spain?
                  YES  Was your character already famous before 2010?
                    YES  [Rafael Nadal]
                    NO   [Carlos Alcaraz]
                  NO   Is your character from Switzerland?
                    YES  [Roger Federer]
                    NO   [Novak Djokovic]
                NO   Is your character from the United States?
                  YES  Was your character already famous before 1995?
                    YES  [Andre Agassi]
                    NO   [Serena Williams]
                  NO   Is your character from Russia?
                    YES  [Maria Sharapova]
                    NO   [Sania Mirza]
              NO   Did your character play basketball for the Los Angeles Lakers?
                YES  Did your character play for only one NBA team?
                  YES  [Kobe Bryant]
                  NO   Did your character play as a centre?
                    YES  [Shaquille O'Neal]
                    NO   [LeBron James]
                NO   Is your character a golfer?
                  YES  [Tiger Woods]
                  NO   Did your character play for the Chicago Bulls?
                    YES  [Michael Jordan]
                    NO   [Stephen Curry]
            NO   Is your character a racing driver or a chess player?
              YES  Is your character a racing driver?
                YES  Was your character already famous before 2000?
                  YES  Is your character from Brazil?
                    YES  [Ayrton Senna]
                    NO   [Michael Schumacher]
                  NO   Is your character from Britain?
                    YES  [Lewis Hamilton]
                    NO   [Max Verstappen]
                NO   Is your character from Norway?
                  YES  [Magnus Carlsen]
                  NO   Is your character from India?
                    YES  [Viswanathan Anand]
                    NO   [Garry Kasparov]
              NO   Is your character a track and field athlete?
                YES  Does your character throw the javelin?
                  YES  [Neeraj Chopra]
                  NO   Is your character from Jamaica?
                    YES  [Usain Bolt]
                    NO   [Jesse Owens]
                NO   Is your character a gymnast?
                  YES  Is your character from Romania?
                    YES  [Nadia Comăneci]
                    NO   [Simone Biles]
                  NO   Is your character a swimmer?
                    YES  [Michael Phelps]
                    NO   [Tony Hawk]
      NO   Is your character known mainly for music, films, TV or online videos?
        YES  Is your character known for Indian films or Indian music?
          YES  Is your character known mainly for singing or making music?
            YES  Was your character already famous before 1980?
              YES  Is your character one of two famous singing sisters?
                YES  Is your character called the Nightingale of India?
                  YES  [Lata Mangeshkar]
                  NO   [Asha Bhosle]
                NO   Was your character also a comic film actor?
                  YES  [Kishore Kumar]
                  NO   [Mohammed Rafi]
              NO   Is your character a rapper or a Punjabi music star?
                YES  Is your character known for Hindi party rap songs?
                  YES  Is your character known for the song "Lungi Dance"?
                    YES  [Yo Yo Honey Singh]
                    NO   [Badshah]
                  NO   Did your character act in the film "Udta Punjab"?
                    YES  [Diljit Dosanjh]
                    NO   [Sidhu Moose Wala]
                NO   Was your character already famous before 2000?
                  YES  Did your character win two Oscars for "Slumdog Millionaire"?
                    YES  [A. R. Rahman]
                    NO   [Sonu Nigam]
                  NO   Is your character known for the song "Tum Hi Ho"?
                    YES  [Arijit Singh]
                    NO   [Shreya Ghoshal]
            NO   Is your character an actress?
              YES  Was your character already famous before 2000?
                YES  Did your character act in "Devdas" (2002)?
                  YES  Did your character win Miss World?
                    YES  [Aishwarya Rai]
                    NO   [Madhuri Dixit]
                  NO   Did your character star in "Dilwale Dulhania Le Jayenge"?
                    YES  [Kajol]
                    NO   [Sridevi]
                NO   Did your character play the lead in "Om Shanti Om" or "Gangubai Kathiawadi"?
                  YES  Did your character play the lead in "Om Shanti Om"?
                    YES  [Deepika Padukone]
                    NO   [Alia Bhatt]
                  NO   Did your character win Miss World?
                    YES  [Priyanka Chopra]
                    NO   Did your character star in "Jab We Met"?
                      YES  [Kareena Kapoor]
                      NO   [Katrina Kaif]
              NO   Is Khan part of your character's name?
                YES  Did your character star in "Dangal" or "Dabangg"?
                  YES  Did your character star in "Dangal"?
                    YES  [Aamir Khan]
                    NO   [Salman Khan]
                  NO   Did your character star in "Dilwale Dulhania Le Jayenge"?
                    YES  [Shah Rukh Khan]
                    NO   Did your character act in "Life of Pi"?
                      YES  [Irrfan Khan]
                      NO   [Saif Ali Khan]
                NO   Was your character already famous before 1980?
                  YES  Was your character already famous before 1960?
                    YES  Did your character star in "Mughal-e-Azam"?
                      YES  [Dilip Kumar]
                      NO   [Raj Kapoor]
                    NO   Does your character host "Kaun Banega Crorepati"?
                      YES  [Amitabh Bachchan]
                      NO   [Rajinikanth]
                  NO   Is your character known mainly for Telugu films?
                    YES  Did your character star in "Baahubali"?
                      YES  [Prabhas]
                      NO   [Allu Arjun]
                    NO   Was your character already famous before 2005?
                      YES  Did your character star in "Krrish"?
                        YES  [Hrithik Roshan]
                        NO   [Akshay Kumar]
                      NO   Did your character play Khilji in "Padmaavat"?
                        YES  [Ranveer Singh]
                        NO   Did your character star in "Rockstar"?
                          YES  [Ranbir Kapoor]
                          NO   [Nawazuddin Siddiqui]
          NO   Is your character known mainly for music?
            YES  Is your character known mainly as a rapper?
              YES  Was your character already famous before 2000?
                YES  Is your character known for West Coast rap from California?
                  YES  Did your character make the song "Drop It Like It's Hot"?
                    YES  [Snoop Dogg]
                    NO   [Tupac Shakur]
                  NO   Is Marshall Mathers your character's real name?
                    YES  [Eminem]
                    NO   [Jay-Z]
                NO   Did your character become famous after 2008?
                  YES  Is your character from Canada?
                    YES  [Drake]
                    NO   [Kendrick Lamar]
                  NO   Did your character make the song "In Da Club"?
                    YES  [50 Cent]
                    NO   [Kanye West]
              NO   Is your character best known as a member of a band or group?
                YES  Is your character from a K-pop group?
                  YES  Is your character from BTS?
                    YES  Is your character the leader of BTS?
                      YES  [RM]
                      NO   [Jungkook]
                    NO   Is your character from Thailand?
                      YES  [Lisa (Blackpink)]
                      NO   [Jennie (Blackpink)]
                  NO   Was your character in The Beatles or One Direction?
                    YES  Was your character in The Beatles?
                      YES  Did your character write the song "Imagine"?
                        YES  [John Lennon]
                        NO   [Paul McCartney]
                      NO   Did your character make the song "As It Was"?
                        YES  [Harry Styles]
                        NO   [Zayn Malik]
                    NO   Was your character the singer of Queen?
                      YES  [Freddie Mercury]
                      NO   Was your character the singer of Nirvana?
                        YES  [Kurt Cobain]
                        NO   [Chester Bennington]
                NO   Was your character already famous before 1990?
                  YES  Was your character a composer of classical music?
                    YES  Did your character write the "Moonlight Sonata"?
                      YES  [Ludwig van Beethoven]
                      NO   [Wolfgang Amadeus Mozart]
                    NO   Is your character called the King of Pop or the King of Rock and Roll?
                      YES  Is your character called the King of Pop?
                        YES  [Michael Jackson]
                        NO   [Elvis Presley]
                      NO   Is your character known for reggae music?
                        YES  [Bob Marley]
                        NO   [Madonna]
                  NO   Is your character from the United States?
                    YES  Did your character make the song "Shake It Off", "Bad Guy", "Single Ladies" or "Uptown Funk"?
                      YES  Did your character make the song "Shake It Off" or "Bad Guy"?
                        YES  Did your character make the song "Shake It Off"?
                          YES  [Taylor Swift]
                          NO   [Billie Eilish]
                        NO   Did your character make the song "Single Ladies"?
                          YES  [Beyoncé]
                          NO   [Bruno Mars]
                      NO   Did your character act in a children's TV series as a teenager?
                        YES  Did your character make the song "Thank U, Next"?
                          YES  [Ariana Grande]
                          NO   [Selena Gomez]
                        NO   Did your character star in the film "A Star Is Born"?
                          YES  [Lady Gaga]
                          NO   [Katy Perry]
                    NO   Is your character from Britain?
                      YES  Did your character make the song "Shape of You"?
                        YES  [Ed Sheeran]
                        NO   Did your character make the song "Someone Like You"?
                          YES  [Adele]
                          NO   [Dua Lipa]
                      NO   Is your character from Canada?
                        YES  Did your character make the song "Blinding Lights"?
                          YES  [The Weeknd]
                          NO   [Justin Bieber]
                        NO   Is your character from Barbados?
                          YES  [Rihanna]
                          NO   [Shakira]
            NO   Is your character known mainly for films?
              YES  Is your character an actress or a film director?
                YES  Is your character an actress?
                  YES  Was your character already famous before 1970?
                    YES  Did your character star in "Breakfast at Tiffany's"?
                      YES  [Audrey Hepburn]
                      NO   [Marilyn Monroe]
                    NO   Did your character play Lara Croft or Black Widow?
                      YES  Did your character play Lara Croft?
                        YES  [Angelina Jolie]
                        NO   [Scarlett Johansson]
                      NO   Is your character British?
                        YES  Did your character play Hermione Granger?
                          YES  [Emma Watson]
                          NO   [Millie Bobby Brown]
                        NO   Did your character star in "The Hunger Games"?
                          YES  [Jennifer Lawrence]
                          NO   Did your character play Barbie?
                            YES  [Margot Robbie]
                            NO   [Zendaya]
                  NO   Did your character direct "Titanic" or "Jurassic Park"?
                    YES  Did your character direct "Titanic"?
                      YES  [James Cameron]
                      NO   [Steven Spielberg]
                    NO   Did your character direct "Inception"?
                      YES  [Christopher Nolan]
                      NO   Did your character direct "Pulp Fiction"?
                        YES  [Quentin Tarantino]
                        NO   [Alfred Hitchcock]
                NO   Is your character known mainly for action, martial arts or superhero films?
                  YES  Did your character play a hero in Marvel's Avengers films?
                    YES  Is your character from the United States?
                      YES  Did your character play Iron Man?
                        YES  [Robert Downey Jr.]
                        NO   [Chris Evans]
                      NO   Did your character play Spider-Man?
                        YES  [Tom Holland]
                        NO   [Chris Hemsworth]
                    NO   Did your character play Rocky or the Terminator, or become famous for martial arts?
                      YES  Is your character known for martial arts?
                        YES  Did your character star in "Rush Hour"?
                          YES  [Jackie Chan]
                          NO   [Bruce Lee]
                        NO   Did your character play Rocky?
                          YES  [Sylvester Stallone]
                          NO   [Arnold Schwarzenegger]
                      NO   Did your character star in "Mission: Impossible" or "The Matrix"?
                        YES  Did your character star in "Mission: Impossible"?
                          YES  [Tom Cruise]
                          NO   [Keanu Reeves]
                        NO   Was your character a famous wrestler before films?
                          YES  [Dwayne Johnson (The Rock)]
                          NO   [Jason Statham]
                  NO   Did your character star in "Titanic", "Oppenheimer", "Forrest Gump" or "The Shawshank Redemption"?
                    YES  Did your character star in "Titanic" or "Oppenheimer"?
                      YES  Did your character star in "Titanic"?
                        YES  [Leonardo DiCaprio]
                        NO   [Cillian Murphy]
                      NO   Did your character star in "Forrest Gump"?
                        YES  [Tom Hanks]
                        NO   [Morgan Freeman]
                    NO   Is your character known mainly for comedy?
                      YES  Did your character make silent films?
                        YES  [Charlie Chaplin]
                        NO   Did your character play Mr. Bean?
                          YES  [Rowan Atkinson]
                          NO   [Jim Carrey]
                      NO   Did your character play Harry Potter, Jack Sparrow or Ertugrul?
                        YES  Did your character play Harry Potter?
                          YES  [Daniel Radcliffe]
                          NO   Did your character play Jack Sparrow?
                            YES  [Johnny Depp]
                            NO   [Engin Altan Düzyatan]
                        NO   Did your character star in "Men in Black"?
                          YES  [Will Smith]
                          NO   Did your character star in "Dune" (2021)?
                            YES  [Timothée Chalamet]
                            NO   [Brad Pitt]
              NO   Is your character known mainly for online videos?
                YES  Is your character known for live streams or boxing matches?
                  YES  Did your character fight in a boxing match?
                    YES  Is your character British?
                      YES  [KSI]
                      NO   [Logan Paul]
                    NO   Is your character a famous fan of Cristiano Ronaldo?
                      YES  [IShowSpeed]
                      NO   [Kai Cenat]
                  NO   Is your character from the United States or Sweden?
                    YES  Is your character from Sweden?
                      YES  [PewDiePie]
                      NO   [MrBeast]
                    NO   Is your character from India?
                      YES  [CarryMinati]
                      NO   [Khaby Lame]
                NO   Is your character British?
                  YES  Is your character a chef?
                    YES  [Gordon Ramsay]
                    NO   Is your character known for showing how to survive in the wild?
                      YES  [Bear Grylls]
                      NO   [David Attenborough]
                  NO   Is your character known for a talk show?
                    YES  [Oprah Winfrey]
                    NO   [Kim Kardashian]
        NO   Is your character known for science, computers or a technology company?
          YES  Is your character known for computers or a technology company?
            YES  Did your character start or lead a large company?
              YES  Did your character lead Microsoft, Apple or Google?
                YES  Was your character born in India?
                  YES  Did your character lead Google?
                    YES  [Sundar Pichai]
                    NO   [Satya Nadella]
                  NO   Did your character start Apple?
                    YES  [Steve Jobs]
                    NO   [Bill Gates]
                NO   Did your character start Amazon or Alibaba?
                  YES  Did your character start Amazon?
                    YES  [Jeff Bezos]
                    NO   [Jack Ma]
                  NO   Is your character known for electric cars or graphics chips?
                    YES  Is your character known for electric cars?
                      YES  [Elon Musk]
                      NO   [Jensen Huang]
                    NO   Did your character start Facebook?
                      YES  [Mark Zuckerberg]
                      NO   [Sam Altman]
              NO   Is your character known for C, Python, Linux or an early compiler?
                YES  Did your character create C or Python?
                  YES  Did your character create C?
                    YES  [Dennis Ritchie]
                    NO   [Guido van Rossum]
                  NO   Did your character create Linux?
                    YES  [Linus Torvalds]
                    NO   [Grace Hopper]
                NO   Is your character known for a shortest path algorithm or "The Art of Computer Programming"?
                  YES  Is your character known for a shortest path algorithm?
                    YES  [Edsger Dijkstra]
                    NO   [Donald Knuth]
                  NO   Did your character invent the World Wide Web?
                    YES  [Tim Berners-Lee]
                    NO   Did your character live in the 1800s?
                      YES  [Ada Lovelace]
                      NO   [Alan Turing]
            NO   Did your character live before 1750?
              YES  Is your character from the Islamic Golden Age?
                YES  Is your character known mainly for medicine or chemistry?
                  YES  Is your character known mainly for medicine?
                    YES  [Ibn Sina (Avicenna)]
                    NO   [Jabir ibn Hayyan]
                  NO   Is your character known mainly for algebra?
                    YES  [Al-Khwarizmi]
                    NO   [Ibn al-Haytham]
                NO   Is your character from ancient Greece?
                  YES  Is your character known for a rule about triangles?
                    YES  [Pythagoras]
                    NO   [Archimedes]
                  NO   Is your character known for the laws of motion and gravity?
                    YES  [Isaac Newton]
                    NO   Did your character use a telescope to find moons of Jupiter?
                      YES  [Galileo Galilei]
                      NO   [Nicolaus Copernicus]
              NO   Is your character known mainly for medicine or living things?
                YES  Is your character known for penicillin or vaccines?
                  YES  Did your character discover penicillin?
                    YES  [Alexander Fleming]
                    NO   [Louis Pasteur]
                  NO   Is your character known for the theory of evolution?
                    YES  [Charles Darwin]
                    NO   [Florence Nightingale]
                NO   Is your character known mainly as an inventor?
                  YES  Is your character known for the telephone?
                    YES  [Alexander Graham Bell]
                    NO   Is your character known for the light bulb?
                      YES  [Thomas Edison]
                      NO   [Nikola Tesla]
                  NO   Did your character win a Nobel Prize?
                    YES  Is your character known for relativity or radium?
                      YES  Is your character known for relativity?
                        YES  [Albert Einstein]
                        NO   [Marie Curie]
                      NO   Is your character from India?
                        YES  [C. V. Raman]
                        NO   Is your character from Denmark?
                          YES  [Niels Bohr]
                          NO   [Richard Feynman]
                    NO   Did your character write a popular book about space or present "Cosmos"?
                      YES  Did your character present "Cosmos"?
                        YES  [Carl Sagan]
                        NO   [Stephen Hawking]
                      NO   Did your character make the periodic table?
                        YES  [Dmitri Mendeleev]
                        NO   Is your character from India?
                          YES  [Srinivasa Ramanujan]
                          NO   [J. Robert Oppenheimer]
          NO   Is your character famous as a writer or a poet?
            YES  Did your character write mainly in English?
              YES  Is your character known for fantasy or horror stories?
                YES  Did your character write "Harry Potter"?
                  YES  [J. K. Rowling]
                  NO   Did your character write "The Lord of the Rings"?
                    YES  [J. R. R. Tolkien]
                    NO   [Stephen King]
                NO   Is your character known for detective stories?
                  YES  Did your character create Sherlock Holmes?
                    YES  [Arthur Conan Doyle]
                    NO   [Agatha Christie]
                  NO   Did your character write before 1820?
                    YES  Did your character write "Romeo and Juliet"?
                      YES  [William Shakespeare]
                      NO   [Jane Austen]
                    NO   Is your character from the United States?
                      YES  [Mark Twain]
                      NO   Did your character write "Animal Farm"?
                        YES  [George Orwell]
                        NO   [Charles Dickens]
              NO   Is your character from Russia?
                YES  Did your character write "War and Peace"?
                  YES  [Leo Tolstoy]
                  NO   [Fyodor Dostoevsky]
                NO   Is your character known mainly for Persian poetry?
                  YES  Was your character also an astronomer?
                    YES  [Omar Khayyam]
                    NO   [Rumi]
                  NO   Is your character known for Urdu poetry?
                    YES  [Mirza Ghalib]
                    NO   Did your character win a Nobel Prize?
                      YES  [Rabindranath Tagore]
                      NO   [Homer]
            NO   Was your character a ruler or a military leader?
              YES  Did your character rule in South Asia?
                YES  Was your character a Mughal emperor?
                  YES  Is your character known for the Taj Mahal or for starting the Mughal Empire?
                    YES  Is your character known for the Taj Mahal?
                      YES  [Shah Jahan]
                      NO   [Babur]
                    NO   Was Birbal a famous adviser of your character?
                      YES  [Akbar]
                      NO   [Aurangzeb]
                  NO   Did your character rule from Delhi?
                    YES  Was your character a woman who ruled Delhi?
                      YES  [Razia Sultana]
                      NO   [Sher Shah Suri]
                    NO   Is your character called the Tiger of Mysore?
                      YES  [Tipu Sultan]
                      NO   [Ashoka]
                NO   Did your character live more than 2,000 years ago?
                  YES  Is your character known mainly as a ruler of Egypt?
                    YES  Was your character a queen?
                      YES  [Cleopatra]
                      NO   [Tutankhamun]
                    NO   Was your character a Roman leader?
                      YES  [Julius Caesar]
                      NO   [Alexander the Great]
                  NO   Is your character linked to the Ottoman Empire?
                    YES  Did your character rule the Ottoman Empire?
                      YES  [Suleiman the Magnificent]
                      NO   [Ertugrul]
                    NO   Did your character start the Mongol Empire?
                      YES  [Genghis Khan]
                      NO   Is your character from France?
                        YES  [Napoleon Bonaparte]
                        NO   [Queen Victoria]
              NO   Is your character known for exploring, flying or climbing?
                YES  Did your character travel to space?
                  YES  Did your character walk on the Moon?
                    YES  Was your character the first person on the Moon?
                      YES  [Neil Armstrong]
                      NO   [Buzz Aldrin]
                    NO   Was your character the first person in space?
                      YES  [Yuri Gagarin]
                      NO   [Kalpana Chawla]
                  NO   Did your character lead ships across an ocean?
                    YES  Did your character sail to America in 1492?
                      YES  [Christopher Columbus]
                      NO   Did your character find the sea route from Europe to India?
                        YES  [Vasco da Gama]
                        NO   [Ferdinand Magellan]
                    NO   Was your character in the first team to reach the top of Mount Everest?
                      YES  Is your character from New Zealand?
                        YES  [Edmund Hillary]
                        NO   [Tenzing Norgay]
                      NO   Did your character fly aeroplanes?
                        YES  [Amelia Earhart]
                        NO   Is your character from Morocco?
                          YES  [Ibn Battuta]
                          NO   [Marco Polo]
                NO   Is your character a painter or a sculptor?
                  YES  Is your character from Italy?
                    YES  Did your character paint the "Mona Lisa"?
                      YES  [Leonardo da Vinci]
                      NO   [Michelangelo]
                    NO   Did your character paint "The Starry Night"?
                      YES  [Vincent van Gogh]
                      NO   Is your character from Mexico?
                        YES  [Frida Kahlo]
                        NO   [Pablo Picasso]
                  NO   Is your character from ancient Greece?
                    YES  Did your character teach Alexander the Great?
                      YES  [Aristotle]
                      NO   Did your character write "The Republic"?
                        YES  [Plato]
                        NO   [Socrates]
                    NO   Is your character from China?
                      YES  [Confucius]
                      NO   [Sigmund Freud]
```

## Cyber attacks

93 items, 92 questions, height 10 (smallest possible 7), average depth 6.99.

```text
Is the main sign on a website, an online account or the network?
  YES  Is the main sign about accounts or logins?
    YES  Do the login logs show many failed attempts?
      YES  Are the failures spread across many different accounts?
        YES  Had the affected users reused a password that leaked from another site?
          YES  [Credential stuffing]
          NO   [Password spraying]
        NO   Are the attempts aimed at a remote desktop service?
          YES  [Remote desktop attack]
          NO   [Brute force]
      NO   Did the user's phone lose its signal or show login requests that nobody made?
        YES  Did the phone lose its signal?
          YES  [SIM swapping]
          NO   [MFA fatigue]
        NO   Is the sign in the Windows domain logs of a company?
          YES  Is one account asking for tickets to many services?
            YES  [Kerberoasting]
            NO   Does a login ticket have an impossible lifetime or a user who does not exist?
              YES  [Golden ticket]
              NO   [Pass the hash]
          NO   Was something new added, such as an app, a mail rule or a user?
            YES  Was it a rule that forwards emails to an outside address?
              YES  [Email forwarding rule]
              NO   Was it an app that the user allowed to read the account?
                YES  [App consent phishing]
                NO   [Rogue admin account]
            NO   Was the password still the one set by the factory?
              YES  [Default password attack]
              NO   [Session hijacking]
    NO   Is the main sign on a website or its server?
      YES  Is the site slow or unreachable?
        YES  Does the site receive far more traffic than usual?
          YES  Is the traffic mostly one odd kind, such as pings, UDP packets or DNS replies?
            YES  Is the traffic mostly DNS replies that nobody asked for?
              YES  [DNS amplification]
              NO   Is the traffic mostly ping messages?
                YES  [Ping flood]
                NO   [UDP flood]
            NO   Does the traffic look like ordinary page visits?
              YES  [HTTP flood]
              NO   [DDoS]
          NO   Are there many half-open connections?
            YES  [SYN flood]
            NO   [Slowloris]
        NO   Did visitors or users notice it in the browser?
          YES  Did a user's account do something that the user did not want?
            YES  Did the user click a button that was hidden under another page?
              YES  [Clickjacking]
              NO   [Cross-site request forgery]
            NO   Does every visitor see a page that the attacker changed?
              YES  [Website defacement]
              NO   Were card details copied from the payment page?
                YES  [Web skimming]
                NO   [Cross-site scripting]
          NO   Do the server logs show code or commands inside the input?
            YES  Is it a database command or a system command?
              YES  Is it SQL code?
                YES  [SQL injection]
                NO   [Command injection]
              NO   Is it XML that points to an outside file?
                YES  [XML external entity attack]
                NO   [Object injection]
            NO   Do the requests ask for files or pages that should be private?
              YES  Do the addresses contain "../" or the name of a file to load?
                YES  Does the server run the file that it was given?
                  YES  [File inclusion]
                  NO   [Path traversal]
                NO   [Forced browsing]
              NO   Was a strange new file found in the web folder?
                YES  [Web shell]
                NO   Does the server send requests to its own internal network?
                  YES  [Server-side request forgery]
                  NO   Was the software missing a known security update?
                    YES  [Unpatched software exploit]
                    NO   [HTTP request smuggling]
      NO   Do users reach the wrong site or get a certificate warning?
        YES  Does the site's name lead to the wrong IP address?
          YES  Was the registration of the domain name changed?
            YES  [Domain hijacking]
            NO   [DNS spoofing]
          NO   Was the name of the site misspelled?
            YES  [Typosquatting]
            NO   Did the internet routes to the network change?
              YES  [BGP hijacking]
              NO   [Man-in-the-middle]
        NO   Is the problem only on Wi-Fi?
          YES  Is there a second Wi-Fi network with the same name?
            YES  [Evil twin Wi-Fi]
            NO   [Wi-Fi jamming]
          NO   Do devices get wrong addresses or network settings?
            YES  Do two IP addresses share the same hardware (MAC) address?
              YES  [ARP spoofing]
              NO   [DHCP spoofing]
            NO   Does one computer try many ports in a short time?
              YES  [Port scanning]
              NO   Are there many long and strange DNS requests?
                YES  [DNS tunnelling]
                NO   [Packet sniffing]
  NO   Was a harmful or unknown program found on a device?
    YES  Are files locked or destroyed, is the device very slow, or do adverts appear?
      YES  Are files locked or destroyed?
        YES  Is there a demand for payment to unlock files?
          YES  [Ransomware]
          NO   [Wiper]
        NO   Is the processor always busy?
          YES  [Cryptojacking]
          NO   Did it come from a browser add-on?
            YES  [Malicious browser extension]
            NO   [Adware]
      NO   Does the program steal or record information?
        YES  Does it record typing, the screen or the microphone?
          YES  Does it record what is typed?
            YES  [Keylogger]
            NO   [Spyware]
          NO   Does it change a payment address that was copied?
            YES  [Clipboard hijacker]
            NO   [Password stealer]
        NO   Does it hide deep in the system or only in memory?
          YES  Does it live only in memory, without a normal file?
            YES  [Fileless malware]
            NO   Does it start before the operating system?
              YES  [Bootkit]
              NO   [Rootkit]
          NO   Did it come inside trusted software, such as an update or a code package?
            YES  Was it a package that a programmer installed?
              YES  [Malicious code package]
              NO   [Poisoned software update]
            NO   Does an outsider control the device?
              YES  Does the device work together with many others to attack or send spam?
                YES  [Botnet infection]
                NO   [Remote access trojan]
              NO   Did it spread to other devices without anyone opening it?
                YES  [Worm]
                NO   Did it start when a document with macros was opened?
                  YES  [Macro malware]
                  NO   Did it install when the user only visited a website?
                    YES  [Drive-by download]
                    NO   [Trojan]
    NO   Did it start with a message or a phone call?
      YES  Did it come by email?
        YES  Was the mailbox flooded with hundreds of emails?
          YES  [Email bombing]
          NO   Does the message use personal details, such as a name, a job or a real project?
            YES  Does it ask for a payment or for new bank details?
              YES  [Business email compromise]
              NO   Was the target a senior manager?
                YES  [Whaling]
                NO   [Spear phishing]
            NO   Does it ask the user to scan a QR code?
              YES  [QR code phishing]
              NO   [Phishing]
        NO   Was it a phone call?
          YES  Did the caller say that the computer has a problem?
            YES  [Tech support scam]
            NO   [Voice phishing (vishing)]
          NO   Was it a text message (SMS)?
            YES  [SMS phishing (smishing)]
            NO   [Social media phishing]
      NO   Was someone physically there, or was an object stolen or copied?
        YES  Was a card copied?
          YES  Was the card copied without touching it?
            YES  [RFID card cloning]
            NO   [Card skimming]
          NO   Was a device or paper taken?
            YES  Was it taken from the rubbish?
              YES  [Dumpster diving]
              NO   [Stolen device]
            NO   Did someone follow a member of staff through a door?
              YES  [Tailgating]
              NO   Was a USB stick left for someone to find?
                YES  [USB baiting]
                NO   [Shoulder surfing]
        NO   Did a website or a person trick the user?
          YES  Did a web page ask the user to paste a command?
            YES  [Fake CAPTCHA (ClickFix)]
            NO   Was a website that the group often visits infected?
              YES  [Watering hole]
              NO   [Pretexting]
          NO   Was private data left open to everyone?
            YES  Was a password or key left inside program code?
              YES  [Leaked keys in code]
              NO   [Cloud storage leak]
            NO   Was data changed instead of copied?
              YES  [Data tampering]
              NO   [Insider data theft]
```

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

**Remote desktop attack**  
Someone tries to log in through a remote desktop service that is open to the internet.  
First step: Close remote desktop to the internet, or allow it only through a VPN.  
Source: MITRE ATT&CK T1021.001 and T1133

**Brute force**  
Many passwords are guessed against one account until one works.  
First step: Lock or rate-limit the account, then turn on multi-factor authentication.  
Source: MITRE ATT&CK T1110.001 (Password Guessing)

**SIM swapping**  
The attacker moves the victim's phone number to another SIM card to receive login codes.  
First step: Call the mobile company from another phone and block the number.  
Source: MITRE ATT&CK T1451 (SIM Card Swap)

**MFA fatigue**  
The attacker has the password and sends login requests until the user accepts one.  
First step: Refuse the requests and change the password at once.  
Source: MITRE ATT&CK T1621

**Kerberoasting**  
An attacker asks for service tickets and cracks the service passwords offline.  
First step: Change the service account passwords to long random ones.  
Source: MITRE ATT&CK T1558.003; CAPEC-509

**Golden ticket**  
An attacker makes false Kerberos tickets with the master key of the Windows domain.  
First step: Call the security team. The domain's master key (krbtgt) must be reset twice.  
Source: MITRE ATT&CK T1558.001

**Pass the hash**  
An attacker logs in with a stolen password hash and never learns the password.  
First step: Disconnect the affected machine and reset the passwords of its administrators.  
Source: MITRE ATT&CK T1550.002; CAPEC-644

**Email forwarding rule**  
A hidden mailbox rule sends copies of emails to the attacker.  
First step: Delete the rule, change the password and sign out all devices.  
Source: MITRE ATT&CK T1114.003

**App consent phishing**  
A harmful app asks for access to an account, and the user clicks Allow.  
First step: Remove the app's access in the account settings.  
Source: MITRE ATT&CK T1528

**Rogue admin account**  
The attacker makes a new account to come back later.  
First step: Disable the account and check what it did in the logs.  
Source: MITRE ATT&CK T1136

**Default password attack**  
The attacker logs in with the factory password of a device.  
First step: Change the password and check the device settings.  
Source: MITRE ATT&CK T1078.001; CAPEC-70

**Session hijacking**  
A stolen session cookie lets the attacker use an account without the password.  
First step: Sign out of all sessions, then change the password.  
Source: MITRE ATT&CK T1539; OWASP Session Hijacking

**DNS amplification**  
Small false requests make DNS servers send large replies to the victim.  
First step: Ask the internet provider to filter the traffic upstream.  
Source: MITRE ATT&CK T1498.002; CAPEC-490

**Ping flood**  
The victim receives more ping messages than it can answer.  
First step: Limit or block ping messages at the firewall.  
Source: CAPEC-487 (ICMP Flood)

**UDP flood**  
UDP packets are sent to many ports until the line or server is full.  
First step: Ask the internet provider to filter the traffic upstream.  
Source: CAPEC-486; MITRE ATT&CK T1498.001

**HTTP flood**  
Many machines request pages at the same time, like a huge crowd of visitors.  
First step: Turn on rate limits, or a challenge page from the hosting provider.  
Source: CAPEC-488; MITRE ATT&CK T1499.002

**DDoS**  
Many machines flood a service with traffic so that real users cannot reach it.  
First step: Contact the internet or hosting provider and ask them to filter the traffic upstream.  
Source: MITRE ATT&CK T1498; NIST SP 800-61 Rev. 2

**SYN flood**  
The attacker starts many connections and never finishes them.  
First step: Turn on SYN cookies and call the hosting provider.  
Source: CAPEC-482 (TCP Flood); MITRE ATT&CK T1499.001

**Slowloris**  
A few machines keep many connections open by sending data very slowly.  
First step: Set shorter time limits and limit the connections for each address.  
Source: CAPEC-469 (HTTP DoS); MITRE ATT&CK T1499

**Clickjacking**  
A hidden page lies over a visible one, so a click does something else.  
First step: Log out of the site. The owner must forbid other pages from framing it.  
Source: OWASP Clickjacking; CAPEC-103

**Cross-site request forgery**  
Another site makes the browser send a request while the user is logged in.  
First step: Undo the change and log out. The owner must add a secret token to each form.  
Source: OWASP CSRF; CAPEC-62

**Website defacement**  
The attacker replaces a page with their own message.  
First step: Take the site offline, keep a copy for evidence and restore a clean backup.  
Source: MITRE ATT&CK T1491.002

**Web skimming**  
A script on the payment page copies card details.  
First step: Take the payment page offline and tell the payment provider.  
Source: MITRE ATT&CK T1056.003 (Web Portal Capture)

**Cross-site scripting**  
A script is placed in a trusted web page and runs in the browsers of its visitors.  
First step: Take the affected page or input offline until its output is encoded.  
Source: OWASP Cross Site Scripting (XSS)

**SQL injection**  
Database commands are typed into a website input and the database runs them.  
First step: Keep the logs and take the affected page offline until its queries use parameters.  
Source: OWASP SQL Injection; MITRE ATT&CK T1190

**Command injection**  
System commands are typed into a website input and the server runs them.  
First step: Take the page offline and keep the logs.  
Source: OWASP Command Injection; CAPEC-88

**XML external entity attack**  
An XML file makes the server read a private file or another address.  
First step: Turn off external entities in the XML reader.  
Source: OWASP XXE Processing

**Object injection**  
The server rebuilds an object from data that the attacker changed.  
First step: Take the feature offline. Do not load objects from users.  
Source: CAPEC-586

**File inclusion**  
The server is made to load and run a file that the attacker chose.  
First step: Take the page offline and check the server for new files.  
Source: CAPEC-252

**Path traversal**  
An address with "../" reaches files outside the web folder.  
First step: Block the requests and check which files were read.  
Source: OWASP Path Traversal; CAPEC-126

**Forced browsing**  
Someone guesses the address of a private page that has no access check.  
First step: Add an access check and read the logs to see what was opened.  
Source: OWASP Forced Browsing; CAPEC-87

**Web shell**  
A file on the server lets the attacker run commands through the browser.  
First step: Disconnect the server, keep a copy for evidence and call the security team.  
Source: MITRE ATT&CK T1505.003; CAPEC-650

**Server-side request forgery**  
The server is made to send requests to its own internal network.  
First step: Block outgoing requests from the server except the ones it needs.  
Source: OWASP SSRF; CAPEC-664

**Unpatched software exploit**  
A known weakness is used because an update was not installed.  
First step: Install the update, or take the service offline until you can.  
Source: MITRE ATT&CK T1190

**HTTP request smuggling**  
Two servers read the same request in different ways, and a second request hides inside.  
First step: Call the hosting provider. Update both servers.  
Source: CAPEC-33

**Domain hijacking**  
The attacker takes control of a domain name at the company that registers it.  
First step: Call the registrar and lock the domain.  
Source: MITRE ATT&CK T1584.001

**DNS spoofing**  
False DNS records send people who type the right name to the wrong address.  
First step: Stop using the site, compare its address with a trusted DNS server, then clear the false record.  
Source: CAPEC-142 (DNS Cache Poisoning); NIST SP 800-81 Rev. 3

**Typosquatting**  
A false site uses a name that is very close to the real one.  
First step: Close the page. If a password was typed, change it on the real site.  
Source: CAPEC-630; MITRE ATT&CK T1583.001

**BGP hijacking**  
Another network announces the victim's addresses, so traffic takes the wrong route.  
First step: Call the internet provider to correct the routes.  
Source: NIST SP 800-189

**Man-in-the-middle**  
Someone sits between the user and the real site and can read or change the traffic.  
First step: Do not click past the certificate warning. Leave that network and use a trusted one.  
Source: MITRE ATT&CK T1557 (Adversary-in-the-Middle); OWASP

**Evil twin Wi-Fi**  
A false Wi-Fi network copies the name of a real one.  
First step: Disconnect, delete the saved network and use mobile data.  
Source: MITRE ATT&CK T1557.004; CAPEC-615

**Wi-Fi jamming**  
Radio signals or false messages push devices off the Wi-Fi.  
First step: Use a cable and tell the network team where it happens.  
Source: CAPEC-604

**ARP spoofing**  
One device pretends to have the address of another device on the local network.  
First step: Disconnect the device that sends the false messages.  
Source: MITRE ATT&CK T1557.002

**DHCP spoofing**  
A false server gives devices wrong network settings.  
First step: Find the false server and unplug it. Then renew the settings.  
Source: MITRE ATT&CK T1557.003; CAPEC-697

**Port scanning**  
A computer looks for open services before an attack.  
First step: Block the address and close services that are not needed.  
Source: MITRE ATT&CK T1046; CAPEC-300

**DNS tunnelling**  
Data is hidden inside DNS requests to get past the firewall.  
First step: Disconnect the device that sends the requests.  
Source: MITRE ATT&CK T1071.004

**Packet sniffing**  
Someone on the network reads traffic that is not encrypted.  
First step: Use encrypted connections and change passwords that were sent openly.  
Source: MITRE ATT&CK T1040; CAPEC-157

**Ransomware**  
Files are encrypted and money is demanded for the key.  
First step: Disconnect the device from the network at once and tell the IT team. Keep backups offline.  
Source: MITRE ATT&CK T1486; NIST IR 8374

**Wiper**  
The program destroys data and asks for nothing.  
First step: Disconnect the device and protect the backups.  
Source: MITRE ATT&CK T1485 and T1561

**Cryptojacking**  
A hidden program uses the processor of the device to mine cryptocurrency.  
First step: Disconnect the device from the network and run a full malware scan.  
Source: MITRE ATT&CK T1496.001; NIST SP 800-83 Rev. 1

**Malicious browser extension**  
A browser add-on reads pages or changes them.  
First step: Remove the add-on and change the passwords that were used.  
Source: MITRE ATT&CK T1176; CAPEC-698

**Adware**  
A program shows adverts that the user did not ask for.  
First step: Remove the program and run a malware scan.  
Source: CAPEC-185 (Malicious Software Download)

**Keylogger**  
A program or device records what is typed, usually to steal passwords.  
First step: Stop typing passwords on that device. Change them from a clean device.  
Source: MITRE ATT&CK T1056.001 (Keylogging)

**Spyware**  
A program secretly records the screen, the microphone or the camera.  
First step: Disconnect the device and run a full malware scan.  
Source: MITRE ATT&CK T1113 and T1123

**Clipboard hijacker**  
The program replaces a copied payment address with the attacker's address.  
First step: Stop payments and check the address by hand. Then run a malware scan.  
Source: MITRE ATT&CK T1115; CAPEC-637

**Password stealer**  
The program takes passwords that are saved in the browser.  
First step: Change the passwords from a clean device and sign out all sessions.  
Source: MITRE ATT&CK T1555.003

**Fileless malware**  
Harmful code runs in memory through normal system tools.  
First step: Disconnect the device, but leave it on, because the evidence is in memory.  
Source: MITRE ATT&CK T1059.001 and T1027.011

**Bootkit**  
The program starts before the operating system, so normal scans may miss it.  
First step: Disconnect the device. The IT team must reinstall it from clean media.  
Source: MITRE ATT&CK T1542.003

**Rootkit**  
The program hides itself and other programs from the system.  
First step: Disconnect the device. The IT team must reinstall it.  
Source: MITRE ATT&CK T1014; CAPEC-552

**Malicious code package**  
A programmer installs a code package that has harmful code in it.  
First step: Remove the package and change the keys on that computer.  
Source: MITRE ATT&CK T1195.001; CAPEC-538

**Poisoned software update**  
The attacker puts harmful code into a real program before it is sent to users.  
First step: Stop the update and follow the advice of the software maker.  
Source: MITRE ATT&CK T1195.002

**Botnet infection**  
The device is one of many that obey the attacker.  
First step: Disconnect the device and run a full malware scan.  
Source: MITRE ATT&CK T1583.005

**Remote access trojan**  
The attacker sees the screen and controls the device from far away.  
First step: Disconnect the device from the network and call the IT team.  
Source: MITRE ATT&CK T1219

**Worm**  
A program copies itself from machine to machine without any help from a user.  
First step: Disconnect the infected machines from the network, then update the others.  
Source: NIST SP 800-83 Rev. 1; MITRE ATT&CK T1210

**Macro malware**  
A document asks the user to turn on macros, which then run harmful code.  
First step: Close the document, disconnect the device and run a scan.  
Source: MITRE ATT&CK T1059.005 and T1204.002

**Drive-by download**  
A web page installs a program without asking the user.  
First step: Disconnect the device, run a scan and update the browser.  
Source: MITRE ATT&CK T1189

**Trojan**  
A harmful program that pretends to be a useful one.  
First step: Disconnect the device from the network and run a full malware scan.  
Source: NIST SP 800-83 Rev. 1; MITRE ATT&CK T1204.002

**Email bombing**  
Hundreds of emails hide one important message, such as a payment notice.  
First step: Look for messages from your bank and tell the IT team.  
Source: MITRE ATT&CK T1667

**Business email compromise**  
A message that seems to come from a manager or supplier asks for money.  
First step: Do not pay. Call the person on a number that you already know.  
Source: MITRE ATT&CK T1657 (Financial Theft)

**Whaling**  
Spear phishing that is aimed at a senior manager.  
First step: Do not reply or click. Check by phone and report the message.  
Source: MITRE ATT&CK T1566; CAPEC-163

**Spear phishing**  
A fake message written for one person or one organisation.  
First step: Do not reply or click. Check with the sender by phone and report the message to the IT team.  
Source: MITRE ATT&CK T1566.001 and T1566.002

**QR code phishing**  
A QR code leads to a false login page.  
First step: Do not scan it. If a password was typed, change it on the real site.  
Source: MITRE ATT&CK T1660

**Phishing**  
A fake message sent to many people to steal details or make them open something harmful.  
First step: Do not reply or click. Report the message. If a password was typed, change it on the real site.  
Source: MITRE ATT&CK T1566; NIST Small Business Cybersecurity Corner

**Tech support scam**  
A caller pretends to be support staff and asks for control of the computer.  
First step: End the call. If the caller had control, disconnect the computer.  
Source: MITRE ATT&CK T1566.004 and T1219

**Voice phishing (vishing)**  
A caller pretends to be a bank or an office to get details.  
First step: End the call and ring the official number.  
Source: MITRE ATT&CK T1566.004

**SMS phishing (smishing)**  
A text message has a link to a false page.  
First step: Do not open the link. Report the message and delete it.  
Source: MITRE ATT&CK T1660; CAPEC-164

**Social media phishing**  
A false message comes through a social network or chat app.  
First step: Do not click. Report the account that sent it.  
Source: MITRE ATT&CK T1566.003

**RFID card cloning**  
A contactless card is copied from a short distance.  
First step: Cancel the card and check the entry logs.  
Source: CAPEC-399

**Card skimming**  
A hidden reader on a machine copies the magnetic strip of a card.  
First step: Call the bank and block the card.  
Source: CAPEC-397

**Dumpster diving**  
Someone finds useful papers or disks in the rubbish.  
First step: List what was thrown away and change any passwords on it.  
Source: CAPEC-406

**Stolen device**  
A laptop or phone with data on it is stolen.  
First step: Lock or erase it from far away and change its passwords.  
Source: CAPEC-507 (Physical Theft)

**Tailgating**  
Someone walks through a locked door behind a member of staff.  
First step: Tell the security desk and check the visitor list.  
Source: CAPEC-390 (Bypassing Physical Security)

**USB baiting**  
A USB stick with harmful files is left for someone to find.  
First step: Do not plug it in. Give it to the IT team.  
Source: MITRE ATT&CK T1091

**Shoulder surfing**  
Someone watches the screen or the keyboard.  
First step: Change the password that was seen.  
Source: CAPEC-508

**Fake CAPTCHA (ClickFix)**  
A false check page tells the user to paste a command into the computer.  
First step: Do not paste it. If you did, disconnect the device and call the IT team.  
Source: MITRE ATT&CK T1204.004

**Watering hole**  
The attacker infects a website that the target group often visits.  
First step: Stop visiting the site and scan the devices that did.  
Source: MITRE ATT&CK T1189

**Pretexting**  
The attacker invents a story to get information from a person.  
First step: Give no more details. Check who the person is through an official number.  
Source: CAPEC-407

**Leaked keys in code**  
A password or key is left in program code that others can read.  
First step: Cancel the key and make a new one. Deleting the line is not enough.  
Source: MITRE ATT&CK T1552.001

**Cloud storage leak**  
Files in online storage can be opened by anyone.  
First step: Make the storage private and check the logs to see who opened it.  
Source: MITRE ATT&CK T1530

**Data tampering**  
Someone changes stored data, such as marks or payments.  
First step: Keep the logs and compare the data with a backup.  
Source: MITRE ATT&CK T1565.001

**Insider data theft**  
Someone with a genuine account copies data they are not allowed to take.  
First step: Keep the access logs and tell the security team and human resources. Do not confront the person.  
Source: MITRE ATT&CK T1052 and T1567; NIST SP 800-61 Rev. 2
