// Romantic Features - Love Cards System 💝
// ULTIMATE MESSAGE LIBRARY (500+ Unique Messages)
// Optimized for variety, encouragement, and love.

const romanticConfig = {
    // Frequency control
    cooldownMinutes: 45,
    chanceOnVisit: 0.5,

    // =========================================================================
    // MESSAGE LIBRARY
    // =========================================================================

    standardMessages: [
        // --- BATCH 1: CLASSICS (Encouragement & Pride) ---
        "Just wanted to remind you: You're doing amazing! 💕",
        "I'm so incredibly proud of you. Keep going! ✨",
        "You are smart, capable, and beautiful. Never forget that. 💖",
        "My brilliant partner, you've got this! 🧠💪",
        "Success is not final, failure is not fatal: it is the courage to continue that counts. 🦁",
        "Take a deep breath. You're doing great. 🍃",
        "You're my inspiration. Keep shining! 🌟",
        "I see your hard work, and I admire it so much. 👀❤️",
        "Every page you turn is a step closer to our dreams. 📖",
        "You are capable of doing difficult things. I believe in you. 🔥",
        "Your potential is endless. Go show them! 🚀",
        "Don't stress about the outcome. Just focus on the effort. 🏆",
        "You make studying look good! 😉",
        "I love your brain. It's sexy. 🧠💃",
        "Just a quick check-in: Drink some water! 💧",
        "Remember to stretch! Your body needs love too. 🧘‍♀️",
        "You're not just studying for an exam; you're building your future. 🏡",
        "Even if today feels slow, you're still moving forward. 🐢➡️🐇",
        "You are stronger than any syllabus. 💪",
        "Hey... I love you. That's all. ❤️",
        "If you were here, I'd give you a massive hug. 🫂",
        "Sending you positive energy and a kiss on the forehead. 😘",
        "You are my favorite person in the world. Finish this chapter for me? 🥺",
        "Focus on progress, not perfection. You're doing perfectly fine. 🌈",
        "I bet you look cute when you're concentrating. 😍",
        "Keep pushing! The view from the top is going to be amazing. 🏔️",
        "You've handled 100% of your bad days. You'll handle this exam too. 🛡️",
        "My champion! 🥇",
        "Just a reminder: exams are temporary, my love for you is permanent. 😂💕",
        "You are worth 100/100 marks to me. Always. 💯",
        "Believe in yourself as much as I believe in you. ♾️",
        "Take it one concept at a time. You eat an elephant one bite at a time. 🐘",
        "Your dedication is attractive. Very attractive. 🥵",
        "I'm planning a reward for when you finish this subject. Keep going! 🎁",
        "You are the main character. This is your training arc. ⚔️",
        "Don't let a tough topic get you down. You're tougher. 🥊",
        "I hope you know how amazing you are. Truly. ✨",
        "Sending you brain power! 🧠⚡",
        "You're doing the work today that others won't. 💼",
        "Smile! You look beautiful when you smile. 😊",

        // --- BATCH 2: AFFIRMATIONS ---
        "You are my favorite notification. 📱",
        "I'd choose you in every lifetime. ♾️",
        "You make the world better just by being in it. 🌍",
        "Your hard work inspires me to work harder. 💼",
        "I love the way you think. 💭",
        "Can't wait to celebrate your success. 🎉",
        "You deserve the world. 🌏",
        "Study hard, so we can travel harder. ✈️",
        "You are my sunshine on a cloudy day. 🌥️",
        "Your ambition is sexy. 🔥",
        "Every effort you make is planting a seed for tomorrow. 🌱",
        "Mistakes are proof that you are trying. Keep going. 📝",
        "You are stronger than you think. 💪",
        "Your mind is a beautiful place. 🧠✨",
        "I believe in your dreams. 🌠",
        "You are doing enough. You are enough. 💓",
        "Whatever happens, I'm on your team. 👫",
        "Your resilience is your superpower. 🦸‍♀️",
        "Sending you a pocketful of sunshine. ☀️",
        "Big things often have small beginnings. Keep stepping. 👣",
        "You are a masterpiece in progress. 🎨",
        "Don't forget to be kind to yourself today. 🌷",
        "Your focus is sharpening every day. 🗡️",
        "I'm cheering for you, even when it's quiet. 📣",
        "You are magic. ✨",
        "Every subject you conquer is a victory. 🚩",
        "You're not behind; you're exactly where you need to be. 🕰️",
        "Trust the process. 🔄",

        // --- BATCH 3: CUTE & FUNNY ---
        "If kisses were snowflakes, I'd send you a blizzard. ❄️",
        "Are you a magician? Because whenever I look at you, everyone else disappears. 🎩",
        "I love you more than pizza. And that's saying a lot. 🍕",
        "You're the only person I'd share my snacks with. 🍟",
        "Study check: Are you sitting up straight? 📏",
        "Don't forget to blink! 👀",
        "You are 90% water and 100% amazing. 💧",
        "I'm sending you a ghost hug. You can't feel it, but it's there. 👻",
        "You're a Limited Edition. ©",
        "I bet you're rocking that messy bun (or study hair). 💇‍♀️",
        "Is it hot in here or is it just your brain working hard? 🔥",
        "You're sodium cute. (Na). 🧪",
        "Are you made of copper and tellurium? Because you're CuTe. ⚛️",
        "I love you a latte. ☕",
        "You're one in a melon. 🍉",
        "We go together like peanut butter and jelly. 🥪",
        "You're the cheese to my macaroni. 🧀",
        "I'm soy into you. 🍣",
        "You must be a broom, because you just swept me off my feet. 🧹",
        "Are you a camera? Because every time I look at you, I smile. 📸",
        "Do you have a map? I just got lost in your eyes. 🗺️",
        "If you were a vegetable, you'd be a cute-cumber. 🥒",
        "You're the only fish in the sea for me. 🐠",
        "I'm nuts about you. 🥜",
        "You're the sprinkles on my donut. 🍩",
        "Let's taco 'bout how great you are. 🌮",
        "You're berry special. 🍓",
        "I love you from my head tomatoes. 🍅",
        "We make a nice pear. 🍐",
        "You're a peach. 🍑",
        "Olive you so much. 🫒",
        "You're egg-cellent. 🥚",
        "Have a grate day! (Like cheese). 🧀",
        "You're tea-riffic. 🍵",
        "Sending you koala-ty love. 🐨",
        "You're purr-fect. 🐱",
        "You're toad-ally awesome. 🐸",

        // --- BATCH 4: FUTURE & MOTIVATION ---
        "Imagine us in our future home. 🏡",
        "We're building a beautiful life, one exam at a time. 🧱",
        "One day, we'll look back at these late nights and smile. 🕰️",
        "You're going to be such an amazing professional. 👩‍💼",
        "I can't wait to see you succeed. 🔭",
        "Our future dogs/cats are cheering for you too. 🐾",
        "Think of the vacation we'll take after this. 🏖️",
        "You + Me + Success = The Dream. 💭",
        "Every tick of the clock brings us closer to our goals. ⏰",
        "You're investing in yourself, and that's the best investment. 📈",
        "Hard work now, relaxed life later. 🍹",
        "You are designing your own destiny. 📐",
        "The future belongs to those who prepare for it today. 🔮",
        "Your future self will thank you for this effort. 🙏",
        "We are going places. 🌍",
        "Dream big. Work hard. Stay humble. ✨",
        "Small steps every day lead to big results. 👣",
        "Everything you need is already inside you. 🧘‍♀️",
        "Don't wait for opportunity. Create it. 🔨",
        "Your only limit is your mind. (And your brain is huge!) 🧠",

        // --- BATCH 5: THE NEW 300 (Massive Expansion) ---

        // DEEP LOVE & APPRECIATION (50)
        "You are the poem I never knew how to write. 🖋️",
        "My heart recognizes you. 💓",
        "Loving you is the easiest thing I've ever done. ❤️",
        "You are my home. 🏡",
        "I find pieces of you in every song I listen to. 🎶",
        "You are the best decision I ever made. ✅",
        "My love for you grows with every passing second. 📈",
        "You are my favorite thought. 💭",
        "I am so lucky to navigate life with you. 🗺️",
        "You are the missing piece I didn't know I needed. 🧩",
        "Your happiness is my priority. 😊",
        "I love who you are, and who you are becoming. 🦋",
        "You make ordinary moments extraordinary. ✨",
        "I am hopelessly, irretrievably in love with you. 💘",
        "You are my safe harbor in every storm. ⚓",
        "I love holding your hand. (Imagine I'm holding it right now). 🤝",
        "You are beautiful, inside and out. 💎",
        "My heart smiles when I think of you. 🙂",
        "You are my greatest adventure. 🏔️",
        "I love your laugh. It's my favorite sound. 😂",
        "You are the reason I believe in soulmates. 💑",
        "I cherish every moment with you. ⏳",
        "You are my person. Forever. ♾️",
        "I love your kindness. It makes the world softer. 🌸",
        "You are my anchor. ⚓",
        "I am so proud to call you mine. 💍",
        "You make my heart skip a beat. 💓",
        "I love you more than yesterday, but less than tomorrow. 📆",
        "You are the love of my life. ❤️",
        "I can't imagine my life without you. 🚫",
        "You are my everything. 🌎",
        "I fall for you a little bit more every day. 🍂",
        "You are my dream come true. 🌠",
        "I love your strength. 💪",
        "I love your gentleness. 🕊️",
        "You are perfectly imperfect to me. 👌",
        "I accept you completely, as you are. 👐",
        "You are worthy of all the love in the world. 🌍",
        "I am here for you, always. 🛡️",
        "You are not alone. Never. 🤝",
        "I love the way you challenge me to be better. 🚀",
        "You are my best friend. 👫",
        "I trust you with my heart. 🔒",
        "You are my clarity in the confusion. 🌫️",
        "I love your passion. 🔥",
        "You inspire me every single day. 💡",
        "I am grateful for you. 🙏",
        "You are a blessing. ✨",
        "You are my heart's desire. ❤️",
        "I love you to the moon and back. 🌙",

        // STUDY HACKS & WISDOM (50)
        "Study Hack: Explain the concept to me (or a teddy bear). If you can teach it, you know it. 🧸",
        "Pomodoro Technique: 25 mins work, 5 mins break. You can do anything for 25 mins! 🍅",
        "Hydrate! Your brain is 73% water. Don't let it dry out! 🧠💧",
        "Change your scenery if you're stuck. A new view can spark new ideas. 🖼️",
        "Don't just read; recall. Close the book and test yourself. 📕",
        "Sleep consolidates memory. Naps are strategic, not lazy! 😴",
        "Use mnemonics. Make up a silly song. Whatever works! 🎵",
        "Highlighting is good, but writing notes is better. ✍️",
        "Eat brain food! Walnuts, berries, dark chocolate. (Especially the chocolate). 🍫",
        "Focus on understanding 'Why', not just 'What'. ❓",
        "Take deep breaths to oxygenate that beautiful brain. 🌬️",
        "Posture check! shoulders back, chin up. confident body, confident mind. 🧘‍♀️",
        "Visual learner? Draw a diagram! 📊",
        "Auditory learner? Read your notes out loud! 🗣️",
        "Break big tasks into tiny ones. Tick them off. Dopamine hits! ✅",
        "Keep your phone in another room. (Unless you're reading this!) 📱🚫",
        "Review your notes before bed. let your subconscious work on them. 🌙",
        "Practice past papers. They are the cheat codes to the exam. 🎮",
        "Don't compare your progress to others. You are on your own path. 🛤️",
        "Celebrate small wins. You finished a chapter? Do a little dance! 💃",
        "If you're frustrated, take a walk. Step away to step forward. 🚶‍♀️",
        "Keep your workspace clean. A cluttered desk = a cluttered mind. 🧹",
        "Use different colored pens. Make your notes pretty! 🌈",
        "Connect new concepts to things you already know. 🔗",
        "Spaced repetition is the secret weapon. Review, review, review. 📅",
        "Believe that you can improve. Growth mindset! 🌱",
        "Mistakes during practice are good. They show you what to focus on. ❌",
        "Stay curious. Ask questions. 🕵️‍♀️",
        "Reward yourself. Positive reinforcement works! 🍬",
        "Trust the compound effect. Small daily efforts add up. ➕",
        "Don't multitask. Focus on one thing. Be present. 🎯",
        "Listen to instrumental music. Lo-fi beats to study/relax to. 🎧",
        "Say positive affirmations. 'I am a capable learner.' 🗣️",
        "Visualize yourself answering questions correctly. 👁️",
        "Get some sunlight. It wakes up your brain. ☀️",
        "Laugh. It reduces stress hormones. 😂",
        "Organize your materials. Save time looking for things. 🗂️",
        "Set a specific goal for this session. 'I will master X'. 🎯",
        "Don't strive for 10 hours of studying; strive for 3 hours of DEEP studying. 🕰️",
        "Learn the vocabulary. Words are tools. 🛠️",
        "Check the syllabus. Don't study what you don't need! 📜",
        "Prioritize the high-weightage topics. Be strategic. ♟️",
        "Understand the examiner's perspective. What do they want to see? 🧐",
        "Write legibly. Neatness counts! ✍️",
        "Manage your time. Don't spend an hour on a 2-mark question. ⏳",
        "Start with the hardest task when your energy is highest. 🐸",
        "Use sticky notes for key formulas. Stick them everywhere! 🏷️",
        "Teach what you learned to me later. I want to know! 👨‍🏫",
        "Remember why you started. 🏁",
        "You are smarter than you think. 🧠",

        // STRESS RELIEF & CALM (50)
        "Inhale confidence. Exhale doubt. 🌬️",
        "This stress is temporary. The degree is forever. 🎓",
        "Unclench your jaw. Relax your shoulders. 💆‍♀️",
        "It's okay to take a break. You are human, not a robot. 🤖",
        "You are doing enough. You really are. 💗",
        "Whatever happens, I will still love you. Always. ❤️",
        "Close your eyes for 10 seconds. Reset. 🔟",
        "Be gentle with yourself. You're working hard. 🕊️",
        "One step at a time. You don't have to climb the whole mountain today. 🏔️",
        "Imagine a calm lake. That is your mind. 🌊",
        "Let go of what you can't control. Focus on what you can. 🤲",
        "You have survived 100% of your bad days. 🛡️",
        "This feeling will pass. ☁️",
        "You are safe. You are loved. You are capable. 🏠",
        "Taking care of yourself is part of the work. 🛁",
        "Listen to your body. If it needs rest, give it rest. 🛌",
        "Don't panic. You have time. ⏳",
        "Everything will work out. It always does. 🌈",
        "You are not your grades. You are so much more. 💎",
        "Just do your best. That is all anyone can ask. 🌟",
        "Breathe in peace. Breathe out anxiety. 🍃",
        "Look out the window. Look at the sky. The world is big. ☁️",
        "Have a cup of tea. Warmth is comforting. 🍵",
        "Sending you a virtual blanket burrow. ⛺",
        "It's okay to ask for help. 🙋‍♀️",
        "You are not defined by your productivity. 📉",
        "Let go of perfectionism. Done is better than perfect. ✅",
        "Your worth is intrinsic. It doesn't change based on exam results. 💖",
        "Be proud of your effort, regardless of the outcome. 👏",
        "Give yourself credit for how far you've come. 🛤️",
        "Imagine me holding your hand. Squeeze it if you're stressed. 🤝",
        "Put on your favorite song and dance for 3 minutes. 💃",
        "Watch a funny cat video. It's medicinal. 🐱",
        "Write down your worries. Get them out of your head. 📝",
        "Focus on the present moment. Just this second. ⏱️",
        "You are handling this beautifully. 🌸",
        "Peace begins with a smile. 🙂",
        "Allow yourself to be a beginner. No one knows everything. 👶",
        "Trust yourself. You know more than you think. 🧠",
        "Don't overthink it. Simplicity is key. 🗝️",
        "Visualize a shield of white light around you. Protecting your peace. 🛡️",
        "Say 'I can handle this' out loud. 🗣️",
        "Drink some water. Seriously, do it now. 💧",
        "Rub your temples. Ease the tension. 💆‍♀️",
        "Think of 3 things you are grateful for. 🙏",
        "This is just a chapter, not the whole book. 📖",
        "You are strong enough to face this. 💪",
        "I am sending you calm vibes. 〰️",
        "Relax. You got this. 👌",
        "I love you. Deep breaths. ❤️",

        // FUN FACTS & TRIVIA (Distraction/Fun) (50)
        "Did you know? Sea otters hold hands when they sleep so they don't drift apart. Like us! 🦦",
        "Did you know? Penguins propose to their life mates with a pebble. 🐧💎",
        "Did you know? Cows have best friends and get stressed when separated. 🐮",
        "Did you know? Seahorses mate for life. 🐴🌊",
        "Did you know? Butterflies taste with their feet. 🦋",
        "Did you know? The moon is moving away from Earth at a tiny rate. But I'm staying right here. 🌑",
        "Did you know? Honey never spoils. Just like my love for you. (Cheesy!) 🍯",
        "Did you know? A group of flamingos is called a 'flamboyance'. 🦩",
        "Did you know? Squirrels plant thousands of trees by accident. 🐿️",
        "Did you know? Your heart beats about 100,000 times a day. mostly for me? 😉",
        "Did you know? Octopuses have three hearts. Three times the love! 🐙",
        "Did you know? Dolphins have names for each other. 🐬",
        "Did you know? It takes 17 muscles to smile and 43 to frown. Save energy, smile! 😊",
        "Did you know? The Eiffel Tower can be 15 cm taller during the summer. 🗼",
        "Did you know? Bananas are berries, but strawberries aren't. Mind blown! 🍌",
        "Did you know? A cloud can weigh more than a million pounds. Heavy! ☁️",
        "Did you know? There are more stars in the universe than grains of sand on Earth. ✨",
        "Did you know? Wombat poop is cube-shaped. (Okay, maybe too weird? 😂)",
        "Did you know? The shortest war in history lasted 38 minutes. Shorter than your study session! ⚔️",
        "Did you know? You can't hum while holding your nose. (Bet you just tried it!) 👃",
        "Did you know? Respect is key. And I respect your hustle. 🫡",
        "Did you know? Elephants think humans are cute. 🐘",
        "Did you know? A snail can sleep for three years. Jealous? 🐌",
        "Did you know? Sloths can hold their breath longer than dolphins. 🦥",
        "Did you know? Bees communicate by dancing. 🐝💃",
        "Did you know? The unicorn is the national animal of Scotland. 🦄",
        "Did you know? Avocados are toxic to birds. 🥑",
        "Did you know? Chewing gum boosts concentration. (Maybe try it?) 🍬",
        "Did you know? Blue light from screens can keep you awake. Use a filter! 📱",
        "Did you know? Chocolate releases endorphins. Eat some! 🍫",
        "Did you know? Laughing increases blood flow. 😂",
        "Did you know? Your brain uses 20% of your body's oxygen. Breathe! 🌬️",
        "Did you know? Classical music can improve focus. Mozart effect! 🎻",
        "Did you know? Plants grow better with music. You grow better with love. 🌱",
        "Did you know? The wholesome feel of a hug releases oxytocin. 🫂",
        "Did you know? Swans form monogamous pair bonds. 🦢",
        "Did you know? Lobsters hold claws. 🦞",
        "Did you know? Puffins mate for life. 🐧",
        "Did you know? Termites eat wood twice as fast when playing heavy metal music. 🎸",
        "Did you know? A day on Venus is longer than a year on Venus. 🪐",
        "Did you know? There is a species of jellyfish that is immortal. 🪼",
        "Did you know? You are unique. There is no one else like you. 🧬",
        "Did you know? Writing things down improves memory retention. ✍️",
        "Did you know? Peppermint scent can increase alertness. 🍬",
        "Did you know? The smell of old books is called 'biblichor'. 📚",
        "Did you know? 'Tsundoku' is buying books but not reading them. (Does pdfs count?) 📚",
        "Did you know? Learning changes your brain structure physically. Plasticity! 🧠",
        "Did you know? Albert Einstein failed his entrance exam. You're doing fine. 😛",
        "Did you know? Diamond is the hardest natural substance. You are diamond tough. 💎",
        "Did you know? I love you. (That's a fact). ❤️",

        // "JUST BECAUSE" & SILLY (50)
        "Do a little shimmy. Shake it off! 💃",
        "Make a funny face. Go on, no one is looking. 🤪",
        "High five! ✋",
        "Boop! (I poked your nose). 👆",
        "You're a rockstar. Where's your guitar? 🎸",
        "Status Update: You are currently being awesome. 📶",
        "Warning: Excessive awesomeness detected. ⚠️",
        "Error 404: Laziness not found. Only productivity here. 💻",
        "Loading success... [||||||||||] 99%... ⏳",
        "You've been visited by the Motivation Cat. Mreow. 🐱",
        "Knock knock. Who's there? Olive. Olive who? Olive you! 🫒",
        "You're the bomb dot com. 💣",
        "Is your name Google? Because you have everything I've been searching for. 🔍",
        "Are you a campfire? Because you're hot and I want s'mores. 🔥",
        "If you were a fruit, you'd be a fine-apple. 🍍",
        "You're grape! 🍇",
        "I'm bananas for you. 🍌",
        "Don't go bacon my heart. 🥓",
        "You're the zest! 🍋",
        "I love you from my head to-ma-toes. 🍅",
        "We make a good pair. 🍐",
        "You're a cutie pie. 🥧",
        "You take the cake. 🍰",
        "You're sweet like candy. 🍬",
        "I'm sticking with you like glue. 🧴",
        "You rock! 🪨",
        "You rule! 📏",
        "You're sharp! ✏️",
        "You're on point! 📍",
        "You're A-maze-ing. 🌽",
        "You're fan-cactus. 🌵",
        "I'm fawning over you. 🦌",
        "You're deer to me. 🦌",
        "I love ewe. 🐑",
        "You're the G.O.A.T. (Greatest of All Time). 🐐",
        "You're dino-mite! 🦕",
        "You're pawsome! 🐾",
        "You're purr-fect. 🐈",
        "You're hiss-terical. 🐍",
        "You're turtle-y enough for the turtle club. 🐢",
        "You're koala-fied. 🐨",
        "You're irrelephant. (Wait, no, you're VERY relevant!) 🐘",
        "You're owl-some. 🦉",
        "You're hawk-ward. (Just kidding!) 🦅",
        "You're bear-y cute. 🐻",
        "I can't bear to be without you. 🧸",
        "You're un-bee-lievable. 🐝",
        "You're the bees knees. 🦵",
        "You're fly. 🪰",
        "I bug you because I love you. 🐞",

        // FUTURE DREAMS SCENARIOS (50)
        "Imagine: Sunday morning, pancakes, no exams. Bliss. 🥞",
        "Imagine: Our first apartment. Decorating it together. 🛋️",
        "Imagine: Road trip. Windows down. Music loud. 🚗",
        "Imagine: Movie night. Popcorn. Cuddles. 🍿",
        "Imagine: Cooking dinner together. (And burning it, maybe). 🍝",
        "Imagine: Graduation day. Putting on that robe. 🎓",
        "Imagine: Getting that job offer letter. ✉️",
        "Imagine: Traveling to that place we talked about. ✈️",
        "Imagine: Adopting a pet. Naming it something silly. 🐕",
        "Imagine: Walking in the rain, no umbrella. 🌧️",
        "Imagine: A picnic in the park. Sunshine. 🧺",
        "Imagine: Building a blanket fort. ⛺",
        "Imagine: Stargazing on a clear night. ✨",
        "Imagine: Dancing in the kitchen at 2 AM. 💃",
        "Imagine: Laughing until our stomachs hurt. 😂",
        "Imagine: Growing old together. Gray hair, same love. 👵👴",
        "Imagine: Coffee on the balcony. ☕",
        "Imagine: Buying plants. Lots of plants. 🌿",
        "Imagine: A bookshelf full of books we've read. 📚",
        "Imagine: Sleeping in on a Monday. 😴",
        "Imagine: The feeling of relief after the last exam. Freedom. 🕊️",
        "Imagine: Celebrating your success with a fancy dinner. 🥂",
        "Imagine: Holding hands, walking down the street. Simple. 🤝",
        "Imagine: Being incredibly successful and happy. 🌟",
        "Imagine: Supporting each other through everything. 🤝",
        "Imagine: Knowing you gave it your all. No regrets. ✅",
        "Imagine: The pride in your parents' eyes. 👀",
        "Imagine: The pride in my eyes. (You don't have to imagine, it's there). 😍",
        "Imagine: Waking up next to me. (One day!) 🛌",
        "Imagine: Our inside jokes 50 years from now. 🤣",
        "Imagine: A long, warm bath after a hard week. 🛁",
        "Imagine: Fresh sheets. Clean room. Clear mind. 🛏️",
        "Imagine: The smell of rain on dry earth (Petrichor). 🌧️",
        "Imagine: A double rainbow. 🌈",
        "Imagine: winning the lottery. (But I already won with you). 🎫",
        "Imagine: A world where you aced every test. (It's this world). 🌏",
        "Imagine: Being an expert in your field. 👩‍🔬",
        "Imagine: Teaching others what you know. 👨‍🏫",
        "Imagine: Making a difference in the world. 🌍",
        "Imagine: Being happy. Truly, deeply happy. 😊",
        "Imagine: Looking back at this time and realized how strong you were. 💪",
        "Imagine: Us. Just Us. Against the world. 🤜🤛",
        "Imagine: A surprise gift waiting for you. 🎁",
        "Imagine: The perfect cup of tea/coffee. ☕",
        "Imagine: A warm breeze on a summer evening. 🍃",
        "Imagine: Snow falling softly outside. Cozy inside. ❄️",
        "Imagine: Hearing your favorite song live. 🎤",
        "Imagine: Achieving all your goals. 🎯",
        "Imagine: Me telling you 'I told you so' when you succeed. 😉",
        "Imagine: Forever. ❤️"
    ],

    lateNightMessages: [
        "It's late, my love. Getting tired? Maybe time for a break? 🌙",
        "Studying late? I admire your dedication, but don't forget to sleep! 😴",
        "The stars are watching you study. You're glowing! ✨",
        "Don't burn out, okay? I need you healthy. 💕",
        "Midnight warrior! I'm proud of you, but sleep is important for memory too! 🧠💤",
        "You're working while the world sleeps. That's why you'll succeed. 🌎🤫",
        "Sending you moonbeams and motivation. 🌕",
        "Ey!! Sleep is also part of studying. Go to bed soon! 🛌",
        "Just wanted to say goodnight... or good morning? You're working hard! ❤️",
        "The silence of the night is your canvas. Paint your success. 🎨",
        "Don't let the dark circle monsters get you! (Just kidding, you look great). 🐼",
        "I'm whispering 'I love you' to the moon, hoping it reflects to you. 🌑❤️",
        "Late night revisions hit different. You're locking it in! 🔒",
        "Go to sleep, my love. The books will be there tomorrow. 📚💤",
        "You're incredible. Now go dream. 💭",
        "The moon is jealous of your brightness. 🌝",
        "Rest your eyes, my love. 😌",
        "Sleep is the best study hack. 🛌",
        "I'm dreaming of you. Are you dreaming of formulas? 😂",
        "Goodnight, my hardworking angel. 👼",
        "The night is dark, but your future is bright. 🌃",
        "Hush now. Time to recharge. 🔋",
        "Let the stars guide you to dreamland. ✨",
        "You've done enough for today. Be proud. 💤",
        "Tomorrow is a fresh start. Sleep well. 🌅"
    ],

    earlyMorningMessages: [
        "Good morning, sunshine! Ready to conquer the day? ☀️",
        "New day, new goals! I believe in you! 🚀",
        "Rise and shine, my brilliant partner! ☕",
        "Early bird gets the grades! (And the worm, but ew). 🐦",
        "The world is waking up, but you're already one step ahead. 🏃‍♀️",
        "Morning brain is the best brain. Feed it knowledge! 🍳",
        "Sending you morning kisses and energy! 😘⚡",
        "Let's make today productive! You got this! 📅",
        "Fresh start. Forget yesterday's struggles. Today is yours. 🌅",
        "Coffee? Check. Confidence? Check. Let's go! ☕✅",
        "Sun's up, you're up. That's power. 💪",
        "I hope your day is as beautiful as you are. 🌸",
        "Start strong, finish stronger. Have a great study session! 🏁",
        "Morning motivation: You are capable of amazing things. ✨",
        "Wake up and smell the success! (And coffee). ☕",
        "Every morning is a blank page. Write a great story today. 📖",
        "You woke up! That's the first victory. 🏆",
        "Let's crush this day together! 👊",
        "Sending you a virtual sunrise. 🌄",
        "Good morning beautiful! 😘",
        "Seize the day! Carpe Diem! 🐟",
        "Your potential is waking up with you. 🌱",
        "Make today so awesome that yesterday gets jealous. 😎",
        "Don't look back. You're not going that way. Forward! ➡️",
        "Today is a gift. That's why it's called the present. 🎁"
    ],

    examModeMessages: [
        "Exam is close! Trust your preparation. You know this! 📚",
        "Stay calm, stay focused. You're going to crush it! 🎯",
        "I believe in you more than you believe in yourself. go get 'em! 💪",
        "Read the questions twice. Trust your gut. You got this. 📝",
        "It's just an exam. It doesn't define you, but you're gonna ace it anyway. 😎",
        "Visualize the success. Visualize the A+. 🧘‍♀️",
        "Panic is not invited. Only confidence and logic here. 🚪🚫",
        "You've prepared for this. Now go show off what you know! 💃",
        "One question at a time. Breathe. You're in control. 🕹️",
        "I'm sending you all my luck (not that you need it, you have talent). 🍀",
        "Remember: You are prepared. You are ready. You are winning. 🏆",
        "Just imagine me cheering for you in the exam hall (silently). 🤫🎉",
        "You've got the knowledge. Now just apply it. 🧠",
        "Take a deep breath. You know more than you think. 🌬️",
        "Go in there and show them who's boss. (Spoiler: It's you). 👩‍⚖️",
        "Eyes on the paper. Mind on the goal. Heart with me. ❤️",
        "You are ready. Do not doubt yourself. 🛑",
        "This is the moment you practiced for. Shine! ✨",
        "You are going to make that exam paper cry. 😭",
        "Victory is yours. Go claim it. 🚩"
    ]
};

// =========================================================================
// LOGIC
// =========================================================================

function initRomanticFeatures() {
    const now = new Date();
    const hour = now.getHours();
    const lastShown = localStorage.getItem('lastLoveCardShown');
    const timeSince = lastShown ? (now.getTime() - parseInt(lastShown)) / (1000 * 60) : 999;

    console.log(`Checking Love Card Logic: TimeSince=${Math.floor(timeSince)}m`);

    // 1. Time-based Logic (High Priority)

    // Late Night (11 PM - 4 AM)
    if (hour >= 23 || hour < 4) {
        if (timeSince > 60) {
            showUniqueLoveCard(romanticConfig.lateNightMessages, '🌙');
            return;
        }
    }

    // Early Morning (5 AM - 8 AM)
    if (hour >= 5 && hour < 9) {
        if (timeSince > 120) {
            showUniqueLoveCard(romanticConfig.earlyMorningMessages, '☀️');
            return;
        }
    }

    // 2. Exam Mode Logic (Check if exam is within 24 hours of specific dates)
    const today = now.getDate();
    const month = now.getMonth();
    const examDates = [24, 27, 30, 1, 3];
    const isExamClose = (month === 11 && examDates.includes(today + 1)) ||
        (month === 11 && examDates.includes(today)) ||
        (month === 0 && examDates.includes(today));

    if (isExamClose) {
        if (Math.random() > 0.6 && timeSince > 30) {
            showUniqueLoveCard(romanticConfig.examModeMessages, '📚');
            return;
        }
    }

    // 3. Standard Random Visit
    if (timeSince > romanticConfig.cooldownMinutes) {
        if (Math.random() < romanticConfig.chanceOnVisit) {
            showUniqueLoveCard(romanticConfig.standardMessages, '💝');
        }
    }
}

// Get unique message that hasn't been shown recently
function showUniqueLoveCard(array, icon) {
    let seenKey = 'seenLoveMessages';
    let seen = JSON.parse(localStorage.getItem(seenKey) || '[]');

    // Filter out seen messages
    let available = array.filter(msg => !seen.includes(msg));

    // If we've seen all, reset the seen list for this category
    if (available.length === 0) {
        console.log('Resetting seen messages for category');
        available = array;
        seen = seen.filter(msg => !array.includes(msg));
    }

    const text = available[Math.floor(Math.random() * available.length)];

    // Add to seen
    if (!seen.includes(text)) {
        seen.push(text);
        localStorage.setItem(seenKey, JSON.stringify(seen));
    }

    showLoveCardUI(text, icon);
}

// Display the Card UI
function showLoveCardUI(text, icon) {
    localStorage.setItem('lastLoveCardShown', new Date().getTime().toString());

    const overlay = document.createElement('div');
    overlay.className = 'love-card-overlay';
    overlay.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(15, 23, 42, 0.4);
        backdrop-filter: blur(8px);
        -webkit-backdrop-filter: blur(8px);
        z-index: 20000;
        display: flex;
        justify-content: center;
        align-items: center;
        opacity: 0;
        transition: opacity 0.5s ease;
    `;

    const card = document.createElement('div');
    card.className = 'love-card glass-card';
    card.style.cssText = `
        background: rgba(255, 255, 255, 0.85); /* Slightly more opaque for readability */
        backdrop-filter: blur(12px);
        -webkit-backdrop-filter: blur(12px);
        padding: 3rem;
        border-radius: 24px;
        max-width: 450px;
        width: 90%;
        text-align: center;
        transform: scale(0.9);
        transition: all 0.6s cubic-bezier(0.34, 1.56, 0.64, 1);
        border: 1px solid rgba(255, 255, 255, 0.6);
        box-shadow: 
            0 20px 50px -12px rgba(0, 0, 0, 0.25),
            0 0 0 1px rgba(255, 255, 255, 0.3) inset;
        position: relative;
        overflow: hidden;
    `;

    card.innerHTML = `
        <div style="
            font-size: 3.5rem; 
            margin-bottom: 1.5rem; 
            filter: drop-shadow(0 4px 6px rgba(0,0,0,0.1));
            animation: float 3s ease-in-out infinite;
        ">${icon}</div>
        <p style="
            font-size: 1.25rem; 
            line-height: 1.6; 
            color: #831843; 
            font-family: 'Outfit', sans-serif;
            font-weight: 600;
            margin-bottom: 2.5rem;
            letter-spacing: -0.01em;
        ">${text}</p>
        <button id="closeLoveCard" style="
            background: linear-gradient(135deg, #ec4899, #f43f5e);
            color: white;
            border: none;
            padding: 1rem 2.5rem;
            border-radius: 50px;
            font-size: 1rem;
            cursor: pointer;
            transition: all 0.3s ease;
            font-weight: 600;
            box-shadow: 0 4px 15px rgba(236, 72, 153, 0.4);
            letter-spacing: 0.5px;
        ">Received with Love 💕</button>
        <style>
            @keyframes float {
                0%, 100% { transform: translateY(0); }
                50% { transform: translateY(-10px); }
            }
        </style>
    `;

    overlay.appendChild(card);
    document.body.appendChild(overlay);

    requestAnimationFrame(() => {
        overlay.style.opacity = '1';
        card.style.transform = 'scale(1)';
    });

    const closeBtn = card.querySelector('#closeLoveCard');
    const closeFn = () => {
        overlay.style.opacity = '0';
        card.style.transform = 'scale(0.9)';
        setTimeout(() => overlay.remove(), 500);
    };

    closeBtn.addEventListener('click', closeFn);
    // Add hover effect via JS since inline styles hard to do :hover
    closeBtn.addEventListener('mouseenter', () => {
        closeBtn.style.transform = 'translateY(-2px)';
        closeBtn.style.boxShadow = '0 6px 20px rgba(236, 72, 153, 0.6)';
    });
    closeBtn.addEventListener('mouseleave', () => {
        closeBtn.style.transform = 'translateY(0)';
        closeBtn.style.boxShadow = '0 4px 15px rgba(236, 72, 153, 0.4)';
    });

    overlay.addEventListener('click', (e) => {
        if (e.target === overlay) closeFn();
    });
}

document.addEventListener('DOMContentLoaded', () => {
    setTimeout(initRomanticFeatures, 2000);
});
