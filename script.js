// Story Data Structure
const story = {
    start: {
        text: "You find yourself standing at the edge of an ancient forest. The trees tower above you, their branches creating a canopy that filters the sunlight into mystical patterns. A worn path leads into the darkness ahead, and you can hear the distant sound of a flowing river. A mysterious figure in a hooded cloak stands at the path's entrance, holding a glowing crystal.",
        choices: [
            {
                text: "Approach the mysterious figure and ask about the crystal",
                next: "approachFigure"
            },
            {
                text: "Enter the forest path alone, ignoring the figure",
                next: "enterForest"
            },
            {
                text: "Follow the sound of the river instead",
                next: "followRiver"
            }
        ]
    },
    approachFigure: {
        text: "As you approach, the figure turns to face you. The hood falls back to reveal an elderly woman with wise, kind eyes. 'I've been waiting for you, traveler,' she says, offering you the crystal. 'This is the Crystal of Truth. It will guide you, but beware - it shows both light and shadow. Take it, and your journey will be forever changed.'",
        choices: [
            {
                text: "Accept the crystal gratefully",
                next: "acceptCrystal"
            },
            {
                text: "Ask more questions before accepting",
                next: "askQuestions"
            },
            {
                text: "Politely decline and continue on your own",
                next: "declineCrystal"
            }
        ]
    },
    acceptCrystal: {
        text: "You take the crystal, and it immediately begins to glow brighter in your hands. Warmth spreads through your body, and you feel a connection to something greater. The old woman smiles. 'The crystal has chosen you. Follow its light - it will lead you to the Temple of Wisdom, where your true quest begins. But remember, the path is not easy, and you will face trials that test your heart.'",
        choices: [
            {
                text: "Follow the crystal's light toward the temple",
                next: "templePath"
            },
            {
                text: "Ask the woman to accompany you",
                next: "askCompanion"
            }
        ]
    },
    askQuestions: {
        text: "'What dangers lie ahead?' you ask. The woman's expression grows serious. 'The forest holds many secrets - some beautiful, some treacherous. You may encounter the Shadow Wolves, guardians of the dark paths, or the Light Sprites, who test your purity of heart. The crystal will help, but ultimately, your choices determine your fate.'",
        choices: [
            {
                text: "Accept the crystal with this knowledge",
                next: "acceptCrystal"
            },
            {
                text: "Thank her and proceed without the crystal",
                next: "declineCrystal"
            }
        ]
    },
    declineCrystal: {
        text: "You thank the woman but choose to continue alone. She nods respectfully. 'Your path is your own. May wisdom guide you.' As you enter the forest, you notice two distinct paths ahead - one bathed in golden light, the other shrouded in mist.",
        choices: [
            {
                text: "Take the golden path",
                next: "goldenPath"
            },
            {
                text: "Take the misty path",
                next: "mistyPath"
            }
        ]
    },
    enterForest: {
        text: "You step onto the forest path, leaving the figure behind. The air grows cooler as you venture deeper. Strange sounds echo around you - the rustling of leaves, distant howls, and what sounds like whispers. After walking for what feels like hours, you come to a clearing where three paths converge. Each path has a different symbol carved into a stone marker.",
        choices: [
            {
                text: "Take the path marked with a sword",
                next: "swordPath"
            },
            {
                text: "Take the path marked with a book",
                next: "bookPath"
            },
            {
                text: "Take the path marked with a heart",
                next: "heartPath"
            }
        ]
    },
    followRiver: {
        text: "You follow the sound of flowing water and soon discover a beautiful river with crystal-clear water. On the riverbank, you see a small wooden boat tied to a tree. A note attached reads: 'For the brave soul who seeks the truth.' Across the river, you can see a magnificent castle with towers reaching toward the sky.",
        choices: [
            {
                text: "Untie the boat and row across the river",
                next: "rowBoat"
            },
            {
                text: "Look for a bridge or another way across",
                next: "findBridge"
            },
            {
                text: "Follow the river downstream",
                next: "downstream"
            }
        ]
    },
    templePath: {
        text: "The crystal glows brighter, creating a path of light through the forest. As you follow it, the trees seem to part before you. You arrive at the Temple of Wisdom - an ancient structure covered in glowing runes. At the entrance, two guardians stand watch: a warrior with a flaming sword and a scholar with a glowing tome.",
        choices: [
            {
                text: "Approach the warrior guardian",
                next: "warriorGuardian"
            },
            {
                text: "Approach the scholar guardian",
                next: "scholarGuardian"
            },
            {
                text: "Try to enter between them",
                next: "bypassGuardians"
            }
        ]
    },
    askCompanion: {
        text: "'I cannot accompany you,' the woman says with a sad smile. 'My time here is limited, and your journey must be your own. But I will give you this advice: trust your heart, but question your fears. The path ahead will test you, but remember that every challenge is also an opportunity for growth.' She fades away, leaving you with the glowing crystal.",
        choices: [
            {
                text: "Continue toward the temple with renewed determination",
                next: "templePath"
            }
        ]
    },
    goldenPath: {
        text: "The golden path leads you through a beautiful meadow filled with flowers that seem to sing. Light Sprites dance around you, their laughter like music. They offer you a choice: 'You may stay here in eternal peace, or continue to face the trials ahead. What is your heart's desire?'",
        choices: [
            {
                text: "Stay in this peaceful place",
                next: "endingPeace"
            },
            {
                text: "Thank them but continue your quest",
                next: "continueQuest"
            }
        ]
    },
    mistyPath: {
        text: "The misty path leads you into a dark part of the forest. Shadow Wolves emerge from the fog, their eyes glowing. They circle you but don't attack. Their leader speaks: 'You have entered our domain. Prove your courage, and we will guide you. Show fear, and you will be lost forever.'",
        choices: [
            {
                text: "Stand your ground and show courage",
                next: "showCourage"
            },
            {
                text: "Try to run back",
                next: "endingLost"
            }
        ]
    },
    swordPath: {
        text: "The path marked with a sword leads you to an ancient training ground. Weapons of all kinds line the walls, and in the center stands a master warrior. 'To proceed, you must prove your skill,' he says. 'Choose your weapon and face the training dummy.'",
        choices: [
            {
                text: "Choose the sword and train",
                next: "trainSword"
            },
            {
                text: "Choose the bow and train",
                next: "trainBow"
            },
            {
                text: "Refuse to fight and seek another way",
                next: "refuseFight"
            }
        ]
    },
    bookPath: {
        text: "The path marked with a book leads you to a magnificent library. Books float in the air, and ancient knowledge surrounds you. A wise librarian appears. 'To gain wisdom, you must answer three riddles. Fail, and you will forget everything you know. Succeed, and great knowledge will be yours.'",
        choices: [
            {
                text: "Accept the challenge",
                next: "riddleChallenge"
            },
            {
                text: "Browse the library first",
                next: "browseLibrary"
            }
        ]
    },
    heartPath: {
        text: "The path marked with a heart leads you to a garden where emotions take physical form. You see joy as golden butterflies, sorrow as gentle rain, and courage as a bright flame. A voice asks: 'What emotion will guide your journey?'",
        choices: [
            {
                text: "Choose courage",
                next: "chooseCourage"
            },
            {
                text: "Choose wisdom",
                next: "chooseWisdom"
            },
            {
                text: "Choose compassion",
                next: "chooseCompassion"
            }
        ]
    },
    rowBoat: {
        text: "You untie the boat and begin rowing across the river. The water is calm, and you make good progress. Halfway across, you notice something glimmering beneath the surface. As you reach the other side, you find yourself at the castle gates, which open automatically as you approach.",
        choices: [
            {
                text: "Enter the castle",
                next: "enterCastle"
            },
            {
                text: "Investigate the glimmering object in the water first",
                next: "investigateWater"
            }
        ]
    },
    findBridge: {
        text: "You follow the riverbank and discover an old stone bridge covered in ivy. As you cross, you notice the bridge is enchanted - each step reveals a memory from your past. At the center, you must face your greatest fear or your fondest memory.",
        choices: [
            {
                text: "Face your greatest fear",
                next: "faceFear"
            },
            {
                text: "Embrace your fondest memory",
                next: "embraceMemory"
            }
        ]
    },
    downstream: {
        text: "Following the river downstream, you discover a hidden village where the river people live. They welcome you warmly and share stories of the ancient quest. They offer you supplies and a map that shows secret paths through the forest.",
        choices: [
            {
                text: "Accept their help and follow the map",
                next: "followMap"
            },
            {
                text: "Thank them but continue your original path",
                next: "continueOriginal"
            }
        ]
    },
    warriorGuardian: {
        text: "The warrior guardian tests your strength and courage. After a challenging but fair trial, you prove yourself worthy. 'You have shown both strength and honor,' the warrior says. 'Enter the temple, and may your quest be successful.' The temple doors open, revealing a chamber filled with ancient artifacts.",
        choices: [
            {
                text: "Enter the temple chamber",
                next: "templeChamber"
            }
        ]
    },
    scholarGuardian: {
        text: "The scholar guardian presents you with ancient texts and asks you to solve a complex puzzle. Using your wisdom and the crystal's light, you successfully solve it. 'Your mind is sharp and your heart is true,' the scholar says. 'Enter the temple, seeker of knowledge.'",
        choices: [
            {
                text: "Enter the temple chamber",
                next: "templeChamber"
            }
        ]
    },
    bypassGuardians: {
        text: "You try to slip between the guardians, but they notice immediately. However, instead of stopping you, they both nod in approval. 'Cleverness is also a virtue,' they say in unison. 'You have shown resourcefulness. Enter, but know that the greatest challenges lie ahead.'",
        choices: [
            {
                text: "Enter the temple chamber",
                next: "templeChamber"
            }
        ]
    },
    endingPeace: {
        text: "You choose to stay in the peaceful meadow with the Light Sprites. Time seems to stand still as you live in eternal harmony. While you have found peace, your quest remains unfinished, and the greater mysteries of the forest remain unexplored.",
        ending: true,
        title: "The Peaceful Ending"
    },
    continueQuest: {
        text: "The Light Sprites are impressed by your determination. They grant you a blessing of light that will protect you on your journey. With renewed strength, you continue deeper into the forest, knowing that greater challenges and rewards await.",
        choices: [
            {
                text: "Continue your adventure",
                next: "deepForest"
            }
        ]
    },
    showCourage: {
        text: "You stand firm, meeting the Shadow Wolves' gaze without flinching. After a tense moment, the leader howls in approval. 'You have proven yourself. We will guide you through the dark paths that others fear to tread.' The wolves lead you to a hidden passage that shortcuts through the forest.",
        choices: [
            {
                text: "Follow the Shadow Wolves",
                next: "shadowPath"
            }
        ]
    },
    endingLost: {
        text: "As you try to run, the mist thickens and you become completely disoriented. The Shadow Wolves howl in disappointment, and you realize you are lost in an endless maze of fog. Your quest ends here, but perhaps another traveler will find the courage you lacked.",
        ending: true,
        title: "The Lost Ending"
    },
    trainSword: {
        text: "You choose the sword and train diligently. The master warrior is impressed by your dedication and skill. 'You have the heart of a true warrior,' he says. 'Take this enchanted blade - it will serve you well on your quest.'",
        choices: [
            {
                text: "Continue with your new weapon",
                next: "armedQuest"
            }
        ]
    },
    trainBow: {
        text: "You choose the bow and show remarkable precision. The master warrior nods approvingly. 'Your aim is true, both with the bow and in life. Take this magical quiver - its arrows never miss their mark when your cause is just.'",
        choices: [
            {
                text: "Continue with your new weapon",
                next: "armedQuest"
            }
        ]
    },
    refuseFight: {
        text: "You explain that you seek a path of peace, not violence. The master warrior smiles. 'Wisdom in choosing your battles is the greatest strength. I will teach you the way of the peaceful warrior - using strength to protect, not to harm.'",
        choices: [
            {
                text: "Learn the way of the peaceful warrior",
                next: "peacefulWarrior"
            }
        ]
    },
    riddleChallenge: {
        text: "You accept the challenge. The librarian presents three riddles, and with careful thought and the crystal's guidance, you answer each one correctly. 'Excellent!' the librarian exclaims. 'You have proven your wisdom. This ancient tome will reveal secrets to you as you need them.'",
        choices: [
            {
                text: "Take the tome and continue",
                next: "tomeQuest"
            }
        ]
    },
    browseLibrary: {
        text: "You spend time browsing the library, absorbing knowledge from the floating books. One particular book catches your attention - it's about the history of the forest and the ancient quest. Reading it, you gain valuable insights that will help you on your journey.",
        choices: [
            {
                text: "Accept the riddle challenge now",
                next: "riddleChallenge"
            },
            {
                text: "Leave with the knowledge you've gained",
                next: "knowledgeQuest"
            }
        ]
    },
    chooseCourage: {
        text: "The flame of courage grows brighter and merges with you. You feel invincible, ready to face any challenge. The garden transforms, and a path of fire appears before you, leading to a great challenge that will test your newfound courage.",
        choices: [
            {
                text: "Follow the path of courage",
                next: "courageChallenge"
            }
        ]
    },
    chooseWisdom: {
        text: "The butterflies of joy transform into glowing orbs of wisdom that circle around you. Your mind becomes clearer, and you see solutions to problems you didn't know existed. A path of light appears, leading to the Library of Eternity.",
        choices: [
            {
                text: "Follow the path of wisdom",
                next: "wisdomPath"
            }
        ]
    },
    chooseCompassion: {
        text: "The gentle rain of sorrow transforms into a warm, healing light. You feel a deep connection to all living things. Creatures of the forest approach you, no longer afraid. They offer to guide you to a place where compassion is the greatest power.",
        choices: [
            {
                text: "Follow the path of compassion",
                next: "compassionPath"
            }
        ]
    },
    enterCastle: {
        text: "You enter the magnificent castle. Inside, you find a grand hall where a council of ancient beings awaits. 'You have reached the Castle of Choices,' says the eldest. 'Here, you must make the final decision that will determine not just your fate, but the fate of the entire realm.'",
        choices: [
            {
                text: "Listen to what they have to say",
                next: "finalChoice"
            }
        ]
    },
    investigateWater: {
        text: "You dive into the water and discover a glowing amulet at the bottom. As you touch it, visions flood your mind - you see the future, past, and present all at once. The amulet grants you the power of foresight, but with it comes great responsibility.",
        choices: [
            {
                text: "Take the amulet and enter the castle",
                next: "enterCastleAmulet"
            }
        ]
    },
    faceFear: {
        text: "You confront your greatest fear on the bridge. It takes the form of a dark shadow, but as you face it with courage, it transforms into a source of strength. The fear becomes your ally, teaching you that what you fear most can become your greatest power.",
        choices: [
            {
                text: "Continue across the bridge with newfound strength",
                next: "strengthenedQuest"
            }
        ]
    },
    embraceMemory: {
        text: "You embrace your fondest memory, and it fills you with warmth and determination. The memory becomes a guiding light, reminding you of what you're fighting for. The bridge solidifies, and you cross safely to the other side, your resolve stronger than ever.",
        choices: [
            {
                text: "Continue your quest with renewed purpose",
                next: "purposefulQuest"
            }
        ]
    },
    followMap: {
        text: "Following the secret map, you discover hidden paths that lead you directly to the heart of the forest. You avoid many dangers and reach the Ancient Grove, where the oldest tree in the forest stands. Its wisdom is yours to receive.",
        choices: [
            {
                text: "Approach the Ancient Tree",
                next: "ancientTree"
            }
        ]
    },
    continueOriginal: {
        text: "You thank the river people and continue on your original path. Their stories have given you valuable knowledge, and you feel more prepared for whatever lies ahead. The forest seems less mysterious now, and you walk with confidence.",
        choices: [
            {
                text: "Continue deeper into the forest",
                next: "deepForest"
            }
        ]
    },
    templeChamber: {
        text: "Inside the temple chamber, you find three artifacts glowing on pedestals: a crown of light, a staff of power, and a heart-shaped gem. A voice echoes: 'Choose the artifact that represents your true nature. This choice will shape your destiny.'",
        choices: [
            {
                text: "Choose the crown of light",
                next: "crownChoice"
            },
            {
                text: "Choose the staff of power",
                next: "staffChoice"
            },
            {
                text: "Choose the heart-shaped gem",
                next: "heartGemChoice"
            }
        ]
    },
    deepForest: {
        text: "You venture deeper into the forest, where the trees are so ancient they seem to whisper secrets. You come across a clearing where time itself seems to stand still. In the center, a portal shimmers with otherworldly energy.",
        choices: [
            {
                text: "Enter the portal",
                next: "portalAdventure"
            },
            {
                text: "Study the portal from a distance",
                next: "studyPortal"
            }
        ]
    },
    shadowPath: {
        text: "The Shadow Wolves guide you through dark, hidden passages. You emerge in a place you never expected - the back entrance to the Temple of Wisdom. The wolves nod in farewell and disappear into the shadows, leaving you at the temple's threshold.",
        choices: [
            {
                text: "Enter the temple",
                next: "templePath"
            }
        ]
    },
    armedQuest: {
        text: "Armed with your new weapon and the master's blessing, you continue your quest. The weapon seems to guide you, leading you toward a great challenge that awaits in the depths of the forest.",
        choices: [
            {
                text: "Follow where your weapon leads",
                next: "weaponGuided"
            }
        ]
    },
    peacefulWarrior: {
        text: "You learn the way of the peaceful warrior - using strength to protect the weak and defend what is right. This philosophy transforms you, and you feel a new kind of power flowing through you - the power of righteous protection.",
        choices: [
            {
                text: "Continue as a peaceful warrior",
                next: "peacefulQuest"
            }
        ]
    },
    tomeQuest: {
        text: "With the ancient tome, you gain access to knowledge that helps you navigate the forest's mysteries. The book reveals hidden paths, warns of dangers, and guides you toward your ultimate goal - the Heart of the Forest.",
        choices: [
            {
                text: "Journey to the Heart of the Forest",
                next: "heartOfForest"
            }
        ]
    },
    knowledgeQuest: {
        text: "Armed with the knowledge from the library, you understand the forest's secrets. You know which paths to take, which creatures to trust, and how to reach your destination. Your quest becomes clearer with each step.",
        choices: [
            {
                text: "Use your knowledge to find the Heart of the Forest",
                next: "heartOfForest"
            }
        ]
    },
    courageChallenge: {
        text: "The path of courage leads you to face a great dragon - not as an enemy, but as a test. The dragon challenges you to a battle of wills. You stand firm, and the dragon, impressed, grants you a scale that makes you immune to fear.",
        choices: [
            {
                text: "Continue with the dragon's blessing",
                next: "dragonBlessed"
            }
        ]
    },
    wisdomPath: {
        text: "The Library of Eternity contains all knowledge that ever was or will be. Here, you can learn anything, but you must choose wisely - too much knowledge can be overwhelming. You select the knowledge you need most for your quest.",
        choices: [
            {
                text: "Learn about the ultimate quest",
                next: "ultimateKnowledge"
            }
        ]
    },
    compassionPath: {
        text: "The path of compassion leads you to a village where creatures of all kinds live in harmony. They tell you of a great darkness threatening the forest, and only someone with a pure heart of compassion can save it. They ask for your help.",
        choices: [
            {
                text: "Agree to help save the forest",
                next: "saveForest"
            },
            {
                text: "Ask what is required",
                next: "askRequirements"
            }
        ]
    },
    finalChoice: {
        text: "The council explains: 'The realm is balanced between light and shadow. You must choose: maintain the balance as it is, tip it toward eternal light, or embrace the shadows. Each choice has consequences that will last for generations.'",
        choices: [
            {
                text: "Maintain the balance",
                next: "endingBalance"
            },
            {
                text: "Choose eternal light",
                next: "endingLight"
            },
            {
                text: "Embrace the shadows",
                next: "endingShadow"
            }
        ]
    },
    enterCastleAmulet: {
        text: "With the amulet of foresight, you enter the castle and see visions of all possible futures. The council is amazed. 'You have gained the power to see beyond the present. Use this gift wisely to make the ultimate choice.'",
        choices: [
            {
                text: "Make the final choice with foresight",
                next: "finalChoice"
            }
        ]
    },
    strengthenedQuest: {
        text: "With your fear transformed into strength, you feel unstoppable. The forest recognizes your power, and paths open before you that were hidden to others. You can now reach places and face challenges that would have been impossible before.",
        choices: [
            {
                text: "Use your new strength to reach the Heart of the Forest",
                next: "heartOfForest"
            }
        ]
    },
    purposefulQuest: {
        text: "With your memory as a guiding light, you know exactly what you're fighting for. This clarity makes every decision easier, and you move through the forest with purpose and determination. Nothing can stop you now.",
        choices: [
            {
                text: "Follow your purpose to the Heart of the Forest",
                next: "heartOfForest"
            }
        ]
    },
    ancientTree: {
        text: "The Ancient Tree speaks to you: 'I have watched over this forest for millennia. You have proven yourself worthy. I grant you the power to understand all living things and to bring harmony wherever you go. Use this gift to complete your quest.'",
        choices: [
            {
                text: "Accept the tree's gift and continue",
                next: "treeBlessed"
            }
        ]
    },
    crownChoice: {
        text: "You choose the crown of light. As you place it on your head, you are filled with divine radiance. You become a beacon of hope and leadership. The crown grants you the ability to inspire others and lead them toward a brighter future.",
        choices: [
            {
                text: "Use your leadership to unite the realm",
                next: "endingLeader"
            }
        ]
    },
    staffChoice: {
        text: "You choose the staff of power. Energy crackles through your body as you grasp it. You feel the raw power of magic at your fingertips. The staff makes you one of the most powerful beings in the realm, but with great power comes great responsibility.",
        choices: [
            {
                text: "Use your power to protect the realm",
                next: "endingProtector"
            }
        ]
    },
    heartGemChoice: {
        text: "You choose the heart-shaped gem. As you hold it, you feel a deep connection to all living things. The gem grants you the power of empathy and understanding. You can feel the emotions and needs of every creature in the forest.",
        choices: [
            {
                text: "Use your empathy to heal the realm",
                next: "endingHealer"
            }
        ]
    },
    portalAdventure: {
        text: "You step through the portal and find yourself in a realm between realms. Here, you meet the Guardian of Time, who offers you a choice: see all possible endings of your quest, or continue blind and let fate decide.",
        choices: [
            {
                text: "See all possible endings",
                next: "seeEndings"
            },
            {
                text: "Continue blind and trust fate",
                next: "trustFate"
            }
        ]
    },
    studyPortal: {
        text: "You study the portal carefully and discover it's a gateway to the Realm of Possibilities. By understanding its nature, you learn to control it. You can now create portals to anywhere in the forest, giving you unprecedented freedom.",
        choices: [
            {
                text: "Use your portal ability to reach the Heart of the Forest",
                next: "heartOfForest"
            }
        ]
    },
    weaponGuided: {
        text: "Your weapon leads you to a great battle arena where champions of old test new heroes. You must prove yourself in combat, but not to kill - to protect. You succeed, and the arena transforms into a gateway to the ultimate destination.",
        choices: [
            {
                text: "Enter the gateway",
                next: "ultimateDestination"
            }
        ]
    },
    peacefulQuest: {
        text: "As a peaceful warrior, you use your strength to help those in need throughout the forest. Your reputation grows, and creatures come to you for protection. You become a guardian of peace, and the forest itself recognizes you as its protector.",
        choices: [
            {
                text: "Accept your role as protector of the forest",
                next: "endingProtector"
            }
        ]
    },
    heartOfForest: {
        text: "You reach the Heart of the Forest - a glowing crystal that pulses with the life force of the entire realm. Here, you must make the ultimate choice: what will you do with this power? Will you use it to heal, to protect, to lead, or to maintain balance?",
        choices: [
            {
                text: "Use it to heal all wounds",
                next: "endingHealer"
            },
            {
                text: "Use it to protect the realm forever",
                next: "endingProtector"
            },
            {
                text: "Use it to maintain perfect balance",
                next: "endingBalance"
            },
            {
                text: "Share the power with all",
                next: "endingShared"
            }
        ]
    },
    dragonBlessed: {
        text: "With the dragon's blessing and immunity to fear, you are unstoppable. You face every challenge with confidence and emerge victorious. The forest itself seems to bow before you, recognizing your courage.",
        choices: [
            {
                text: "Claim your rightful place as the realm's champion",
                next: "endingChampion"
            }
        ]
    },
    ultimateKnowledge: {
        text: "You learn the ultimate truth: the quest was never about reaching a destination, but about the journey itself. Every choice you made shaped you into who you are now. With this understanding, you can choose any ending you desire.",
        choices: [
            {
                text: "Choose your perfect ending",
                next: "chooseEnding"
            }
        ]
    },
    saveForest: {
        text: "You agree to help, and the creatures guide you to the source of the darkness - a corrupted crystal that feeds on fear and despair. Using your compassion, you purify it, transforming it into a source of hope. The forest is saved, and you are hailed as its savior.",
        choices: [
            {
                text: "Accept your role as the forest's savior",
                next: "endingSavior"
            }
        ]
    },
    askRequirements: {
        text: "They explain: 'The darkness can only be purified by someone who truly understands compassion - not just feeling it, but acting on it selflessly. You must be willing to sacrifice something precious to you.'",
        choices: [
            {
                text: "Accept the sacrifice and help",
                next: "saveForest"
            },
            {
                text: "Consider other options",
                next: "considerOptions"
            }
        ]
    },
    endingBalance: {
        text: "You choose to maintain the balance between light and shadow. The realm enters an era of perfect harmony, where both forces work together in unity. You become the Keeper of Balance, ensuring that neither light nor shadow ever gains too much power. The forest thrives, and all creatures live in peace. Your wisdom is remembered for generations.",
        ending: true,
        title: "The Keeper of Balance"
    },
    endingLight: {
        text: "You choose eternal light, and the realm transforms into a place of endless day and joy. While darkness is banished, some creatures who needed the shadows fade away. The realm is bright and happy, but some say it lost its depth and mystery. You become the Bringer of Light, forever remembered for your choice.",
        ending: true,
        title: "The Bringer of Light"
    },
    endingShadow: {
        text: "You embrace the shadows, and the realm becomes a place of mystery and depth. While light still exists, shadows now hold equal power. Some creatures thrive in this new balance, while others adapt. You become the Shadow Lord, a figure of both fear and respect, forever shaping the realm's destiny.",
        ending: true,
        title: "The Shadow Lord"
    },
    endingLeader: {
        text: "With the crown of light, you unite all the creatures of the realm under your wise leadership. You establish a great kingdom where all are equal and all work together. Your reign brings an era of unprecedented prosperity and peace. You are remembered as the Great Unifier, whose leadership saved the realm.",
        ending: true,
        title: "The Great Unifier"
    },
    endingProtector: {
        text: "With your power and strength, you become the eternal protector of the realm. You stand guard against all threats, both from within and without. The realm knows peace and safety under your watchful eye. Generations remember you as the Guardian Eternal, the one who never faltered in defense of all.",
        ending: true,
        title: "The Guardian Eternal"
    },
    endingHealer: {
        text: "Using your empathy and the heart gem's power, you heal all wounds - physical, emotional, and spiritual. The realm becomes a place where no one suffers, where all pain is understood and comforted. You become the Great Healer, whose compassion transformed the world.",
        ending: true,
        title: "The Great Healer"
    },
    seeEndings: {
        text: "The Guardian of Time shows you all possible endings. You see yourself as a leader, a protector, a healer, a keeper of balance, and many other roles. With this knowledge, you can choose the path that calls to your heart most strongly.",
        choices: [
            {
                text: "Choose to be a leader",
                next: "endingLeader"
            },
            {
                text: "Choose to be a protector",
                next: "endingProtector"
            },
            {
                text: "Choose to be a healer",
                next: "endingHealer"
            },
            {
                text: "Choose to maintain balance",
                next: "endingBalance"
            }
        ]
    },
    trustFate: {
        text: "You choose to trust fate and continue your journey. The Guardian of Time is impressed by your courage. 'Those who trust fate often find the most surprising destinies,' they say, granting you a blessing. Your path becomes clear, leading you to your true calling.",
        choices: [
            {
                text: "Follow your true calling",
                next: "trueCalling"
            }
        ]
    },
    ultimateDestination: {
        text: "The gateway leads you to the ultimate destination - a place where all paths converge. Here, you meet your true self and understand your purpose. You realize that the entire quest was about discovering who you are meant to be.",
        choices: [
            {
                text: "Embrace your true purpose",
                next: "endingTrueSelf"
            }
        ]
    },
    treeBlessed: {
        text: "With the Ancient Tree's blessing, you can communicate with all living things. This power helps you understand the true needs of the realm. You use this understanding to make the perfect choice for everyone's benefit.",
        choices: [
            {
                text: "Make the perfect choice",
                next: "endingPerfect"
            }
        ]
    },
    chooseEnding: {
        text: "With ultimate knowledge, you understand that you can shape reality itself. You choose the ending that brings the most good to the most beings - a realm where all paths are valid, all choices respected, and all creatures free to be themselves.",
        choices: [
            {
                text: "Create your perfect realm",
                next: "endingPerfect"
            }
        ]
    },
    considerOptions: {
        text: "You consider other options, but realize that sometimes the greatest good requires personal sacrifice. After deep reflection, you understand that true compassion means putting others before yourself when it truly matters.",
        choices: [
            {
                text: "Accept the sacrifice",
                next: "saveForest"
            }
        ]
    },
    endingSavior: {
        text: "You save the forest from darkness, and your selfless act of compassion becomes legendary. The purified crystal becomes a beacon of hope, and the forest enters a golden age. You are remembered as the Compassionate Savior, whose love saved everything.",
        ending: true,
        title: "The Compassionate Savior"
    },
    endingChampion: {
        text: "You become the realm's greatest champion, feared by enemies and loved by allies. Your courage inspires generations, and your name becomes synonymous with bravery. The realm knows that as long as you stand, no evil can prevail. You are the Eternal Champion.",
        ending: true,
        title: "The Eternal Champion"
    },
    endingShared: {
        text: "You choose to share the power with all creatures of the realm. Instead of one ruler, everyone gains a measure of the forest's power. This creates a realm of equals, where every being has the ability to shape their own destiny. You become the Great Equalizer, forever changing the nature of power itself.",
        ending: true,
        title: "The Great Equalizer"
    },
    endingTrueSelf: {
        text: "You embrace your true self and your purpose becomes clear. You realize you were never meant to be a ruler, protector, or healer in the traditional sense. Instead, you become the Guide - helping others find their own paths and discover their own purposes. Your legacy is not in what you did, but in how you helped others become who they were meant to be.",
        ending: true,
        title: "The Guide"
    },
    endingPerfect: {
        text: "You create the perfect realm - not through power or force, but through understanding and wisdom. In this realm, balance is natural, all creatures are respected, and every path leads to growth. You become the Architect of Harmony, and your creation stands as a testament to what is possible when wisdom, compassion, and courage work together.",
        ending: true,
        title: "The Architect of Harmony"
    }
};

// Application State
let currentStoryId = 'start';
let storyHistory = ['start'];

// DOM Elements
const storyContent = document.getElementById('storyContent');
const restartBtn = document.getElementById('restartBtn');
const backBtn = document.getElementById('backBtn');

// Initialize the story
function init() {
    displayStory('start');
    restartBtn.addEventListener('click', restartStory);
    backBtn.addEventListener('click', goBack);
}

// Display story segment
function displayStory(storyId) {
    const storySegment = story[storyId];
    
    if (!storySegment) {
        console.error('Story segment not found:', storyId);
        return;
    }

    // Add fade-out effect
    storyContent.classList.add('fade-out');
    
    setTimeout(() => {
        // Clear previous content
        storyContent.innerHTML = '';
        
        // Check if it's an ending
        if (storySegment.ending) {
            displayEnding(storySegment);
        } else {
            displayStorySegment(storySegment);
        }
        
        // Update current story ID
        currentStoryId = storyId;
        
        // Update navigation buttons
        updateNavigation();
        
        // Add fade-in effect
        storyContent.classList.remove('fade-out');
        storyContent.classList.add('fade-in');
        
        // Scroll to top
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 300);
}

// Display regular story segment
function displayStorySegment(segment) {
    const textDiv = document.createElement('div');
    textDiv.className = 'story-text';
    textDiv.textContent = segment.text;
    storyContent.appendChild(textDiv);
    
    if (segment.choices && segment.choices.length > 0) {
        const choicesContainer = document.createElement('div');
        choicesContainer.className = 'choices-container';
        
        segment.choices.forEach((choice, index) => {
            const choiceBtn = document.createElement('button');
            choiceBtn.className = 'choice-btn';
            choiceBtn.textContent = choice.text;
            choiceBtn.addEventListener('click', () => makeChoice(choice.next));
            
            // Stagger animation
            choiceBtn.style.animationDelay = `${index * 0.1}s`;
            
            choicesContainer.appendChild(choiceBtn);
        });
        
        storyContent.appendChild(choicesContainer);
    }
}

// Display ending
function displayEnding(segment) {
    const endingDiv = document.createElement('div');
    endingDiv.className = 'ending';
    
    const title = document.createElement('h2');
    title.textContent = segment.title || 'The End';
    endingDiv.appendChild(title);
    
    const text = document.createElement('p');
    text.textContent = segment.text;
    endingDiv.appendChild(text);
    
    storyContent.appendChild(endingDiv);
}

// Handle user choice
function makeChoice(nextStoryId) {
    // Add to history
    storyHistory.push(nextStoryId);
    
    // Display next segment
    displayStory(nextStoryId);
}

// Restart story
function restartStory() {
    if (confirm('Are you sure you want to restart the story? All progress will be lost.')) {
        currentStoryId = 'start';
        storyHistory = ['start'];
        displayStory('start');
    }
}

// Go back to previous choice
function goBack() {
    if (storyHistory.length > 1) {
        storyHistory.pop(); // Remove current
        const previousId = storyHistory[storyHistory.length - 1];
        displayStory(previousId);
    }
}

// Update navigation buttons visibility
function updateNavigation() {
    // Show restart button if not at start
    if (currentStoryId !== 'start') {
        restartBtn.style.display = 'inline-block';
    } else {
        restartBtn.style.display = 'none';
    }
    
    // Show back button if there's history to go back to
    if (storyHistory.length > 1) {
        backBtn.style.display = 'inline-block';
    } else {
        backBtn.style.display = 'none';
    }
}

// Initialize when page loads
document.addEventListener('DOMContentLoaded', init);

