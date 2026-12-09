const BOOKS_DATA = [
  {
    id: "monkey-crocodile",
    title: "The Monkey and the Crocodile",
    origin: "Panchatantra Tale",
    readingTime: "4 min read",
    coverBg: "linear-gradient(135deg, #10b981 0%, #047857 100%)",
    accentColor: "#047857",
    emoji: "🐒🐊",
    badge: "Clever Thinking",
    pages: [
      "Once upon a time, a clever monkey lived in a huge jamun tree on the bank of a wide river. The tree was full of sweet, juicy purple berries all year round.",
      "One hot afternoon, a hungry crocodile swam up to the riverbank to rest under the shade of the tree. The kind monkey tossed down a handful of sweet purple berries. 'Try these!' said the monkey. 'They are delicious!'",
      "The crocodile loved the berries so much that he came back every single day. Soon, the monkey and the crocodile became best friends. They talked for hours, and the monkey always sent extra berries home for the crocodile's wife.",
      "One evening, the crocodile's wife ate the sweet fruit and had a greedy thought. 'If these berries are this sweet,' she told her husband, 'imagine how sweet the monkey's heart must be! Bring him to me for dinner!'",
      "The crocodile felt terrible, because the monkey was his best friend, but his wife refused to listen. The next day, the crocodile swam to the tree and called out, 'Friend! My wife wants to thank you for the berries. Hop on my back and come to our home for dinner!'",
      "The monkey happily jumped onto the crocodile's broad back. As they reached the middle of the deep river, the crocodile began to sink lower in the water and confessed, 'I am sorry, friend. My wife wants to eat your heart.'",
      "The monkey's heart raced, but he stayed calm and used his wits. 'Oh, why didn't you say so earlier?' said the monkey. 'I left my heart back in the branches of the jamun tree to keep it safe! Let's swim back right away and get it.'",
      "The foolish crocodile turned around and swam straight back to the riverbank. As soon as they reached the shore, the monkey leaped high onto the tallest branch and laughed, 'You silly crocodile! Nobody leaves their heart in a tree. Our friendship is over!' And the clever monkey was safe."
    ],
    quiz: [
      {
        question: "What kind of fruit grew on the monkey's tree?",
        options: ["Sweet yellow mangoes", "Sweet purple jamun berries", "Crunchy red apples", "Golden bananas"],
        correctIndex: 1,
        explanation: "The monkey lived in a jamun tree full of sweet, juicy purple berries."
      },
      {
        question: "How did the monkey and the crocodile become friends?",
        options: ["They raced across the river", "The monkey shared sweet berries with him", "The crocodile saved the monkey from a storm", "They lived in the same cave"],
        correctIndex: 1,
        explanation: "The kind monkey tossed sweet berries down to the hungry crocodile, and he came back every day."
      },
      {
        question: "Why did the crocodile invite the monkey to his house?",
        options: ["To play board games", "To pick more berries", "Because his greedy wife wanted to eat the monkey's heart", "To meet his baby crocodiles"],
        correctIndex: 2,
        explanation: "The crocodile's wife thought the monkey's heart would taste as sweet as the berries."
      },
      {
        question: "Where did the crocodile tell the monkey the truth?",
        options: ["In the middle of the deep river", "Under the jamun tree", "Inside the crocodile's cave", "Before the monkey jumped on his back"],
        correctIndex: 0,
        explanation: "The crocodile waited until they were in the middle of the deep river before confessing."
      },
      {
        question: "How did the monkey trick the crocodile?",
        options: ["He threw rocks at him", "He said he left his heart back in the tree", "He swam away underwater", "He called other monkeys for help"],
        correctIndex: 1,
        explanation: "The monkey quickly made up a story that he kept his heart safe in the branches of the jamun tree."
      },
      {
        question: "What did the monkey do as soon as they reached the riverbank?",
        options: ["He apologized to the crocodile", "He climbed onto the crocodile's tail", "He leaped up into the tallest branch of the tree", "He went to sleep"],
        correctIndex: 2,
        explanation: "The monkey jumped straight up to safety in the tallest branch."
      },
      {
        question: "What is the main lesson of this story?",
        options: ["Never eat purple berries", "Staying calm and thinking fast can get you out of danger", "Crocodiles are great swimmers", "Always share your dinner"],
        correctIndex: 1,
        explanation: "Even when trapped in the middle of the river, the monkey stayed calm and outsmarted the crocodile."
      }
    ]
  },
  {
    id: "lion-and-mouse",
    title: "The Lion and the Mouse",
    origin: "Aesop's Fables",
    readingTime: "3 min read",
    coverBg: "linear-gradient(135deg, #f59e0b 0%, #b45309 100%)",
    accentColor: "#b45309",
    emoji: "🦁🐭",
    badge: "Kindness",
    pages: [
      "One sunny afternoon, a mighty lion was fast asleep in the warm grass of the jungle. A tiny gray mouse was hurrying home and accidentally ran right across the lion's giant nose!",
      "The lion woke up with a loud ROAR and trapped the little mouse under his huge paw. 'How dare you wake the king of the jungle!' growled the lion, opening his sharp jaws.",
      "'Please, mighty Lion, let me go!' squeaked the mouse, trembling from head to tail. 'If you spare my life today, I promise I will help you someday!'",
      "The lion laughed so hard that the leaves shook on the trees. 'You? Help me? You are far too small!' Still, the lion was feeling generous, so he lifted his paw and let the little mouse scamper away.",
      "A few weeks later, the lion was prowling through the forest when he stepped into a hunter's trap. Thick, heavy ropes dropped down and tangled him tightly in a net.",
      "The lion roared and struggled with all his might, but the ropes only pulled tighter. Hearing the roar, the little mouse rushed to the spot. 'Don't worry, friend! I will keep my promise!'",
      "Using his sharp little teeth, the mouse gnawed and nibbled at the thick ropes. Nibble, nibble, snap! Soon, a big hole opened in the net, and the mighty lion stepped out free. 'Thank you, little friend,' said the lion. 'Even the smallest friend can be a great help!'"
    ],
    quiz: [
      {
        question: "How did the mouse accidentally wake up the lion?",
        options: ["By shouting loudly", "By running across the lion's nose", "By dropping a coconut", "By pulling the lion's tail"],
        correctIndex: 1,
        explanation: "The mouse was hurrying home and ran right across the sleeping lion's nose."
      },
      {
        question: "Why did the lion laugh when the mouse promised to help him?",
        options: ["The mouse told a funny joke", "The lion thought the mouse was too tiny to ever help a big lion", "The lion was ticklish", "The mouse fell down"],
        correctIndex: 1,
        explanation: "The lion thought a tiny mouse could never help the strong king of the jungle."
      },
      {
        question: "What happened to the lion a few weeks later?",
        options: ["He got lost in the desert", "He hurt his paw", "He got caught in a hunter's rope net", "He fell into a river"],
        correctIndex: 2,
        explanation: "The lion stepped into a hunter's trap and got tangled in thick ropes."
      },
      {
        question: "How did the mouse rescue the lion?",
        options: ["He chewed through the ropes with his sharp teeth", "He untied a giant knot", "He called the elephants", "He dug a tunnel under the net"],
        correctIndex: 0,
        explanation: "The mouse used his sharp little teeth to nibble through the thick ropes."
      },
      {
        question: "What does this story teach us?",
        options: ["Lions sleep all day", "No act of kindness is ever wasted, no matter how small you are", "Mice are stronger than lions", "Never walk in the jungle"],
        correctIndex: 1,
        explanation: "The lion's kindness saved the mouse, and later the small mouse was able to save the lion."
      }
    ]
  },
  {
    id: "tortoise-and-hare",
    title: "The Tortoise and the Hare",
    origin: "Aesop's Fables",
    readingTime: "3 min read",
    coverBg: "linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%)",
    accentColor: "#1d4ed8",
    emoji: "🐢🐇",
    badge: "Perseverance",
    pages: [
      "In a sunny meadow lived a speedy hare who loved to brag about how fast he could run. Every morning, he teased the slow-moving tortoise. 'Watch out, slowpoke! By the time you take one step, I can run around the whole hill!'",
      "The tortoise smiled calmly and replied, 'You are very fast, Hare, but I bet I can beat you in a race.' The hare burst out laughing. 'A race? Against you? You're on!'",
      "All the forest animals gathered at the starting line. The fox waved a green flag and shouted, 'Ready, set, GO!' In a flash, the hare zoomed down the path like a rocket.",
      "The tortoise began walking slowly—plod, plod, plod—one steady step after another. Halfway through the race, the hare looked back and couldn't even see the tortoise. 'I have plenty of time for a quick nap under this shady tree,' yawned the hare.",
      "While the hare snoozed soundly, the tortoise kept moving without stopping once. Plod, plod, plod—past the pond, up the hill, and right past the sleeping hare!",
      "When the hare finally woke up and stretched, the sun was getting low. He looked toward the finish line and gasped—the tortoise was just inches away! The hare sprinted as fast as his legs could go, but it was too late. The tortoise crossed the finish line first, cheering with all the animals!"
    ],
    quiz: [
      {
        question: "Why did the hare tease the tortoise at the beginning?",
        options: ["Because the tortoise had a funny shell", "Because the hare liked to brag about being much faster", "Because the tortoise lost his hat", "Because the hare wanted to swim"],
        correctIndex: 1,
        explanation: "The speedy hare always bragged about his speed and called the tortoise a slowpoke."
      },
      {
        question: "Which animal started the race with a green flag?",
        options: ["The bear", "The owl", "The fox", "The squirrel"],
        correctIndex: 2,
        explanation: "The fox waved a green flag and shouted 'Ready, set, GO!'"
      },
      {
        question: "What mistake did the hare make halfway through the race?",
        options: ["He ran the wrong way", "He stopped to take a nap under a shady tree", "He stopped to eat carrots", "He tripped over a log"],
        correctIndex: 1,
        explanation: "Because he was far ahead, the hare got overconfident and took a nap."
      },
      {
        question: "How did the tortoise win the race?",
        options: ["He found a shortcut", "He rode on a bicycle", "He kept walking steadily without stopping", "He woke the hare up early"],
        correctIndex: 2,
        explanation: "The tortoise never stopped or gave up—he took one steady step after another."
      },
      {
        question: "What is the famous lesson of this story?",
        options: ["Naps are always bad", "Slow and steady wins the race", "Hares cannot run fast", "Never race in a meadow"],
        correctIndex: 1,
        explanation: "Steady effort and not giving up beats bragging and slacking off."
      }
    ]
  },
  {
    id: "clever-rabbit-lion",
    title: "The Clever Rabbit and the Lion",
    origin: "Panchatantra Tale",
    readingTime: "4 min read",
    coverBg: "linear-gradient(135deg, #8b5cf6 0%, #5b21b6 100%)",
    accentColor: "#5b21b6",
    emoji: "🐇👑",
    badge: "Outsmarting Bullies",
    pages: [
      "Deep in a green forest lived a fierce, grumpy lion named Bhasuraka. He roared all day and frightened every animal in the woods.",
      "One day, the animals held a meeting and made a deal with the lion. 'If you stop chasing us around the forest,' they said, 'one animal will come to your cave every afternoon for your lunch.' The lazy lion agreed.",
      "Soon, it was the turn of a small, clever rabbit. As he hopped slowly toward the lion's cave, he passed an old, deep stone well filled with clear water. Suddenly, the rabbit had a brilliant idea!",
      "He waited until lunch time was way overdue, then hopped up to the lion's cave panting hard. The lion was furious! 'Why are you late?! I am starving!' he roared.",
      "'Forgive me, Your Majesty!' bowed the rabbit. 'Another huge lion stopped me on the path! He shouted that HE is the true king of this forest!'",
      "The lion's eyes flashed with anger. 'Another lion in MY forest? Take me to him right now!' The rabbit led the angry lion straight to the deep stone well and pointed inside. 'Look down there, Your Majesty. He is hiding inside that castle!'",
      "The lion peered over the edge of the well and saw his own reflection staring back from the water. Thinking it was another lion, he let out a thunderous ROAR—and heard his own roar echo right back! Furious, the lion leaped into the well to fight his reflection, splashing down trapped inside, and the forest animals lived happily ever after."
    ],
    quiz: [
      {
        question: "What deal did the forest animals make with the lion?",
        options: ["They would build him a palace", "One animal would come to his cave each afternoon if he stopped chasing them", "They would bring him fruit every morning", "They would teach him how to swim"],
        correctIndex: 1,
        explanation: "The animals promised one animal would visit his cave each afternoon so the rest could live in peace."
      },
      {
        question: "Why did the clever rabbit arrive late to the lion's cave?",
        options: ["He got lost in the woods", "He waited on purpose as part of his clever plan", "He hurt his foot", "He fell asleep"],
        correctIndex: 1,
        explanation: "The rabbit arrived late on purpose so the lion would be angry and fall for his trick."
      },
      {
        question: "What excuse did the rabbit give for being late?",
        options: ["A river flooded the road", "Another lion claimed to be the true king of the forest", "A bear stole his map", "It was raining too hard"],
        correctIndex: 1,
        explanation: "The rabbit told the lion that another fierce lion stopped him on the path."
      },
      {
        question: "What did the lion actually see when he looked into the well?",
        options: ["A giant crocodile", "His own reflection in the water", "A hidden cave", "Another lion"],
        correctIndex: 1,
        explanation: "The clear water at the bottom of the well showed the lion's own reflection."
      },
      {
        question: "What made the lion jump into the well?",
        options: ["He wanted a drink of water", "He heard his own roar echo back and wanted to fight the 'other' lion", "The rabbit pushed him", "He slipped on a wet rock"],
        correctIndex: 1,
        explanation: "Hearing his own echo made the lion furious, so he leaped in to fight his reflection."
      },
      {
        question: "What is the main message of this tale?",
        options: ["Wells are very deep", "Brains and cleverness can defeat brute strength", "Rabbits are faster than lions", "Lions love swimming"],
        correctIndex: 1,
        explanation: "Even though the rabbit was small, his smart plan defeated a much bigger bully."
      }
    ]
  }
];
