const INITIAL_SKILLS = [
  // DEXTERITY (20)
  { id: "rubik", title: "Solve a 3x3 Rubik's Cube", category: "Dexterity", difficulty: 4, avgTime: "3–7 days", useful: 3.9, cool: 4.9, votes: 14, desc: "Learn the classic layer-by-layer method and solve it without looking up formulas.", steps: ["Build the white cross", "Finish the first two layers (F2L)", "Memorize the last 3 yellow-layer algorithms"] },
  { id: "juggle", title: "Juggle 3 balls", category: "Dexterity", difficulty: 3, avgTime: "1–3 days", useful: 3.4, cool: 4.8, votes: 19, desc: "Build hand-eye coordination and take screen-free breaks.", steps: ["Practice consistent single-ball throws", "Throw 2 balls in an X pattern", "Add the 3rd ball and keep a steady rhythm"] },
  { id: "pen-spin", title: "ThumbAround pen spin", category: "Dexterity", difficulty: 2, avgTime: "1–2 days", useful: 2.5, cool: 4.6, votes: 11, desc: "The most iconic desk trick—spin a pen around your thumb in one fluid motion.", steps: ["Hold the pen near the center", "Push with your middle finger", "Catch smoothly between thumb and index"] },
  { id: "coin-roll", title: "Knuckle coin roll", category: "Dexterity", difficulty: 3, avgTime: "3–5 days", useful: 2.4, cool: 4.7, votes: 9, desc: "Roll a heavy coin effortlessly across the back of your fingers.", steps: ["Start with a large, heavy coin", "Balance it between thumb and index", "Use pinky and ring fingers to return it"] },
  { id: "card-shuffle", title: "Riffle shuffle with bridge", category: "Dexterity", difficulty: 2, avgTime: "1 hour", useful: 3.5, cool: 4.6, votes: 16, desc: "Shuffle a deck of cards like a dealer in under a minute.", steps: ["Split the deck in two halves", "Riffle the corners evenly", "Arch the deck and let cards waterfall together"] },
  { id: "one-hand-cut", title: "Charlier one-handed card cut", category: "Dexterity", difficulty: 3, avgTime: "1–2 days", useful: 2.6, cool: 4.7, votes: 8, desc: "Cut a full deck of cards cleanly using only one hand.", steps: ["Hold the deck in a high mechanics grip", "Let the bottom packet drop into your palm", "Push it up past the top packet with your index"] },
  { id: "whistle", title: "Loud two-finger whistle", category: "Dexterity", difficulty: 3, avgTime: "1–3 days", useful: 4.1, cool: 4.5, votes: 21, desc: "Produce a sharp, loud whistle without needing a whistle.", steps: ["Form an OK or peace sign with fingers", "Fold your tongue tip back over itself", "Blow steady air across the gap until tone appears"] },
  { id: "chopsticks", title: "Eat rice smoothly with chopsticks", category: "Dexterity", difficulty: 2, avgTime: "2–4 days", useful: 4.4, cool: 3.9, votes: 13, desc: "Master proper leverage so picking up small food feels effortless.", steps: ["Anchor the bottom stick completely still", "Hold the top stick like a pencil", "Move only the top stick to pinch"] },
  { id: "moonwalk", title: "Learn the moonwalk", category: "Dexterity", difficulty: 3, avgTime: "2–4 days", useful: 2.3, cool: 5.0, votes: 27, desc: "Create the classic optical illusion of gliding backward.", steps: ["Wear smooth socks on a flat floor", "Keep weight on the raised ball of one foot", "Slide the flat foot back and switch smoothly"] },
  { id: "finger-snap", title: "Consistent loud finger snap", category: "Dexterity", difficulty: 1, avgTime: "15 min", useful: 3.2, cool: 3.8, votes: 7, desc: "Get a crisp snap every time by focusing on the palm impact.", steps: ["Press middle finger firmly against thumb", "Build downward tension", "Let middle finger slap the base of your thumb"] },
  { id: "tie-fast", title: "Ian Knot (1-second shoelace tie)", category: "Dexterity", difficulty: 1, avgTime: "15 min", useful: 4.7, cool: 4.2, votes: 15, desc: "The world's fastest shoelace knot—never lose time tying shoes again.", steps: ["Make two opposite loops", "Pass both loops through simultaneously", "Pull tight evenly"] },
  { id: "lockpick-basic", title: "Understand pin-tumbler locks", category: "Dexterity", difficulty: 3, avgTime: "1–2 hours", useful: 3.8, cool: 4.5, votes: 10, desc: "Learn how mechanical locks work using a legal clear practice lock.", steps: ["Study pins, springs, and the shear line", "Apply light tension to the wrench", "Feel for the binding pin and lift gently"] },
  { id: "touch-type", title: "Touch typing (60+ WPM)", category: "Dexterity", difficulty: 3, avgTime: "2–4 weeks", useful: 5.0, cool: 4.1, votes: 34, desc: "Stop looking at the keyboard and double your writing speed.", steps: ["Anchor fingers on home row (ASDF / JKL;)", "Practice 10 minutes daily without looking down", "Focus on accuracy before pushing speed"] },
  { id: "ambidex-write", title: "Write legibly with non-dominant hand", category: "Dexterity", difficulty: 3, avgTime: "1–2 weeks", useful: 3.1, cool: 4.2, votes: 6, desc: "Train your brain and fine motor control by writing your name and notes.", steps: ["Start with simple circles and straight lines", "Trace large printed letters slowly", "Write one journal sentence daily"] },
  { id: "yoyo-sleeper", title: "Yo-yo sleeper & Walk the Dog", category: "Dexterity", difficulty: 2, avgTime: "1–2 hours", useful: 2.2, cool: 4.4, votes: 8, desc: "Throw a clean sleeper so the yo-yo spins steadily at the bottom.", steps: ["Keep palm facing up", "Throw straight down with a firm wrist flick", "Tug gently to return it to your hand"] },
  { id: "knife-cuts", title: "Safe chef's claw grip & dicing", category: "Dexterity", difficulty: 2, avgTime: "1 hour", useful: 4.9, cool: 4.3, votes: 18, desc: "Chop onions and veggies faster and safer than ever.", steps: ["Curl fingertips inward into a claw", "Guide the blade against your knuckles", "Use a smooth rocking motion"] },
  { id: "dribble-weak", title: "Basketball crossover with weak hand", category: "Dexterity", difficulty: 2, avgTime: "3–5 days", useful: 3.5, cool: 4.3, votes: 10, desc: "Build balanced ball control so defenders can't trap you.", steps: ["Do 50 stationary dribbles with weak hand", "Practice low crossovers below knee height", "Keep your eyes up, not on the ball"] },
  { id: "balisong-trainer", title: "Basic open/close (blunt trainer)", category: "Dexterity", difficulty: 3, avgTime: "2–4 days", useful: 2.0, cool: 4.5, votes: 7, desc: "Learn smooth flipping rhythm safely using a blunt practice trainer.", steps: ["Identify the safe handle", "Swing open with controlled wrist momentum", "Practice closing without looking down"] },
  { id: "magic-vanish", title: "French Drop coin vanish", category: "Dexterity", difficulty: 2, avgTime: "1 hour", useful: 2.8, cool: 4.7, votes: 12, desc: "A classic sleight-of-hand illusion that fools almost everyone.", steps: ["Hold coin between thumb and fingertips", "Pretend to take it with the other hand", "Let it fall secretly into your palm"] },
  { id: "dice-stack", title: "Dice stacking in a cup", category: "Dexterity", difficulty: 4, avgTime: "3–6 days", useful: 2.1, cool: 4.8, votes: 9, desc: "Scoop loose dice off a table and stack them in a vertical tower.", steps: ["Use flat-edged casino dice and a straight cup", "Sweep in a tight back-and-forth motion", "Slow down smoothly and lift vertically"] },

  // CODING (20)
  { id: "bash-backup", title: "Write a Bash backup script", category: "Coding", difficulty: 3, avgTime: "45 min", useful: 4.9, cool: 4.3, votes: 11, desc: "Automate backing up an important folder with a timestamped archive.", steps: ["Create backup.sh with #!/bin/bash", "Use tar -czf with $(date +%F)", "Run chmod +x backup.sh and test it"] },
  { id: "git-basics", title: "Master Git: commit, branch & push", category: "Coding", difficulty: 2, avgTime: "30 min", useful: 5.0, cool: 4.0, votes: 17, desc: "Understand version control fundamentals for any real project.", steps: ["Initialize a repo and make a commit", "Create a new branch for a feature", "Merge back into main cleanly"] },
  { id: "regex-basics", title: "Learn Regex fundamentals", category: "Coding", difficulty: 3, avgTime: "1 hour", useful: 4.8, cool: 3.9, votes: 14, desc: "Extract emails, dates, and patterns from messy text effortlessly.", steps: ["Learn anchors (^, $), \\d, \\w, and quantifiers", "Practice matching emails on regex101", "Use grep -E in your terminal"] },
  { id: "ssh-keys", title: "Set up passwordless SSH keys", category: "Coding", difficulty: 2, avgTime: "20 min", useful: 4.9, cool: 4.1, votes: 12, desc: "Log in securely to GitHub or remote servers without typing passwords.", steps: ["Run ssh-keygen -t ed25519", "Copy public key to GitHub/server", "Verify with ssh -T"] },
  { id: "html-card", title: "Build a responsive profile card", category: "Coding", difficulty: 1, avgTime: "30 min", useful: 4.5, cool: 4.0, votes: 9, desc: "Use Flexbox and CSS variables to build a clean UI component.", steps: ["Write semantic HTML structure", "Center with Flexbox", "Add subtle hover and mobile styles"] },
  { id: "js-fetch", title: "Fetch data from a public API", category: "Coding", difficulty: 2, avgTime: "45 min", useful: 4.9, cool: 4.4, votes: 16, desc: "Pull real JSON data into a webpage using async/await.", steps: ["Pick a free API (e.g. Open-Meteo)", "Call fetch() inside an async function", "Render the response into the DOM"] },
  { id: "cli-alias", title: "Create useful terminal aliases", category: "Coding", difficulty: 1, avgTime: "15 min", useful: 4.8, cool: 3.9, votes: 11, desc: "Save hundreds of keystrokes every week with custom shell shortcuts.", steps: ["Open ~/.bashrc or ~/.zshrc", "Add alias lines like ll='ls -la'", "Run source ~/.bashrc to apply"] },
  { id: "docker-hello", title: "Run your first Docker container", category: "Coding", difficulty: 3, avgTime: "1 hour", useful: 4.9, cool: 4.2, votes: 13, desc: "Package an app so it runs the exact same way on any machine.", steps: ["Install Docker and run hello-world", "Write a minimal Dockerfile", "Build and run your custom image"] },
  { id: "sql-queries", title: "Write SQL JOIN & GROUP BY queries", category: "Coding", difficulty: 3, avgTime: "1 hour", useful: 5.0, cool: 3.8, votes: 19, desc: "Combine tables and summarize data like a backend engineer.", steps: ["Create 2 related tables in SQLite", "Practice INNER JOIN and LEFT JOIN", "Aggregate totals using GROUP BY"] },
  { id: "python-scraper", title: "Build a simple web scraper", category: "Coding", difficulty: 3, avgTime: "1–2 hours", useful: 4.7, cool: 4.5, votes: 15, desc: "Extract headlines or prices automatically using Python.", steps: ["Install requests and beautifulsoup4", "Fetch a static webpage HTML", "Select tags and print clean text"] },
  { id: "markdown-readme", title: "Write a killer GitHub README.md", category: "Coding", difficulty: 1, avgTime: "20 min", useful: 4.8, cool: 4.0, votes: 10, desc: "Turn any repository into a polished portfolio piece.", steps: ["Add project summary and live demo link", "List features and tech stack", "Include a clear screenshot"] },
  { id: "cron-job", title: "Schedule a task with Cron", category: "Coding", difficulty: 2, avgTime: "20 min", useful: 4.7, cool: 3.8, votes: 8, desc: "Make your computer run scripts automatically every day or hour.", steps: ["Run crontab -e", "Understand the 5 time fields", "Add a simple log command and verify"] },
  { id: "json-jq", title: "Parse JSON in terminal with jq", category: "Coding", difficulty: 2, avgTime: "25 min", useful: 4.6, cool: 4.2, votes: 7, desc: "Pretty-print and filter API responses straight from the command line.", steps: ["Pipe curl output into jq '.'", "Extract a single field with jq '.name'", "Filter arrays using jq 'map(...)'"] },
  { id: "vim-basics", title: "Learn Vim survival commands", category: "Coding", difficulty: 2, avgTime: "30 min", useful: 4.5, cool: 4.3, votes: 22, desc: "Navigate, edit, and exit Vim confidently on any Linux server.", steps: ["Switch between Normal and Insert mode", "Use hjkl, dd, yy, p, and /search", "Exit cleanly with :wq or :q!"] },
  { id: "gh-pages", title: "Deploy a website on GitHub Pages", category: "Coding", difficulty: 1, avgTime: "10 min", useful: 4.9, cool: 4.3, votes: 20, desc: "Host any HTML/CSS/JS project online for free in 60 seconds.", steps: ["Push index.html to main branch", "Open Settings → Pages", "Select main branch and save"] },
  { id: "debugger-use", title: "Use browser DevTools Debugger", category: "Coding", difficulty: 2, avgTime: "30 min", useful: 5.0, cool: 3.9, votes: 14, desc: "Stop guessing with console.log—step through code line by line.", steps: ["Open DevTools Sources tab", "Set a breakpoint inside a function", "Inspect live variables as you step"] },
  { id: "c-pointers", title: "Visualize pointers & malloc in C", category: "Coding", difficulty: 4, avgTime: "2 hours", useful: 4.8, cool: 4.1, votes: 18, desc: "Build a rock-solid mental model of stack vs. heap memory.", steps: ["Draw boxes for addresses and values", "Allocate an array with malloc", "Always pair with free() and check Valgrind"] },
  { id: "csv-python", title: "Automate CSV reports in Python", category: "Coding", difficulty: 2, avgTime: "45 min", useful: 4.8, cool: 3.9, votes: 12, desc: "Clean messy spreadsheets and compute totals in seconds.", steps: ["Use the built-in csv module", "Loop through rows and calculate stats", "Write the summary to a new CSV"] },
  { id: "dark-mode", title: "Build a Dark/Light theme toggle", category: "Coding", difficulty: 2, avgTime: "30 min", useful: 4.6, cool: 4.3, votes: 10, desc: "Switch site themes instantly using CSS variables and localStorage.", steps: ["Define colors in :root variables", "Add a [data-theme='dark'] override", "Save user preference in localStorage"] },
  { id: "http-codes", title: "Memorize key HTTP status codes", category: "Coding", difficulty: 1, avgTime: "15 min", useful: 4.7, cool: 3.6, votes: 9, desc: "Immediately understand 200, 201, 301, 400, 401, 403, 404, 500.", steps: ["Group by 2xx (OK), 3xx (Redirect)", "Memorize 4xx (Client errors)", "Know 5xx (Server errors)"] },

  // SPORTS (20)
  { id: "pushups-10", title: "10 strict-form push-ups", category: "Sports", difficulty: 2, avgTime: "1–2 weeks", useful: 4.9, cool: 4.2, votes: 22, desc: "Build real upper-body strength with zero momentum and clean form.", steps: ["Keep core braced and body straight", "Lower chest close to the floor", "Repeat 3 controlled sets daily"] },
  { id: "plank-2min", title: "Hold a 2-minute plank", category: "Sports", difficulty: 3, avgTime: "2–3 weeks", useful: 4.8, cool: 4.0, votes: 18, desc: "Strengthen your core and protect your lower back.", steps: ["Keep elbows under shoulders", "Squeeze glutes and brace abs", "Add 10 seconds every other day"] },
  { id: "pullup-1", title: "Get your first strict pull-up", category: "Sports", difficulty: 4, avgTime: "3–6 weeks", useful: 4.9, cool: 4.8, votes: 29, desc: "One of the best relative-strength milestones you can hit.", steps: ["Practice dead hangs for grip", "Do slow negative pull-ups", "Use band-assisted reps"] },
  { id: "jump-rope", title: "Jump rope 100 skips nonstop", category: "Sports", difficulty: 2, avgTime: "3–5 days", useful: 4.7, cool: 4.3, votes: 15, desc: "High-efficiency cardio that also improves footwork and timing.", steps: ["Size the rope to your armpits", "Rotate from wrists, not shoulders", "Keep jumps low on balls of feet"] },
  { id: "wall-handstand", title: "Hold a 30s wall handstand", category: "Sports", difficulty: 4, avgTime: "2–4 weeks", useful: 3.9, cool: 4.9, votes: 16, desc: "Build shoulder strength, balance, and body awareness.", steps: ["Start with chest-to-wall walk-ups", "Lock elbows and push through shoulders", "Keep core tight and ribs tucked"] },
  { id: "squat-deep", title: "Hold a flat-heel deep squat (2 min)", category: "Sports", difficulty: 2, avgTime: "1–2 weeks", useful: 4.8, cool: 3.8, votes: 13, desc: "Unlock hip and ankle mobility for healthier joints.", steps: ["Keep feet shoulder-width apart", "Hold onto a doorframe if heels lift", "Spend 2 minutes daily in the bottom"] },
  { id: "l-sit", title: "10-second tucked L-sit hold", category: "Sports", difficulty: 4, avgTime: "2–4 weeks", useful: 4.1, cool: 4.7, votes: 11, desc: "A brutal core and shoulder stability move on floor or parallettes.", steps: ["Press hands hard into the floor", "Lift hips and tuck knees to chest", "Keep shoulders depressed down"] },
  { id: "5k-run", title: "Run 5 km without stopping", category: "Sports", difficulty: 3, avgTime: "3–6 weeks", useful: 5.0, cool: 4.4, votes: 31, desc: "A foundational endurance goal for energy and mental clarity.", steps: ["Follow a run/walk progression", "Keep a conversational pace", "Run 3 times per week consistently"] },
  { id: "dead-hang", title: "60-second dead hang", category: "Sports", difficulty: 2, avgTime: "1–2 weeks", useful: 4.8, cool: 3.9, votes: 14, desc: "Decompress your spine and build serious grip strength.", steps: ["Grip bar firmly with thumbs wrapped", "Relax shoulders and breathe deeply", "Track your max time twice a week"] },
  { id: "pistol-prog", title: "Assisted single-leg pistol squat", category: "Sports", difficulty: 3, avgTime: "2–3 weeks", useful: 4.5, cool: 4.6, votes: 10, desc: "Build single-leg strength, balance, and knee control.", steps: ["Hold a pole or ring for balance", "Lower slowly with heel flat", "Drive up through the full foot"] },
  { id: "crow-pose", title: "Hold a 15s crow pose", category: "Sports", difficulty: 3, avgTime: "1–2 weeks", useful: 3.7, cool: 4.6, votes: 9, desc: "Your gateway arm-balance skill—surprisingly fun to learn.", steps: ["Place knees high on triceps", "Lean forward gradually shifting weight", "Lift one foot, then both"] },
  { id: "foam-roll", title: "10-min daily mobility routine", category: "Sports", difficulty: 1, avgTime: "15 min", useful: 4.9, cool: 3.7, votes: 17, desc: "Fix stiff neck, hips, and shoulders from long laptop sessions.", steps: ["Open thoracic spine over a roller", "Stretch hip flexors for 60s each", "Do gentle shoulder dislocates"] },
  { id: "swim-breath", title: "Breathe smoothly while swimming freestyle", category: "Sports", difficulty: 3, avgTime: "1–2 weeks", useful: 4.8, cool: 4.1, votes: 11, desc: "Stop gasping for air and glide calmly across the pool.", steps: ["Exhale continuously underwater", "Rotate head slightly instead of lifting", "Practice breathing every 3 strokes"] },
  { id: "box-jump", title: "Clean knee-height box jump", category: "Sports", difficulty: 2, avgTime: "1–2 days", useful: 4.3, cool: 4.3, votes: 8, desc: "Train explosive lower-body power safely.", steps: ["Start on a low sturdy box", "Swing arms and land softly", "Step down instead of jumping down"] },
  { id: "split-stretch", title: "Side-split mobility progression", category: "Sports", difficulty: 4, avgTime: "2–3 months", useful: 3.9, cool: 4.7, votes: 13, desc: "Gradually improve adductor flexibility with consistent holds.", steps: ["Warm up hips thoroughly first", "Hold frog stretch 60 seconds", "Practice isometric squeezes safely"] },
  { id: "free-throw", title: "Make 5 basketball free throws in a row", category: "Sports", difficulty: 2, avgTime: "1–3 days", useful: 3.3, cool: 4.4, votes: 10, desc: "Build a repeatable shooting routine under pressure.", steps: ["Use the same pre-shot breath", "Keep elbow tucked under the ball", "Follow through with flicked wrist"] },
  { id: "juggle-ball", title: "Keepy-uppies: 10 soccer juggles", category: "Sports", difficulty: 3, avgTime: "3–7 days", useful: 3.2, cool: 4.6, votes: 14, desc: "Develop light foot touch and rhythm with a football.", steps: ["Start with one bounce between kicks", "Strike gently with your laces", "Alternate both feet evenly"] },
  { id: "hollow-body", title: "30-second hollow body hold", category: "Sports", difficulty: 2, avgTime: "1 week", useful: 4.7, cool: 3.9, votes: 9, desc: "The gymnastics foundation behind every strong calisthenics move.", steps: ["Press lower back flat into the floor", "Lift shoulders slightly off ground", "Extend legs while keeping zero arch"] },
  { id: "wall-sit", title: "2-minute wall sit", category: "Sports", difficulty: 2, avgTime: "1–2 weeks", useful: 4.4, cool: 3.8, votes: 11, desc: "Test mental grit and build quad endurance.", steps: ["Slide down until knees are at 90°", "Keep hands off your thighs", "Focus on slow steady breathing"] },
  { id: "cold-plunge", title: "2-minute cold shower finish", category: "Sports", difficulty: 2, avgTime: "3–5 days", useful: 4.3, cool: 4.1, votes: 16, desc: "Build morning alertness and calm breathing under stress.", steps: ["Finish your normal shower with cold", "Exhale longer than you inhale", "Work up from 30s to 2 minutes"] },

  // CREATIVITY (20)
  { id: "origami-crane", title: "Fold an origami crane", category: "Creativity", difficulty: 1, avgTime: "20 min", useful: 2.7, cool: 4.4, votes: 8, desc: "A calm, classic paper-folding project needing just a square sheet.", steps: ["Fold diagonals into a square base", "Lift petals to make the bird base", "Fold wings, neck, and head"] },
  { id: "sketch-eye", title: "Sketch a realistic human eye", category: "Creativity", difficulty: 3, avgTime: "1 hour", useful: 3.3, cool: 4.8, votes: 15, desc: "Learn shading, highlights, and contrast in one satisfying drawing.", steps: ["Lightly outline almond shape and iris", "Shade pupil dark and leave highlight white", "Blend shadows around eyelid crease"] },
  { id: "guitar-chords", title: "Play 4 basic guitar chords (G, C, D, Em)", category: "Creativity", difficulty: 3, avgTime: "1–2 weeks", useful: 3.9, cool: 4.9, votes: 24, desc: "Unlock hundreds of popular songs with just four shapes.", steps: ["Practice clean finger placement", "Switch slowly between G and Em", "Add a simple down-down-up strum"] },
  { id: "photo-thirds", title: "Master the rule of thirds in photos", category: "Creativity", difficulty: 1, avgTime: "30 min", useful: 4.4, cool: 4.3, votes: 12, desc: "Instantly upgrade phone photos by framing off-center.", steps: ["Turn on the 3x3 camera grid", "Place eyes or horizon on grid lines", "Take 10 intentional shots today"] },
  { id: "pixel-sprite", title: "Draw a 16x16 pixel art character", category: "Creativity", difficulty: 2, avgTime: "45 min", useful: 3.6, cool: 4.6, votes: 10, desc: "Design retro game art using simple shapes and limited colors.", steps: ["Open Piskel or Aseprite free grid", "Pick a 4-color palette", "Draw silhouette first, then shading"] },
  { id: "beatbox-basic", title: "Basic beatbox pattern (B-T-K)", category: "Creativity", difficulty: 2, avgTime: "1 hour", useful: 2.5, cool: 4.7, votes: 13, desc: "Learn kick (B), hi-hat (t), and snare (K) to create real beats.", steps: ["Practice crisp 'B' kick drum", "Add sharp 't' hi-hat sound", "Loop B - t - K - t at slow tempo"] },
  { id: "lettering", title: "Write clean faux calligraphy", category: "Creativity", difficulty: 2, avgTime: "45 min", useful: 3.8, cool: 4.4, votes: 9, desc: "Turn neat handwriting into stylish cards and posters.", steps: ["Write a word in connected cursive", "Thicken every downward stroke", "Fill in the thick bands cleanly"] },
  { id: "paper-plane", title: "Fold a record-distance paper plane", category: "Creativity", difficulty: 1, avgTime: "10 min", useful: 2.4, cool: 4.2, votes: 7, desc: "Fold a sleek dart plane that glides far and straight.", steps: ["Make crisp symmetrical nose folds", "Balance wing angle slightly upward", "Test launch with gentle push"] },
  { id: "haiku-write", title: "Write 3 memorable haiku poems", category: "Creativity", difficulty: 1, avgTime: "20 min", useful: 3.2, cool: 3.9, votes: 6, desc: "Practice sharp, concise storytelling in 5–7–5 syllables.", steps: ["Pick one clear visual moment", "Count syllables carefully (5-7-5)", "End with a subtle twist"] },
  { id: "color-palette", title: "Build a balanced 3-color palette", category: "Creativity", difficulty: 2, avgTime: "30 min", useful: 4.5, cool: 4.2, votes: 11, desc: "Use the 60-30-10 rule so slides, apps, and designs look pro.", steps: ["60% neutral background color", "30% secondary structural tone", "10% high-contrast accent color"] },
  { id: "piano-chord", title: "Play a simple 4-chord piano loop", category: "Creativity", difficulty: 2, avgTime: "1 hour", useful: 3.6, cool: 4.6, votes: 12, desc: "Build instant musical intuition using C, G, Am, and F.", steps: ["Learn the 3-note triad shape", "Play root note with left hand", "Switch chords every 4 beats"] },
  { id: "short-edit", title: "Edit a crisp 30-second video reel", category: "Creativity", difficulty: 2, avgTime: "1 hour", useful: 4.4, cool: 4.3, votes: 14, desc: "Cut boring pauses and sync transitions to music beats.", steps: ["Trim every clip to 1–3 seconds", "Cut on action or audio beats", "Add clean minimal captions"] },
  { id: "mind-map", title: "Draw a one-page visual mind map", category: "Creativity", difficulty: 1, avgTime: "25 min", useful: 4.6, cool: 3.9, votes: 10, desc: "Organize an exam topic or project idea faster than linear notes.", steps: ["Write the main topic in the center", "Branch out 4–5 key concepts", "Add short keywords and small icons"] },
  { id: "perspective-3d", title: "Draw a 1-point perspective street", category: "Creativity", difficulty: 2, avgTime: "45 min", useful: 3.4, cool: 4.5, votes: 8, desc: "Make flat sketches instantly jump off the page in 3D.", steps: ["Draw a horizon line and vanishing point", "Run guidelines from the center dot", "Place vertical building edges cleanly"] },
  { id: "story-hook", title: "Craft a 10-second story hook", category: "Creativity", difficulty: 2, avgTime: "30 min", useful: 4.6, cool: 4.2, votes: 11, desc: "Grab attention immediately in presentations, videos, or essays.", steps: ["Start in the middle of action or conflict", "Cut vague throat-clearing intros", "Test it aloud on a friend"] },
  { id: "logo-sketch", title: "Sketch 5 minimalist monogram logos", category: "Creativity", difficulty: 2, avgTime: "45 min", useful: 4.1, cool: 4.3, votes: 9, desc: "Combine two initials into a clean geometric mark.", steps: ["Start on paper in black ink only", "Use circles, triangles, or straight bars", "Pick the simplest one that scales small"] },
  { id: "whistle-tune", title: "Whistle a recognizable melody", category: "Creativity", difficulty: 1, avgTime: "20 min", useful: 2.3, cool: 3.8, votes: 5, desc: "Control pitch by adjusting tongue position smoothly.", steps: ["Pucker lips loosely", "Move tongue forward for high notes", "Practice a slow familiar chorus"] },
  { id: "pottery-pinch", title: "Shape a simple pinch pot", category: "Creativity", difficulty: 2, avgTime: "45 min", useful: 2.9, cool: 4.2, votes: 6, desc: "Mold air-dry clay into a usable ring dish or small bowl.", steps: ["Roll clay into a smooth ball", "Press thumb into center", "Pinch walls evenly while rotating"] },
  { id: "voice-memo-song", title: "Record a 4-bar hummed melody", category: "Creativity", difficulty: 1, avgTime: "15 min", useful: 3.1, cool: 4.0, votes: 5, desc: "Capture musical ideas before they vanish from your head.", steps: ["Tap a steady tempo on your desk", "Hum a simple 4-bar hook", "Save it in Voice Memos with a mood tag"] },
  { id: "journal-prompt", title: "Write a 5-minute reflection entry", category: "Creativity", difficulty: 1, avgTime: "10 min", useful: 4.7, cool: 3.8, votes: 15, desc: "Clear mental clutter by putting thoughts straight onto paper.", steps: ["Write 3 things that went well today", "Note 1 friction point to fix tomorrow", "Keep it honest and unedited"] },

  // PRACTICAL (20)
  { id: "knots-3", title: "Learn 3 essential utility knots", category: "Practical", difficulty: 2, avgTime: "30 min", useful: 4.8, cool: 3.9, votes: 9, desc: "Master knots that hold tight under load and untie easily.", steps: ["Practice the Figure-Eight knot", "Master the Bowline fixed loop", "Test each knot with firm tension"] },
  { id: "moka-coffee", title: "Brew great Moka pot coffee", category: "Practical", difficulty: 1, avgTime: "15 min", useful: 4.6, cool: 4.1, votes: 12, desc: "Eliminate bitter burnt taste by preheating the water.", steps: ["Fill base with hot water below valve", "Add ground coffee without tamping hard", "Remove from heat once it starts gurgling"] },
  { id: "perfect-eggs", title: "Cook creamy scrambled eggs", category: "Practical", difficulty: 1, avgTime: "15 min", useful: 4.9, cool: 4.0, votes: 18, desc: "Upgrade a 5-minute daily staple with gentle heat control.", steps: ["Use low-medium heat and butter", "Stir continuously with a spatula", "Pull off heat while slightly glossy"] },
  { id: "budget-503020", title: "Set up a 50/30/20 budget", category: "Practical", difficulty: 1, avgTime: "30 min", useful: 5.0, cool: 3.7, votes: 23, desc: "Know exactly where your money goes every single month.", steps: ["Split income: 50% needs, 30% wants, 20% savings", "Track expenses for 14 days", "Automate savings transfer on payday"] },
  { id: "iron-shirt", title: "Iron a dress shirt in 5 minutes", category: "Practical", difficulty: 1, avgTime: "20 min", useful: 4.7, cool: 3.8, votes: 11, desc: "Always look sharp before interviews, exams, or events.", steps: ["Iron collar and cuffs first", "Press sleeves flat along the seam", "Finish front panels and hang immediately"] },
  { id: "sew-button", title: "Sew a loose button back on", category: "Practical", difficulty: 1, avgTime: "15 min", useful: 4.8, cool: 3.9, votes: 14, desc: "Save your favorite shirts and jackets instead of tossing them.", steps: ["Thread needle and tie a double knot", "Loop through holes in an X pattern", "Wrap thread around base and tie off"] },
  { id: "tire-change", title: "Know how to change a flat tire", category: "Practical", difficulty: 2, avgTime: "30 min", useful: 5.0, cool: 4.2, votes: 19, desc: "Stay calm and self-reliant on any road trip.", steps: ["Loosen lug nuts before jacking up", "Lift safely on the frame pinch weld", "Tighten nuts in a star pattern"] },
  { id: "jump-start", title: "Jump-start a dead car battery", category: "Practical", difficulty: 2, avgTime: "15 min", useful: 4.9, cool: 4.0, votes: 13, desc: "Remember the safe clamp order so you never cause sparks.", steps: ["Red to dead +, Red to good +", "Black to good -, Black to unpainted metal", "Start good car, wait 2 min, start dead car"] },
  { id: "first-aid-cpr", title: "Learn basic CPR rhythm (100–120 bpm)", category: "Practical", difficulty: 2, avgTime: "30 min", useful: 5.0, cool: 4.4, votes: 25, desc: "Essential life-saving knowledge everyone should refresh.", steps: ["Check responsiveness and call emergency", "Lock elbows and push center of chest", "Match the beat of 'Stayin' Alive'"] },
  { id: "fold-tshirt", title: "Store shirts upright (KonMari fold)", category: "Practical", difficulty: 1, avgTime: "15 min", useful: 4.5, cool: 4.0, votes: 10, desc: "See every t-shirt in your drawer at once without messy piles.", steps: ["Fold sides toward the center", "Fold into thirds vertically", "Stand rectangles upright in drawer"] },
  { id: "memory-palace", title: "Build a 10-item Memory Palace", category: "Practical", difficulty: 3, avgTime: "45 min", useful: 4.7, cool: 4.6, votes: 17, desc: "Memorize lists, speeches, or formulas using vivid locations.", steps: ["Pick 10 spots inside your home", "Place a bizarre mental image at each spot", "Walk through the room to recall in order"] },
  { id: "active-recall", title: "Use active recall & flashcards", category: "Practical", difficulty: 2, avgTime: "30 min", useful: 5.0, cool: 3.9, votes: 28, desc: "Learn twice as fast for exams by testing instead of rereading.", steps: ["Turn chapter headings into questions", "Answer from memory before checking", "Space out reviews over 1, 3, and 7 days"] },
  { id: "pomodoro", title: "Run 3 focused Pomodoro sessions", category: "Practical", difficulty: 1, avgTime: "1.5 hours", useful: 4.8, cool: 3.8, votes: 21, desc: "Beat procrastination with 25-minute distraction-free sprints.", steps: ["Put phone in another room", "Work 25 min on one single task", "Take a real 5-min screen-free break"] },
  { id: "inbox-zero", title: "Clear your email to Inbox Zero", category: "Practical", difficulty: 2, avgTime: "45 min", useful: 4.6, cool: 3.9, votes: 12, desc: "Stop losing important messages in a sea of spam.", steps: ["Unsubscribe from noisy newsletters", "Archive anything older than 30 days", "Reply, delegate, or schedule the rest"] },
  { id: "rice-fluffy", title: "Cook perfectly fluffy rice", category: "Practical", difficulty: 1, avgTime: "25 min", useful: 4.9, cool: 3.8, votes: 15, desc: "Zero mush, zero burnt bottom—great base for any meal.", steps: ["Rinse rice until water runs mostly clear", "Simmer covered on lowest heat 15 min", "Rest off heat 5 min before fluffing"] },
  { id: "password-mgr", title: "Set up a password manager", category: "Practical", difficulty: 1, avgTime: "20 min", useful: 5.0, cool: 4.0, votes: 20, desc: "Stop reusing weak passwords across accounts.", steps: ["Install Bitwarden or Apple Passwords", "Create one strong master passphrase", "Enable 2FA on email and banking"] },
  { id: "map-north", title: "Find North using the Big Dipper", category: "Practical", difficulty: 2, avgTime: "20 min", useful: 4.1, cool: 4.5, votes: 9, desc: "Navigate at night without GPS or phone battery.", steps: ["Locate the Big Dipper's outer scoop stars", "Extend an imaginary line 5x upward", "Land directly on Polaris (North Star)"] },
  { id: "power-nap", title: "Master a 20-minute power nap", category: "Practical", difficulty: 1, avgTime: "25 min", useful: 4.7, cool: 4.1, votes: 14, desc: "Recharge afternoon energy without waking up groggy.", steps: ["Set a firm 22-minute alarm", "Use a dark, cool room or eye mask", "Drink water immediately after waking"] },
  { id: "shoe-clean", title: "Deep-clean white sneakers", category: "Practical", difficulty: 1, avgTime: "25 min", useful: 4.5, cool: 4.1, votes: 11, desc: "Make beat-up sneakers look nearly brand new.", steps: ["Soak laces separately in warm soapy water", "Scrub midsoles with baking soda paste", "Air dry away from direct heaters"] },
  { id: "elevator-pitch", title: "Practice a 30-second self-intro", category: "Practical", difficulty: 2, avgTime: "25 min", useful: 4.8, cool: 4.2, votes: 13, desc: "Introduce yourself clearly at interviews, hackathons, or events.", steps: ["Who you are + what you're building", "One concrete result or interest", "What you're looking to learn or meet"] }
];

const CATEGORIES = ["All", "Dexterity", "Coding", "Sports", "Creativity", "Practical"];
const CAT_COLORS = {
  "Dexterity": "#141413",
  "Coding": "#4f46e5",
  "Sports": "#166534",
  "Creativity": "#be185d",
  "Practical": "#92400e"
};
const MAX_ACTIVE = 3;
const MAX_DAILY_POSTS = 2;
const MIN_VOTES_FOR_RANK = 3;

const todayKey = () => new Date().toISOString().slice(0, 10);

function defaultState() {
  return {
    points: 0,
    streak: 0,
    lastActiveDate: null,
    activeIds: [],
    completed: [],
    customSkills: [],
    dailyPosts: { date: todayKey(), count: 0 },
    respectedPosts: [],
    community: [
      { id: "c1", user: "Alex M.", skill: "Juggle 3 balls", time: "2 days", note: "Dropped the balls 100 times, now holding a steady 20-second cascade.", useful: 4, cool: 5, date: "Today", respects: 6 },
      { id: "c2", user: "Maya R.", skill: "Write a Bash backup script", time: "35 min", note: "Finally automated my uni notes backup with cron.", useful: 5, cool: 4, date: "Yesterday", respects: 4 }
    ]
  };
}

function loadState() {
  try {
    const saved = localStorage.getItem("skillscroll_en_v3");
    if (!saved) return defaultState();
    const parsed = JSON.parse(saved);
    return { ...defaultState(), ...parsed };
  } catch {
    return defaultState();
  }
}

let state = loadState();
if (state.dailyPosts.date !== todayKey()) {
  state.dailyPosts = { date: todayKey(), count: 0 };
}

const getAllSkills = () => [...state.customSkills, ...INITIAL_SKILLS];

let currentCategory = "All";
let searchQuery = "";
let selectedSkillId = null;
let timers = {};

function saveState() {
  localStorage.setItem("skillscroll_en_v3", JSON.stringify(state));
}

function showToast(msg) {
  const el = document.getElementById("toast");
  el.textContent = msg;
  el.classList.add("show");
  clearTimeout(window.__toastTimer);
  window.__toastTimer = setTimeout(() => el.classList.remove("show"), 2600);
}

const formatStars = (d) => "●".repeat(d) + "○".repeat(5 - d);
const formatSeconds = (sec) => `${String(Math.floor(sec / 60)).padStart(2, "0")}:${String(sec % 60).padStart(2, "0")}`;

function renderCategories() {
  document.getElementById("categoryBar").innerHTML = CATEGORIES.map(cat => `
    <button class="cat-btn ${cat === currentCategory ? "active" : ""}" onclick="setCategory('${cat}')">${cat}</button>
  `).join("");
}

window.setCategory = (cat) => {
  currentCategory = cat;
  renderCategories();
  renderFeed();
};

function renderFeed() {
  const list = document.getElementById("feedList");
  const q = searchQuery.toLowerCase().trim();

  const filtered = getAllSkills().filter(s => {
    const matchCat = currentCategory === "All" || s.category === currentCategory;
    const matchQ = !q || s.title.toLowerCase().includes(q) || s.category.toLowerCase().includes(q) || s.desc.toLowerCase().includes(q);
    return matchCat && matchQ;
  }).slice(0, 20);

  if (filtered.length === 0) {
    list.innerHTML = `<p class="hint">No skills found. Click "+ Skill" to add your own.</p>`;
    return;
  }

  list.innerHTML = filtered.map(skill => {
    const isActive = state.activeIds.includes(skill.id);
    const usefulLabel = skill.votes >= MIN_VOTES_FOR_RANK ? `${skill.useful}` : "New";
    return `
      <div class="card">
        <div class="card-top">
          <span class="cat-tag">${skill.category}</span>
          <span class="diff-stars" title="Difficulty ${skill.difficulty}/5">${formatStars(skill.difficulty)}</span>
        </div>
        <h3>${skill.title}</h3>
        <p class="card-desc">${skill.desc}</p>
        <div class="metrics-row">
          <span class="metric-chip">${skill.avgTime}</span>
          <span class="metric-chip">Useful ${usefulLabel}</span>
          <span class="metric-chip">Cool ${skill.cool}</span>
          <span class="metric-chip">+${skill.difficulty * 10} pts</span>
        </div>
        <div class="card-actions">
          <button class="btn secondary" onclick="openDetail('${skill.id}')">Steps</button>
          <button class="btn primary" onclick="startSkill('${skill.id}')" ${isActive ? "disabled" : ""}>
            ${isActive ? "In progress" : "Try this"}
          </button>
        </div>
      </div>
    `;
  }).join("");
}

window.openDetail = (id) => {
  const s = getAllSkills().find(x => x.id === id);
  if (!s) return;
  document.getElementById("detailCat").textContent = s.category;
  document.getElementById("detailTitle").textContent = s.title;
  document.getElementById("detailDesc").textContent = s.desc;
  document.getElementById("detailMetrics").innerHTML = `
    <div class="metrics-row">
      <span class="metric-chip">Difficulty ${s.difficulty}/5</span>
      <span class="metric-chip">Avg. time: ${s.avgTime}</span>
      <span class="metric-chip">${s.votes} votes</span>
    </div>
  `;
  document.getElementById("detailSteps").innerHTML = s.steps.map(st => `<li>${st}</li>`).join("");

  const btn = document.getElementById("detailActionBtn");
  const isActive = state.activeIds.includes(s.id);
  btn.textContent = isActive ? "Already in progress" : `Try this (+${s.difficulty * 10} pts)`;
  btn.disabled = isActive;
  btn.onclick = () => {
    startSkill(s.id);
    document.getElementById("detailModal").classList.remove("open");
  };

  document.getElementById("detailModal").classList.add("open");
};

window.startSkill = (id) => {
  if (state.activeIds.includes(id)) return;
  if (state.activeIds.length >= MAX_ACTIVE) {
    showToast("Limit reached: finish one of your 3 active skills first.");
    return;
  }
  state.activeIds.push(id);
  saveState();
  renderAll();
  showToast("Added to In Progress.");
};

window.removeActive = (id) => {
  if (timers[id]?.interval) {
    clearInterval(timers[id].interval);
    delete timers[id];
  }
  state.activeIds = state.activeIds.filter(x => x !== id);
  saveState();
  renderAll();
};

window.toggleTimer = (id) => {
  if (!timers[id]) timers[id] = { seconds: 0, running: false, interval: null };
  const t = timers[id];
  if (t.running) {
    clearInterval(t.interval);
    t.running = false;
  } else {
    t.running = true;
    t.interval = setInterval(() => {
      t.seconds += 1;
      const el = document.getElementById(`timer-${id}`);
      if (el) el.textContent = formatSeconds(t.seconds);
    }, 1000);
  }
  renderActive();
};

window.toggleRespect = (postId) => {
  const post = state.community.find(p => p.id === postId);
  if (!post) return;
  if (state.respectedPosts.includes(postId)) {
    state.respectedPosts = state.respectedPosts.filter(x => x !== postId);
    post.respects = Math.max(0, (post.respects || 0) - 1);
  } else {
    state.respectedPosts.push(postId);
    post.respects = (post.respects || 0) + 1;
  }
  saveState();
  renderActive();
};

window.openLogModal = (id) => {
  selectedSkillId = id;
  const s = getAllSkills().find(x => x.id === id);
  document.getElementById("modalTitle").textContent = s.title;

  const remaining = Math.max(0, MAX_DAILY_POSTS - state.dailyPosts.count);
  document.getElementById("abuseNote").textContent = remaining > 0
    ? `Anti-spam: ${remaining}/${MAX_DAILY_POSTS} scored logs remaining today (+${s.difficulty * 10} pts).`
    : "Daily scored limit reached (2/2). Your progress will still be saved without extra points.";

  document.getElementById("inputTime").value = timers[id]?.seconds > 0
    ? `${Math.max(1, Math.round(timers[id].seconds / 60))} min`
    : "";

  document.getElementById("logModal").classList.add("open");
};

function renderActive() {
  document.getElementById("activeCount").textContent = `${state.activeIds.length}/${MAX_ACTIVE}`;
  const list = document.getElementById("activeList");

  if (state.activeIds.length === 0) {
    list.innerHTML = `<div class="card"><p class="card-desc" style="margin:0;">No active skills yet. Pick one from the <strong>Feed</strong>.</p></div>`;
  } else {
    list.innerHTML = state.activeIds.map(id => {
      const s = getAllSkills().find(x => x.id === id);
      if (!s) return "";
      const t = timers[id] || { seconds: 0, running: false };
      return `
        <div class="card">
          <div class="card-top">
            <span class="cat-tag">${s.category}</span>
            <span class="metric-chip">+${s.difficulty * 10} pts</span>
          </div>
          <h3>${s.title}</h3>
          <div class="timer-bar">
            <span>Session timer: <span class="timer-val" id="timer-${s.id}">${formatSeconds(t.seconds)}</span></span>
            <button class="btn secondary" style="padding:5px 10px;font-size:0.74rem;" onclick="toggleTimer('${s.id}')">
              ${t.running ? "Pause" : "Start"}
            </button>
          </div>
          <div class="card-actions">
            <button class="btn success" onclick="openLogModal('${s.id}')">Completed</button>
            <button class="btn danger-soft" onclick="removeActive('${s.id}')">Drop</button>
          </div>
        </div>
      `;
    }).join("");
  }

  document.getElementById("communityFeed").innerHTML = state.community.slice(0, 8).map(post => {
    const liked = state.respectedPosts.includes(post.id);
    return `
      <div class="community-card">
        <div class="community-head">
          <span><strong>${post.user}</strong> · ${post.date}</span>
          <span>${post.time}</span>
        </div>
        <div style="margin:4px 0;font-weight:600;">${post.skill}</div>
        <p>${post.note}</p>
        <div class="community-foot">
          <span>Useful ${post.useful}/5 · Cool ${post.cool}/5</span>
          <button class="respect-btn ${liked ? "liked" : ""}" onclick="toggleRespect('${post.id}')">
            Respect (${post.respects || 0})
          </button>
        </div>
      </div>
    `;
  }).join("");
}

function renderProfile() {
  const level = Math.floor(state.points / 100) + 1;
  const levelNames = ["Beginner", "Explorer", "Builder", "Master"];
  const xpInLevel = state.points % 100;

  document.getElementById("pointsPill").textContent = `${state.points} pts`;
  document.getElementById("streakPill").textContent = `Streak ${state.streak}`;
  document.getElementById("levelLabel").textContent = `Level ${level} · ${levelNames[Math.min(level - 1, levelNames.length - 1)]}`;
  document.getElementById("xpMeta").textContent = `${xpInLevel} / 100 pts`;
  document.getElementById("xpFill").style.width = `${xpInLevel}%`;
  document.getElementById("statPoints").textContent = state.points;
  document.getElementById("statCompleted").textContent = state.completed.length;
  document.getElementById("statToday").textContent = `${state.dailyPosts.count}/${MAX_DAILY_POSTS}`;

  const catCounts = { "Dexterity": 0, "Coding": 0, "Sports": 0, "Creativity": 0, "Practical": 0 };
  const allSkills = getAllSkills();
  state.completed.forEach(c => {
    const sk = allSkills.find(s => s.id === c.id);
    if (sk && catCounts[sk.category] !== undefined) catCounts[sk.category]++;
  });
  const maxCat = Math.max(1, ...Object.values(catCounts));

  document.getElementById("categoryStats").innerHTML = Object.entries(catCounts).map(([cat, count]) => `
    <div class="cat-stat-row">
      <div class="cat-stat-label"><span>${cat}</span><span>${count} done</span></div>
      <div class="cat-stat-bar">
        <div class="cat-stat-fill" style="width:${(count / maxCat) * 100}%;background:${CAT_COLORS[cat]};"></div>
      </div>
    </div>
  `).join("");

  const uniqueCats = Object.values(catCounts).filter(c => c > 0).length;
  const badges = [
    { name: "First Step", desc: "Complete your first skill", ok: state.completed.length >= 1 },
    { name: "Multi-skill", desc: "2+ different categories", ok: uniqueCats >= 2 },
    { name: "100 Club", desc: "Earn 100 points", ok: state.points >= 100 },
    { name: "Contributor", desc: "Propose a new skill", ok: state.customSkills.length >= 1 }
  ];

  document.getElementById("badgesGrid").innerHTML = badges.map(b => `
    <div class="badge-card ${b.ok ? "unlocked" : ""}">
      <strong>${b.name}</strong>
      <span style="color:var(--muted);">${b.desc}</span>
    </div>
  `).join("");

  const board = [
    { name: "Alex M.", points: 140 },
    { name: "Maya R.", points: 110 },
    { name: "You", points: state.points, me: true },
    { name: "Sam C.", points: 60 },
    { name: "Elena P.", points: 45 }
  ].sort((a, b) => b.points - a.points);

  document.getElementById("leaderboardList").innerHTML = board.map((u, idx) => `
    <div class="leader-row ${u.me ? "me" : ""}">
      <div><span class="leader-rank">#${idx + 1}</span> <strong>${u.name}</strong></div>
      <span style="font-weight:600;">${u.points} pts</span>
    </div>
  `).join("");
}

function renderAll() {
  renderCategories();
  renderFeed();
  renderActive();
  renderProfile();
}

// Events
document.getElementById("searchInput").addEventListener("input", (e) => {
  searchQuery = e.target.value;
  renderFeed();
});

document.querySelectorAll(".nav-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".nav-btn").forEach(b => b.classList.remove("active"));
    document.querySelectorAll(".view").forEach(v => v.classList.remove("active"));
    btn.classList.add("active");
    document.getElementById(`view-${btn.dataset.view}`).classList.add("active");
  });
});

document.getElementById("closeDetail").addEventListener("click", () => {
  document.getElementById("detailModal").classList.remove("open");
});

document.getElementById("cancelModal").addEventListener("click", () => {
  document.getElementById("logModal").classList.remove("open");
});

document.getElementById("openSuggestBtn").addEventListener("click", () => {
  document.getElementById("suggestModal").classList.add("open");
});

document.getElementById("closeSuggest").addEventListener("click", () => {
  document.getElementById("suggestModal").classList.remove("open");
});

document.getElementById("suggestForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const rawSteps = document.getElementById("sugSteps").value.split("\n").map(s => s.trim()).filter(Boolean);
  const newSkill = {
    id: `custom-${Date.now()}`,
    title: document.getElementById("sugTitle").value.trim(),
    category: document.getElementById("sugCategory").value,
    difficulty: Number(document.getElementById("sugDiff").value),
    avgTime: document.getElementById("sugTime").value.trim(),
    useful: 0,
    cool: 5.0,
    votes: 1,
    desc: document.getElementById("sugDesc").value.trim(),
    steps: rawSteps.length > 0 ? rawSteps : ["Start with a 10-minute session", "Log your progress in the app"]
  };
  state.customSkills.unshift(newSkill);
  saveState();
  document.getElementById("suggestModal").classList.remove("open");
  e.target.reset();
  currentCategory = "All";
  renderAll();
  showToast("Skill added to feed. Contributor badge unlocked.");
});

document.getElementById("logForm").addEventListener("submit", (e) => {
  e.preventDefault();
  const s = getAllSkills().find(x => x.id === selectedSkillId);
  if (!s) return;

  let awarded = 0;
  if (state.dailyPosts.count < MAX_DAILY_POSTS) {
    awarded = s.difficulty * 10;
    state.points += awarded;
    state.dailyPosts.count += 1;
  }

  const today = todayKey();
  if (state.lastActiveDate !== today) {
    state.streak = state.lastActiveDate ? state.streak + 1 : 1;
    state.lastActiveDate = today;
  }

  const entry = {
    id: s.id,
    time: document.getElementById("inputTime").value,
    useful: Number(document.getElementById("inputUseful").value),
    cool: Number(document.getElementById("inputCool").value),
    note: document.getElementById("inputNote").value,
    date: today
  };

  state.completed.push(entry);
  state.community.unshift({
    id: `post-${Date.now()}`,
    user: "You",
    skill: s.title,
    time: entry.time,
    note: entry.note,
    useful: entry.useful,
    cool: entry.cool,
    date: "Just now",
    respects: 0
  });

  if (timers[s.id]?.interval) {
    clearInterval(timers[s.id].interval);
    delete timers[s.id];
  }

  state.activeIds = state.activeIds.filter(x => x !== s.id);
  saveState();
  document.getElementById("logModal").classList.remove("open");
  e.target.reset();
  renderAll();

  showToast(awarded > 0
    ? `Saved! +${awarded} points earned.`
    : "Saved! (Daily scored limit of 2/2 reached)");
});

/* =========================================================
   VERIFICATION CHECKLIST + SMART AI (DUPLICATE & DIFFICULTY)
   ========================================================= */

function getVerificationSteps(skill) {
  if (Array.isArray(skill.verify) && skill.verify.length > 0) return skill.verify;
  const defaultsByCat = {
    Dexterity: [
      "Perform the skill cleanly 2 times in a row without pausing.",
      "Record a short proof or describe your exact milestone."
    ],
    Coding: [
      "Run your code or command with zero errors.",
      "Verify the output matches the expected result."
    ],
    Sports: [
      "Complete the target with strict, controlled form.",
      "Log your actual time, reps, or hold duration."
    ],
    Creativity: [
      "Finish one complete piece you can show or play.",
      "Reflect briefly on what you'd improve next time."
    ],
    Practical: [
      "Apply the skill in a real-life situation today.",
      "Confirm the result works safely and reliably."
    ]
  };
  return defaultsByCat[skill.category] || [
    "Complete all quick-start steps honestly.",
    "Log how long it took you."
  ];
}

// Inject verification steps into Skill Details modal
const _origOpenDetail = window.openDetail;
window.openDetail = (id) => {
  _origOpenDetail(id);
  const s = getAllSkills().find(x => x.id === id);
  if (!s) return;
  const stepsEl = document.getElementById("detailSteps");
  const checks = getVerificationSteps(s);
  const existing = document.getElementById("detailVerifyBlock");
  if (existing) existing.remove();
  stepsEl.insertAdjacentHTML(
    "afterend",
    `<div id="detailVerifyBlock" class="verify-box">
      <div class="verify-title">Verification checklist</div>
      <ul style="padding-left:16px;font-size:0.8rem;line-height:1.5;color:var(--text);">
        ${checks.map(c => `<li>${c}</li>`).join("")}
      </ul>
    </div>`
  );
};

// Inject mandatory checkboxes into Log Progress modal
const _origOpenLogModal = window.openLogModal;
window.openLogModal = (id) => {
  _origOpenLogModal(id);
  const s = getAllSkills().find(x => x.id === id);
  const box = document.getElementById("verifyChecklist");
  const submitBtn = document.querySelector("#logForm button[type='submit']");
  if (!s || !box || !submitBtn) return;

  const checks = getVerificationSteps(s);
  box.innerHTML = `<div class="verify-title">Verify before claiming points</div>` +
    checks.map((c, idx) => `
      <label class="verify-item">
        <input type="checkbox" class="verify-cb" data-idx="${idx}" />
        <span>${c}</span>
      </label>
    `).join("");

  const syncBtn = () => {
    const allChecked = [...box.querySelectorAll(".verify-cb")].every(cb => cb.checked);
    submitBtn.disabled = !allChecked;
  };
  box.querySelectorAll(".verify-cb").forEach(cb => cb.addEventListener("change", syncBtn));
  syncBtn();
};

// Lightweight NLP helpers for duplicate detection
const STOP_WORDS = new Set([
  "the", "and", "for", "with", "your", "how", "learn", "make", "from", "into",
  "that", "this", "without", "basic", "simple", "first", "new", "skill", "a", "an", "to", "in", "of", "on"
]);

function tokenize(text) {
  return (text || "")
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, " ")
    .split(/\s+/)
    .filter(w => w.length > 2 && !STOP_WORDS.has(w));
}

function similarityScore(textA, textB) {
  const a = new Set(tokenize(textA));
  const b = new Set(tokenize(textB));
  if (a.size === 0 || b.size === 0) return 0;
  let overlap = 0;
  a.forEach(token => { if (b.has(token)) overlap++; });
  const union = new Set([...a, ...b]).size;
  return overlap / union;
}

function findSimilarSkill(title, desc) {
  const query = `${title} ${desc}`;
  let best = null;
  let bestScore = 0;
  for (const s of getAllSkills()) {
    const score = Math.max(
      similarityScore(title, s.title),
      similarityScore(query, `${s.title} ${s.desc}`) * 0.9
    );
    if (score > bestScore) {
      bestScore = score;
      best = s;
    }
  }
  return bestScore >= 0.3 ? { skill: best, score: Math.round(bestScore * 100) } : null;
}

function estimateDifficulty(title, desc, timeStr) {
  const full = `${title} ${desc} ${timeStr}`.toLowerCase();
  let score = 1;

  // Time-based signal
  if (/month/.test(full)) score = 5;
  else if (/week/.test(full)) score = 4;
  else if (/day/.test(full)) score = 3;
  else if (/hour/.test(full)) score = 2;
  else if (/min/.test(full)) score = 1;

  // Complexity keywords
  if (/(strict|advanced|algorithm|memory|pointer|handstand|split|docker|automate|muscle|backflip)/.test(full)) {
    score = Math.min(5, score + 1);
  }
  if (/(easy|quick|beginner|basic|intro)/.test(full) && score > 1) {
    score = Math.max(1, score - 1);
  }

  return Math.max(1, Math.min(5, score));
}

function runSmartCheck() {
  const titleEl = document.getElementById("sugTitle");
  const descEl = document.getElementById("sugDesc");
  const timeEl = document.getElementById("sugTime");
  const diffInput = document.getElementById("sugDiff");
  const statusEl = document.getElementById("aiStatusText");
  const diffBox = document.getElementById("aiDiffResult");
  const diffStars = document.getElementById("aiDiffStars");
  const dupBox = document.getElementById("aiDupBox");
  const dupTitle = document.getElementById("aiDupTitle");
  const dupMeta = document.getElementById("aiDupMeta");
  const redirectBtn = document.getElementById("aiRedirectBtn");

  if (!titleEl || !statusEl) return;
  const title = titleEl.value.trim();
  const desc = descEl.value.trim();
  const time = timeEl.value.trim();

  if (title.length < 3) {
    statusEl.textContent = "Start typing a title and time estimate to auto-score difficulty and check for duplicates.";
    diffBox.style.display = "none";
    dupBox.style.display = "none";
    return;
  }

  const autoDiff = estimateDifficulty(title, desc, time);
  diffInput.value = autoDiff;
  diffStars.textContent = `${"●".repeat(autoDiff)}${"○".repeat(5 - autoDiff)} (${autoDiff}/5)`;
  diffBox.style.display = "flex";
  statusEl.textContent = "Auto-scored from time estimate and complexity keywords.";

  const match = findSimilarSkill(title, desc);
  if (match) {
    dupBox.style.display = "block";
    dupTitle.textContent = `Similar skill found: ${match.skill.title}`;
    dupMeta.textContent = `${match.score}% match · ${match.skill.category} · Difficulty ${match.skill.difficulty}/5`;
    redirectBtn.onclick = () => {
      document.getElementById("suggestModal").classList.remove("open");
      openDetail(match.skill.id);
    };
  } else {
    dupBox.style.display = "none";
  }
}

["sugTitle", "sugDesc", "sugTime"].forEach(id => {
  const el = document.getElementById(id);
  if (el) el.addEventListener("input", runSmartCheck);
});

/* =========================================================
   SUBTLE ANIMATED BACKGROUND ART FOR SKILL CARDS
   ========================================================= */

function getCardBackgroundSVG(skill) {
  const id = (skill.id || "").toLowerCase();
  const title = (skill.title || "").toLowerCase();

  // Special animated 3x3 Rubik's Cube grid
  if (id.includes("rubik") || title.includes("rubik")) {
    return `
      <svg class="card-bg-art anim-rubik" viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.5">
        <rect x="8" y="8" width="14" height="14" rx="2" fill="currentColor" fill-opacity="0.25"/>
        <rect x="25" y="8" width="14" height="14" rx="2"/>
        <rect x="42" y="8" width="14" height="14" rx="2" fill="currentColor" fill-opacity="0.15"/>
        <rect x="8" y="25" width="14" height="14" rx="2"/>
        <rect x="25" y="25" width="14" height="14" rx="2" fill="currentColor" fill-opacity="0.3"/>
        <rect x="42" y="25" width="14" height="14" rx="2"/>
        <rect x="8" y="42" width="14" height="14" rx="2" fill="currentColor" fill-opacity="0.15"/>
        <rect x="25" y="42" width="14" height="14" rx="2"/>
        <rect x="42" y="42" width="14" height="14" rx="2" fill="currentColor" fill-opacity="0.25"/>
      </svg>`;
  }

  const svgs = {
    Dexterity: `
      <svg class="card-bg-art anim-float" viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.5">
        <circle cx="32" cy="18" r="7" fill="currentColor" fill-opacity="0.2"/>
        <circle cx="16" cy="40" r="7" fill="currentColor" fill-opacity="0.15"/>
        <circle cx="48" cy="40" r="7" fill="currentColor" fill-opacity="0.15"/>
        <path d="M26 22C20 26 17 31 16 33M38 22C44 26 47 31 48 33M24 44C29 48 35 48 40 44" stroke-dasharray="4 3"/>
      </svg>`,
    Coding: `
      <svg class="card-bg-art anim-float" viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
        <path d="M22 18L10 32L22 46"/>
        <path d="M42 18L54 32L42 46"/>
        <path d="M36 14L28 50"/>
      </svg>`,
    Sports: `
      <svg class="card-bg-art anim-float" viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
        <path d="M12 36L24 24L34 34L52 16"/>
        <path d="M40 16H52V28"/>
        <circle cx="24" cy="46" r="5" fill="currentColor" fill-opacity="0.2"/>
      </svg>`,
    Creativity: `
      <svg class="card-bg-art anim-float" viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linejoin="round">
        <polygon points="32,8 54,48 10,48" fill="currentColor" fill-opacity="0.12"/>
        <circle cx="32" cy="36" r="7" fill="currentColor" fill-opacity="0.22"/>
      </svg>`,
    Practical: `
      <svg class="card-bg-art anim-float" viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
        <circle cx="32" cy="32" r="18" fill="currentColor" fill-opacity="0.1"/>
        <path d="M32 20V32L40 37"/>
      </svg>`
  };

  return svgs[skill.category] || svgs.Dexterity;
}

// Wrap renderFeed to attach category theme + background animated SVG
const _visualRenderFeed = renderFeed;
renderFeed = () => {
  _visualRenderFeed();
  const cards = document.querySelectorAll("#feedList .card");
  const visibleTitles = [...cards].map(c => c.querySelector("h3")?.textContent || "");
  const all = getAllSkills();

  cards.forEach((card, idx) => {
    const title = visibleTitles[idx];
    const skill = all.find(s => s.title === title);
    if (!skill) return;
    card.setAttribute("data-cat", skill.category);
    if (!card.querySelector(".card-bg-art")) {
      card.insertAdjacentHTML("afterbegin", getCardBackgroundSVG(skill));
    }
  });
};

renderAll();
