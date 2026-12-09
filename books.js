const BOOKS_DATA = [
  {
    id: "monkey-crocodile",
    title: "The Monkey and the Crocodile",
    category: "Folktales",
    origin: "Panchatantra Tale",
    readingTime: "4 min read",
    coverBg: "linear-gradient(135deg, #10b981 0%, #047857 100%)",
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
    category: "Animals & Nature",
    origin: "Aesop's Fables",
    readingTime: "3 min read",
    coverBg: "linear-gradient(135deg, #f59e0b 0%, #b45309 100%)",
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
    category: "Animals & Nature",
    origin: "Aesop's Fables",
    readingTime: "3 min read",
    coverBg: "linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%)",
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
    category: "Folktales",
    origin: "Panchatantra Tale",
    readingTime: "4 min read",
    coverBg: "linear-gradient(135deg, #8b5cf6 0%, #5b21b6 100%)",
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
  },
  {
    id: "missing-treehouse-key",
    title: "The Mystery of the Missing Key",
    category: "Magical & Mystery",
    origin: "Original Detective Story",
    readingTime: "5 min read",
    coverBg: "linear-gradient(135deg, #ec4899 0%, #9d174d 100%)",
    emoji: "🗝️🔍",
    badge: "Detective Clue",
    pages: [
      "Maya and her little brother Leo had a secret rule: nobody—not even their clumsy golden retriever, Biscuit—was allowed inside the Treehouse Clubhouse without the shiny brass key.",
      "On Saturday morning, Maya clipped the brass key onto her yellow pocket. Ten minutes later, she reached into her pocket and gasped. Empty! The key had vanished!",
      "'Don't panic!' said Leo, putting on his magnifying glass like a detective hat. 'Let's trace our steps backward from the porch.'",
      "First, they checked the garden hose where Maya had watered the tomatoes. No key—just muddy footprints and three bright red cherry tomatoes sitting on a step.",
      "Next, they checked the picnic blanket under the oak tree. Leo had been building a block tower there. 'Look!' whispered Leo. 'One wooden block is knocked over, and there's a streak of peanut butter on the grass!'",
      "Suddenly, they heard a soft *clink-clink* coming from inside Biscuit's doghouse. Maya peeked inside. Biscuit was lying on his belly with a peanut-butter-covered sandwich crust—and right between his front paws lay the shiny brass key!",
      "'Aha!' laughed Maya. 'Biscuit smelled peanut butter on my fingers when I put the key in my pocket, so he followed us and brought his prize to his doghouse!' With the key back in hand, the detectives unlocked the treehouse door for a great afternoon."
    ],
    quiz: [
      {
        question: "Where did Maya first put the brass key on Saturday morning?",
        options: ["Inside her shoe", "In her yellow pocket", "On the kitchen table", "Under a flowerpot"],
        correctIndex: 1,
        explanation: "Maya put the brass key in her yellow pocket before going outside."
      },
      {
        question: "What did Maya and Leo find by the garden hose?",
        options: ["The brass key", "A lost toy car", "Muddy footprints and three red cherry tomatoes", "Biscuit's collar"],
        correctIndex: 2,
        explanation: "There was no key by the hose, only muddy footprints and three red cherry tomatoes."
      },
      {
        question: "What clue did Leo spot near the oak tree?",
        options: ["A knocked-over wooden block and a streak of peanut butter", "A blue bird's feather", "A puddle of water", "A torn map"],
        correctIndex: 0,
        explanation: "Leo noticed a knocked-over block and a peanut butter streak near the picnic blanket."
      },
      {
        question: "Where was the key hiding the whole time?",
        options: ["Up in the treehouse", "Buried under the sandbox", "Between Biscuit's paws inside his doghouse", "Inside Maya's backpack"],
        correctIndex: 2,
        explanation: "They heard a clink-clink and found Biscuit with the key between his front paws."
      },
      {
        question: "Why had Biscuit taken the key?",
        options: ["He wanted to lock the door", "He smelled peanut butter near Maya's pocket", "Leo told him to hide it", "He thought it was a bone"],
        correctIndex: 1,
        explanation: "Peanut butter scent drew Biscuit's attention to Maya's pocket."
      },
      {
        question: "How did Maya and Leo solve the mystery?",
        options: ["By guessing randomly", "By tracing their steps backward and looking for clues", "By asking a neighbor", "By climbing through the window"],
        correctIndex: 1,
        explanation: "They retraced where they went and noticed small clues along the way."
      }
    ]
  },
  {
    id: "cloud-baker-sky",
    title: "Barnaby the Cloud Baker",
    category: "Magical & Mystery",
    origin: "Original Sky Tale",
    readingTime: "5 min read",
    coverBg: "linear-gradient(135deg, #06b6d4 0%, #0e7490 100%)",
    emoji: "☁️🧁",
    badge: "Silly Magic",
    pages: [
      "High above the sleepy hills lived Barnaby, a cheerful baker who didn't bake bread or cookies—he baked clouds! With a giant whisk, warm sunshine, and a puff of cool breeze, Barnaby shaped clouds for the whole wide world.",
      "Fluffy cumulus puffs were his favorite. They looked like sheep, castles, and ice cream cones, and they gave gentle shade to hikers and picnics below.",
      "One Tuesday morning, Barnaby was in a hurry to finish before breakfast. Instead of adding one pinch of cool wind to make clouds float nicely, he accidentally tipped in the whole jar of Giggle Sugar!",
      "Uh-oh! The clouds turned bright bubblegum pink and began bouncing like rubber balls across the sky. A giant pink cloud bounced past an airplane and waved with a puffy cloud-arm!",
      "Down below, kids on the playground looked up and burst out laughing as a cloud shaped like a winking puppy did somersaults over the swings.",
      "Barnaby knew he had to fix the sky before afternoon rain clouds arrived. He stirred in two scoops of Calm Lemon Mist and a gentle swirl of evening breeze.",
      "Slowly, the bouncy pink clouds settled into soft, snowy white puffs drifting peacefully across the blue sky. Barnaby wiped his forehead and smiled—next time, he would measure the Giggle Sugar with a teaspoon!"
    ],
    quiz: [
      {
        question: "What did Barnaby bake high above the hills?",
        options: ["Giant pizzas", "Clouds", "Apple pies", "Balloons"],
        correctIndex: 1,
        explanation: "Barnaby was a cloud baker who shaped clouds in the sky."
      },
      {
        question: "Which kind of clouds were Barnaby's favorite?",
        options: ["Stormy gray clouds", "Fluffy cumulus puffs", "Tiny fog strips", "Rainy dark clouds"],
        correctIndex: 1,
        explanation: "He loved fluffy cumulus puffs that looked like sheep, castles, and ice cream cones."
      },
      {
        question: "What mistake did Barnaby make on Tuesday morning?",
        options: ["He forgot to turn on the oven", "He tipped in a whole jar of Giggle Sugar by mistake", "He dropped his whisk into the ocean", "He fell asleep for three hours"],
        correctIndex: 1,
        explanation: "He accidentally poured a whole jar of Giggle Sugar into his cloud mix."
      },
      {
        question: "What happened to the clouds after the mix-up?",
        options: ["They turned purple and rained grape juice", "They turned pink and bounced like rubber balls", "They disappeared completely", "They turned into snow"],
        correctIndex: 1,
        explanation: "The clouds turned pink and bounced across the sky, even doing somersaults."
      },
      {
        question: "How did Barnaby calm the clouds back down?",
        options: ["By blowing them away with a fan", "By adding Calm Lemon Mist and a gentle breeze", "By painting over them", "By waiting until winter"],
        correctIndex: 1,
        explanation: "He mixed in Calm Lemon Mist and a gentle breeze to settle them."
      },
      {
        question: "What lesson did Barnaby learn at the end?",
        options: ["Never bake on Tuesdays", "Measure carefully instead of rushing", "Clouds don't like sunshine", "Always bake at night"],
        correctIndex: 1,
        explanation: "Rushing caused the spill, so he decided to measure carefully next time."
      }
    ]
  },
  {
    id: "pip-coral-reef-quest",
    title: "Pip and the Glowing Pearl",
    category: "Animals & Nature",
    origin: "Ocean Adventure",
    readingTime: "5 min read",
    coverBg: "linear-gradient(135deg, #0ea5e9 0%, #1e3a8a 100%)",
    emoji: "🐠🦪",
    badge: "Ocean Quest",
    pages: [
      "Pip was a curious little clownfish living in a bright coral reef. Every morning, he darted in and out of swaying sea anemones and raced bubbles to the surface.",
      "One day, an older sea turtle named Ollie told Pip about the Whispering Pearl—a rare sea-glass pearl hidden inside a giant clam shell near Sunken Ship Cove.",
      "Pip decided to visit the cove, even though the current there was strong. Instead of swimming straight against the rushing water, Pip remembered Ollie's advice: ride the eddies behind big rocks and rest where the water is calm.",
      "Zig-zagging from rock to rock, Pip made it safely to Sunken Ship Cove. Sunlight beamed through the water like spotlights, lighting up colorful sponges and starfish.",
      "There, resting on a bed of golden sand, was a giant clam shell cracked slightly open. Inside glowed a soft, silvery-blue pearl that hummed like a gentle ocean song.",
      "Pip didn't try to push the heavy shell open. Instead, he tickled the edge with a tiny feather of kelp. The clam opened wide, and the pearl sent out a warm glow that chased away the shadows in the cove.",
      "Pip admired the glowing pearl, wished the clam a peaceful day, and swam back home to tell Ollie all about the adventure—knowing that smart moves beat pushing against strong currents every time."
    ],
    quiz: [
      {
        question: "What kind of sea creature was Pip?",
        options: ["A giant whale", "A little clownfish", "A purple octopus", "A fast dolphin"],
        correctIndex: 1,
        explanation: "Pip was a curious little clownfish in a coral reef."
      },
      {
        question: "Who told Pip about the Whispering Pearl?",
        options: ["A crab", "Ollie the older sea turtle", "A jellyfish", "A seahorse"],
        correctIndex: 1,
        explanation: "Ollie the sea turtle told Pip about the pearl in Sunken Ship Cove."
      },
      {
        question: "How did Pip handle the strong water current?",
        options: ["He swam as hard as he could in a straight line", "He rested behind big rocks and rode calm eddies", "He walked on the ocean floor", "He waited for a boat"],
        correctIndex: 1,
        explanation: "Pip used big rocks for shelter and moved smartly instead of fighting the full current."
      },
      {
        question: "What did the pearl look like inside the clam?",
        options: ["Bright red and square", "Soft silvery-blue and glowing", "Tiny and black", "Covered in ice"],
        correctIndex: 1,
        explanation: "The pearl glowed with a soft, silvery-blue light."
      },
      {
        question: "Did Pip take the pearl home with him?",
        options: ["Yes, he hid it in his cave", "No, he left it in the cove after visiting", "He gave it to a shark", "He dropped it in the sand"],
        correctIndex: 1,
        explanation: "Pip admired it, wished the clam well, and swam back to share the story."
      },
      {
        question: "What is a smart takeaway from Pip's trip?",
        options: ["Work with the flow and use smart paths instead of forcing your way", "Never leave your home reef", "Clams can't open", "Ocean water is always still"],
        correctIndex: 0,
        explanation: "Using rocks and calm spots helped Pip reach the cove safely."
      }
    ]
  },
  {
    id: "birbal-counting-crows",
    title: "How Many Crows in the City?",
    category: "Folktales",
    origin: "Indian Wit Tale",
    readingTime: "4 min read",
    coverBg: "linear-gradient(135deg, #f97316 0%, #9a3412 100%)",
    emoji: "🐦🧠",
    badge: "Quick Wit",
    pages: [
      "In a bustling royal court, the emperor loved asking clever riddles to test his advisors. One bright morning, while looking out the palace window at the trees and rooftops, the emperor smiled.",
      "'Tell me, Birbal,' asked the emperor, 'exact to the single bird, how many crows live in our entire city today?'",
      "The other courtiers gasped and whispered to each other. Nobody could count every flying, hopping, or resting crow in a huge city in a single moment!",
      "Birbal paused for just a moment, counted on his fingers, and answered confidently: 'Your Majesty, there are exactly 14,728 crows in the city today.'",
      "The emperor raised an eyebrow and challenged him. 'Are you sure? What if there are more—or fewer?'",
      "'If you count them and find MORE crows,' Birbal replied smoothly, 'then some crows from nearby towns have come to visit their relatives in our city! If you find FEWER, then some of our crows have flown out to visit relatives in other towns!'",
      "The emperor burst out laughing and clapped his hands. Birbal hadn't guessed a random number for nothing—he gave a clever answer that made sense no matter what anyone checked!"
    ],
    quiz: [
      {
        question: "What question did the emperor ask Birbal?",
        options: ["How many horses are in the stable?", "How many crows live in the entire city today?", "What time is lunch?", "How tall is the tallest tree?"],
        correctIndex: 1,
        explanation: "The emperor asked for the exact number of crows in the city."
      },
      {
        question: "Why couldn't the other courtiers answer easily?",
        options: ["They didn't like birds", "Crows move around and fly across a big city all the time", "It was night time", "There were no crows around"],
        correctIndex: 1,
        explanation: "Counting every moving crow across a whole city at once isn't possible."
      },
      {
        question: "What number did Birbal give?",
        options: ["100", "14,728", "50,000", "999"],
        correctIndex: 1,
        explanation: "Birbal said there were 14,728 crows."
      },
      {
        question: "What did Birbal say if someone counted MORE crows?",
        options: ["The count was wrong", "Crows from nearby towns were visiting relatives", "The crows multiplied by magic", "The emperor misheard him"],
        correctIndex: 1,
        explanation: "Birbal explained that extra crows would be visiting from nearby towns."
      },
      {
        question: "What did Birbal say if someone counted FEWER crows?",
        options: ["The crows went to sleep", "Some city crows had flown out to visit other towns", "A giant net caught them", "They turned into sparrows"],
        correctIndex: 1,
        explanation: "Fewer crows would mean some had flown out to visit elsewhere."
      },
      {
        question: "How did the emperor react to Birbal's answer?",
        options: ["He got angry", "He laughed and clapped at Birbal's cleverness", "He ignored Birbal", "He sent Birbal away"],
        correctIndex: 1,
        explanation: "The emperor laughed and admired Birbal's quick thinking."
      }
    ]
  },
  {
    id: "clockwork-owl-library",
    title: "Ollie's Midnight Book Club",
    category: "Magical & Mystery",
    origin: "Original Story",
    readingTime: "5 min read",
    coverBg: "linear-gradient(135deg, #6366f1 0%, #312e81 100%)",
    emoji: "🦉📖",
    badge: "Book Lover",
    pages: [
      "Inside the Cozy Corner Library sat a tiny brass-and-wood owl named Archimedes on top of the tallest bookshelf. Every night when the doors locked, he turned on a warm lantern.",
      "Archimedes loved helping lost stories find their way home. Whenever a bookmark slipped out or a page got folded, the little owl hopped down to tidy up.",
      "One evening, a shy new storybook arrived on the return cart. Its pages were blank except for a single sentence: *'I want to be an adventure, but I don't know what happens next.'*",
      "Archimedes tilted his head and gathered a few nearby story characters—a brave squirrel, a curious compass, and a friendly dragon who breathed warm sparkles instead of fire.",
      "Together, they helped the blank book fill its first chapters: crossing a Singing Bridge, solving a riddle from a Wise Badger, and finding a hidden garden of glowing lanterns.",
      "By morning, the book was bursting with stories! When the library opened, a second-grade reader picked it off the shelf, smiled at the title, and carried it home to read."
    ],
    quiz: [
      {
        question: "What kind of owl was Archimedes?",
        options: ["A snow owl", "A tiny brass-and-wood owl on a bookshelf", "A giant barn owl", "A baby screech owl"],
        correctIndex: 1,
        explanation: "Archimedes was a small brass-and-wood owl perched on a bookshelf."
      },
      {
        question: "What was special about the new book on the return cart?",
        options: ["It was written in secret code", "Most of its pages were blank and waiting for a story", "It was made of metal", "It could fly by itself"],
        correctIndex: 1,
        explanation: "The book had mostly blank pages and wanted an adventure."
      },
      {
        question: "What was special about the dragon who helped?",
        options: ["He breathed warm sparkles instead of fire", "He had tiny wings", "He lived in a teacup", "He could only whisper"],
        correctIndex: 0,
        explanation: "The friendly dragon breathed warm sparkles rather than fire."
      },
      {
        question: "Which places or things appeared in the new chapters?",
        options: ["A Singing Bridge and a garden of glowing lanterns", "A spaceship and a volcano", "A pirate ship and a desert", "A roller coaster and a castle"],
        correctIndex: 0,
        explanation: "They created chapters with a Singing Bridge, a Wise Badger, and glowing lanterns."
      },
      {
        question: "What happened the next morning when the library opened?",
        options: ["The book was locked away", "A second-grade reader picked the book to take home", "Archimedes went to sleep for a month", "The pages turned blank again"],
        correctIndex: 1,
        explanation: "A young reader picked up the finished story and took it home."
      }
    ]
  },
  {
    id: "gardener-who-waited",
    title: "Taro's Patient Garden",
    category: "Animals & Nature",
    origin: "Original Nature Story",
    readingTime: "4 min read",
    coverBg: "linear-gradient(135deg, #22c55e 0%, #15803d 100%)",
    emoji: "🌱🌻",
    badge: "Patience & Growth",
    pages: [
      "In early spring, Taro planted six tiny seeds in a sunny patch of soil. He watered them gently, pulled out weeds, and checked the dirt every single morning.",
      "By day five, nothing poked through the soil. 'Maybe I planted them upside down!' Taro wondered.",
      "His grandfather smiled and knelt beside him. 'Seeds do their most important work underground first—growing strong roots to drink water and hold tight in the soil.'",
      "Taro kept caring for the patch day after day. On day nine, two tiny green sprouts popped up! Soon, tall stems grew, bright yellow sunflowers opened their faces to the sun, and crisp sugar snap peas climbed the trellis.",
      "When Taro picked a bowl of sweet peas and a big sunflower for the table, he realized something wonderful: good things take time, care, and patience."
    ],
    quiz: [
      {
        question: "How many seeds did Taro plant in early spring?",
        options: ["Two seeds", "Six tiny seeds", "Twenty seeds", "One giant seed"],
        correctIndex: 1,
        explanation: "Taro planted six tiny seeds in a sunny patch of soil."
      },
      {
        question: "What was happening underground before sprouts showed up?",
        options: ["The seeds were sleeping forever", "The seeds were growing strong roots", "Worms were eating them all", "The soil was turning into sand"],
        correctIndex: 1,
        explanation: "Taro's grandfather explained that seeds grow strong roots underground first."
      },
      {
        question: "What grew in Taro's garden once the plants matured?",
        options: ["Pineapples and coconuts", "Sunflowers and sugar snap peas", "Pumpkins and corn only", "Cactuses and roses"],
        correctIndex: 1,
        explanation: "Bright yellow sunflowers and sugar snap peas grew in the garden."
      },
      {
        question: "What lesson does Taro's garden teach?",
        options: ["Plants grow overnight if you yell at them", "Good things take time, care, and patience", "Weeds are better than flowers", "Never water seeds in spring"],
        correctIndex: 1,
        explanation: "Taro learned that patience and steady care bring great results."
      }
    ]
  }
];
