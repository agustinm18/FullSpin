// The matching round: twelve words, four groups of three, one set a day, in this order.
//
// title: shown once the group is found. ___ stands for the word on the tile.
// decoys: every other word in the set that could also pass for that group. The checker
// uses these to prove there is only one way to sort all twelve, so list them honestly.
//
// Run `node scripts/check-groups.mjs` after editing.
export const GROUP_SETS = [
  {
    groups: [
      { title: "Things with keys", words: ["Piano", "Florida", "Laptop"], decoys: [] },
      { title: "Things with scales", words: ["Dragon", "Salmon", "Libra"], decoys: ["Piano"] },
      { title: "Things with strings", words: ["Kite", "Puppet", "Yo-yo"], decoys: ["Piano"] },
      { title: "Things with tails", words: ["Tuxedo", "Coin", "Tadpole"], decoys: ["Kite", "Dragon", "Salmon"] },
    ],
  },
  {
    groups: [
      { title: "Santa's reindeer", words: ["Comet", "Cupid", "Dancer"], decoys: ["Vixen"] },
      { title: "Female animals", words: ["Vixen", "Mare", "Doe"], decoys: ["Ewe"] },
      { title: "Sound like trees", words: ["Ewe", "Beach", "Fur"], decoys: [] },
      { title: "___ ball", words: ["Snow", "Meat", "Eye"], decoys: ["Beach", "Fur"] },
    ],
  },
  {
    groups: [
      { title: "Space ___", words: ["Station", "Needle", "Bar"], decoys: ["Suit", "Jam"] },
      { title: "Used in card games", words: ["Suit", "Deck", "Hand"], decoys: [] },
      { title: "Parts of a ship", words: ["Hull", "Mast", "Rudder"], decoys: ["Deck", "Mess", "Hand"] },
      { title: "A bit of trouble", words: ["Jam", "Pickle", "Mess"], decoys: [] },
    ],
  },
  {
    groups: [
      { title: "Hide a number", words: ["Canine", "Kitten", "Honey"], decoys: [] },
      { title: "___ tooth", words: ["Wisdom", "Sweet", "Blue"], decoys: ["Canine"] },
      { title: "Baby animals", words: ["Joey", "Cub", "Calf"], decoys: ["Kitten"] },
      { title: "Names for a sweetheart", words: ["Sugar", "Angel", "Pumpkin"], decoys: ["Honey", "Kitten", "Sweet"] },
    ],
  },
  {
    groups: [
      { title: "Seafood", words: ["Cod", "Tuna", "Bass"], decoys: ["Crab", "Carp", "Sole", "Skate"] },
      { title: "Grumble", words: ["Crab", "Carp", "Grouse"], decoys: [] },
      { title: "Parts of a shoe", words: ["Sole", "Tongue", "Heel"], decoys: [] },
      { title: "___ board", words: ["Skate", "Dash", "Clip"], decoys: [] },
    ],
  },
  {
    groups: [
      { title: "Time, by sound", words: ["Knight", "Mourning", "Daze"], decoys: [] },
      { title: "Chess pieces", words: ["Bishop", "Pawn", "Queen"], decoys: ["Knight", "Rook"] },
      { title: "Swindle", words: ["Rook", "Sting", "Fleece"], decoys: [] },
      { title: "___ bee", words: ["Worker", "Bumble", "Spelling"], decoys: ["Queen", "Sting"] },
    ],
  },
  {
    groups: [
      { title: "Animals backward", words: ["Flow", "Tab", "Tang"], decoys: [] },
      { title: "Keys on a keyboard", words: ["Shift", "Escape", "Return"], decoys: ["Tab"] },
      { title: "Zing", words: ["Zest", "Kick", "Bite"], decoys: ["Tang"] },
      { title: "What a leak does", words: ["Ooze", "Gush", "Drip"], decoys: ["Flow", "Escape"] },
    ],
  },
  {
    groups: [
      { title: "Explorers", words: ["Drake", "Cook", "Polo"], decoys: [] },
      { title: "Male animals", words: ["Stag", "Ram", "Buck"], decoys: ["Drake"] },
      { title: "A dollar", words: ["Bill", "Clam", "Single"], decoys: ["Buck"] },
      { title: "Water ___", words: ["Melon", "Fall", "Color"], decoys: ["Polo", "Bill", "Buck"] },
    ],
  },
  {
    groups: [
      { title: "Hide a body part", words: ["Tulip", "China", "Farm"], decoys: [] },
      { title: "Flowers", words: ["Orchid", "Lily", "Violet"], decoys: ["Tulip", "Daisy"] },
      { title: "___ chain", words: ["Daisy", "Food", "Key"], decoys: [] },
      { title: "Fine ___", words: ["Print", "Tune", "Line"], decoys: ["China", "Food"] },
    ],
  },
  {
    groups: [
      { title: "Pilot's alphabet", words: ["Tango", "Golf", "Oscar"], decoys: [] },
      { title: "Dances", words: ["Waltz", "Swing", "Disco"], decoys: ["Tango", "Salsa"] },
      { title: "Go with chips", words: ["Fish", "Salsa", "Poker"], decoys: ["Golf"] },
      { title: "Awards", words: ["Emmy", "Tony", "Grammy"], decoys: ["Oscar"] },
    ],
  },
  {
    groups: [
      { title: "Have a trunk", words: ["Tree", "Elephant", "Car"], decoys: [] },
      { title: "Have rings", words: ["Saturn", "Circus", "Olympics"], decoys: ["Tree", "Pineapple", "King"] },
      { title: "Have a hood", words: ["Cobra", "Monk", "Parka"], decoys: ["Car"] },
      { title: "Have a crown", words: ["King", "Watch", "Pineapple"], decoys: ["Tree"] },
    ],
  },
  {
    groups: [
      { title: "Scrambled body parts", words: ["Inch", "Earth", "Lamp"], decoys: [] },
      { title: "___ worm", words: ["Book", "Glow", "Silk"], decoys: ["Inch", "Earth"] },
      { title: "Have bulbs", words: ["Tulip", "Garlic", "Onion"], decoys: ["Lamp"] },
      { title: "Fabrics", words: ["Satin", "Denim", "Linen"], decoys: ["Silk"] },
    ],
  },
  {
    groups: [
      { title: "Things you tell", words: ["Time", "Fortune", "Joke"], decoys: [] },
      { title: "Magazines", words: ["Variety", "Vogue", "Wired"], decoys: ["Time", "Fortune", "Life"] },
      { title: "Board games", words: ["Risk", "Sorry", "Life"], decoys: ["Clue"] },
      { title: "A little help", words: ["Clue", "Tip", "Pointer"], decoys: [] },
    ],
  },
  {
    groups: [
      { title: "Sound like letters", words: ["Jay", "Why", "Sea"], decoys: [] },
      { title: "Question words", words: ["Who", "When", "How"], decoys: ["Why"] },
      { title: "___ walk", words: ["Moon", "Cross", "Sleep"], decoys: ["Jay", "Race", "Sea"] },
      { title: "___ horse", words: ["Race", "War", "Rocking"], decoys: ["Sea"] },
    ],
  },
  {
    groups: [
      { title: "Things you run", words: ["Fever", "Errand", "Race"], decoys: [] },
      { title: "Things you catch", words: ["Cold", "Fish", "Breath"], decoys: ["Fever", "Frisbee", "Strike"] },
      { title: "Things you throw", words: ["Tantrum", "Fit", "Frisbee"], decoys: ["Strike", "Race"] },
      { title: "Things you break", words: ["Record", "Habit", "Strike"], decoys: ["Fever"] },
    ],
  },
  {
    groups: [
      { title: "Sound like countries", words: ["Whales", "Grease", "Chili"], decoys: [] },
      { title: "Come in pods", words: ["Peas", "Dolphins", "Coffee"], decoys: ["Whales"] },
      { title: "NFL teams", words: ["Bears", "Lions", "Jets"], decoys: ["Dolphins"] },
      { title: "___ beans", words: ["Baked", "Green", "Jelly"], decoys: ["Chili", "Coffee"] },
    ],
  },
  {
    groups: [
      { title: "Past tense verbs", words: ["Spoke", "Saw", "Bore"], decoys: [] },
      { title: "Parts of a bike", words: ["Pedal", "Chain", "Bell"], decoys: ["Spoke"] },
      { title: "In a toolbox", words: ["Hammer", "File", "Level"], decoys: ["Saw", "Drill", "Punch"] },
      { title: "Make a hole", words: ["Drill", "Punch", "Pierce"], decoys: ["Bore"] },
    ],
  },
  {
    groups: [
      { title: "___ man", words: ["Iron", "Snow", "Spider"], decoys: ["Mail", "Sand"] },
      { title: "___ box", words: ["Mail", "Sand", "Lunch"], decoys: [] },
      { title: "Golf clubs", words: ["Putter", "Driver", "Hybrid"], decoys: ["Iron", "Wedge"] },
      { title: "Shoes", words: ["Wedge", "Mule", "Slide"], decoys: [] },
    ],
  },
  {
    groups: [
      { title: "In “Cinderella”", words: ["Pumpkin", "Coach", "Slipper"], decoys: ["Ball"] },
      { title: "In a toy box", words: ["Train", "Ball", "Doll"], decoys: [] },
      { title: "Teach", words: ["Tutor", "School", "Drill"], decoys: ["Coach", "Train"] },
      { title: "___ patch", words: ["Eye", "Elbow", "Cabbage"], decoys: ["Pumpkin"] },
    ],
  },
  {
    groups: [
      { title: "Silent first letter", words: ["Wren", "Knee", "Gnome"], decoys: [] },
      { title: "Birds", words: ["Robin", "Finch", "Lark"], decoys: ["Wren", "Flamingo"] },
      { title: "Lawn ornaments", words: ["Flamingo", "Sundial", "Fountain"], decoys: ["Gnome"] },
      { title: "___ cap", words: ["Night", "Ice", "Bottle"], decoys: ["Knee"] },
    ],
  },
  {
    groups: [
      { title: "“Clue” suspects", words: ["Plum", "Mustard", "Scarlet"], decoys: ["Peach"] },
      { title: "In Mario games", words: ["Peach", "Toad", "Yoshi"], decoys: [] },
      { title: "Colors", words: ["Teal", "Maroon", "Beige"], decoys: ["Plum", "Mustard", "Scarlet", "Peach"] },
      { title: "___ stool", words: ["Bar", "Foot", "Step"], decoys: ["Toad"] },
    ],
  },
  {
    groups: [
      { title: "French ___", words: ["Press", "Toast", "Braid"], decoys: [] },
      { title: "Exercises", words: ["Squat", "Lunge", "Plank"], decoys: ["Press"] },
      { title: "Done for", words: ["Sunk", "Cooked", "Finished"], decoys: ["Toast"] },
      { title: "Hairstyles", words: ["Bun", "Perm", "Mullet"], decoys: ["Braid"] },
    ],
  },
  {
    groups: [
      { title: "Snow White's dwarfs", words: ["Doc", "Happy", "Sleepy"], decoys: [] },
      { title: "File types", words: ["PDF", "GIF", "ZIP"], decoys: ["Doc"] },
      { title: "___ hour", words: ["Rush", "Zero", "Half"], decoys: ["Happy"] },
      { title: "Nothing", words: ["Nada", "Zilch", "Nil"], decoys: ["Zero", "ZIP"] },
    ],
  },
  {
    groups: [
      { title: "Silent B", words: ["Limb", "Comb", "Thumb"], decoys: [] },
      { title: "Parts of a tree", words: ["Twig", "Trunk", "Bark"], decoys: ["Limb", "Leaf"] },
      { title: "Flip through", words: ["Leaf", "Skim", "Browse"], decoys: ["Thumb", "Comb", "Sift"] },
      { title: "Search thoroughly", words: ["Scour", "Sift", "Ransack"], decoys: ["Comb"] },
    ],
  },
  {
    groups: [
      { title: "Units of measure", words: ["Yard", "Pound", "Cup"], decoys: [] },
      { title: "___ cake", words: ["Pan", "Cheese", "Short"], decoys: ["Pound", "Cup"] },
      { title: "___ stick", words: ["Pogo", "Chop", "Lip"], decoys: ["Yard", "Match", "Cheese", "Short"] },
      { title: "___ book", words: ["Match", "Scrap", "Note"], decoys: ["Yard"] },
    ],
  },
  {
    groups: [
      { title: "Early NASA programs", words: ["Mercury", "Gemini", "Apollo"], decoys: [] },
      { title: "Start with a pronoun", words: ["Hermes", "Itch", "Youth"], decoys: ["Mercury"] },
      { title: "Greek gods", words: ["Zeus", "Hades", "Poseidon"], decoys: ["Apollo", "Hermes"] },
      { title: "Strong desire", words: ["Urge", "Hunger", "Thirst"], decoys: ["Itch"] },
    ],
  },
  {
    groups: [
      { title: "Touchscreen actions", words: ["Pinch", "Swipe", "Zoom"], decoys: [] },
      { title: "A small amount", words: ["Dash", "Hint", "Splash"], decoys: ["Pinch"] },
      { title: "Steal", words: ["Lift", "Loot", "Pocket"], decoys: ["Pinch", "Swipe"] },
      { title: "Move fast", words: ["Bolt", "Dart", "Sprint"], decoys: ["Dash", "Zoom"] },
    ],
  },
  {
    groups: [
      { title: "Rice Krispies trio", words: ["Snap", "Crackle", "Pop"], decoys: [] },
      { title: "Palindromes", words: ["Noon", "Dad", "Gag"], decoys: ["Pop"] },
      { title: "Something easy", words: ["Breeze", "Cinch", "Picnic"], decoys: ["Snap"] },
      { title: "___ joke", words: ["Inside", "Practical", "Running"], decoys: ["Dad", "Gag"] },
    ],
  },
  {
    groups: [
      { title: "Fonts", words: ["Times", "Courier", "Impact"], decoys: [] },
      { title: "Newspaper names", words: ["Herald", "Gazette", "Tribune"], decoys: ["Times", "Courier"] },
      { title: "Math answers", words: ["Sum", "Product", "Quotient"], decoys: ["Times"] },
      { title: "Consequence", words: ["Effect", "Upshot", "Fallout"], decoys: ["Impact", "Product"] },
    ],
  },
  {
    groups: [
      { title: "Said two ways", words: ["Tear", "Wind", "Desert"], decoys: [] },
      { title: "Wrap around", words: ["Coil", "Twist", "Twine"], decoys: ["Wind"] },
      { title: "Damage, as jeans", words: ["Rip", "Shred", "Split"], decoys: ["Tear"] },
      { title: "Abandon", words: ["Leave", "Ditch", "Jilt"], decoys: ["Desert", "Split"] },
    ],
  },
  {
    groups: [
      { title: "Wishes in Oz", words: ["Brain", "Heart", "Courage"], decoys: [] },
      { title: "Organs", words: ["Liver", "Kidney", "Lung"], decoys: ["Brain", "Heart", "Stomach", "Spine"] },
      { title: "Guts", words: ["Mettle", "Grit", "Spine"], decoys: ["Courage", "Heart", "Stomach"] },
      { title: "Put up with", words: ["Stomach", "Bear", "Stand"], decoys: [] },
    ],
  },
  {
    groups: [
      { title: "Jump", words: ["Hop", "Bound", "Skip"], decoys: ["Leap", "Vault", "Spring"] },
      { title: "___ year", words: ["Leap", "Light", "School"], decoys: [] },
      { title: "___ break", words: ["Spring", "Coffee", "Lucky"], decoys: ["School"] },
      { title: "In a bank", words: ["Vault", "Teller", "ATM"], decoys: [] },
    ],
  },
  {
    groups: [
      { title: "Start with a vehicle", words: ["Carpet", "Vanish", "Cabin"], decoys: [] },
      { title: "Magic ___", words: ["Wand", "Marker", "Kingdom"], decoys: ["Carpet", "Castle"] },
      { title: "Dwellings", words: ["Castle", "Cottage", "Chalet"], decoys: ["Cabin"] },
      { title: "Disappear", words: ["Fade", "Dissolve", "Melt"], decoys: ["Vanish"] },
    ],
  },
  {
    groups: [
      { title: "All Roman numerals", words: ["Livid", "Mimic", "Civil"], decoys: [] },
      { title: "Angry", words: ["Cross", "Irate", "Fuming"], decoys: ["Livid"] },
      { title: "Copy", words: ["Ape", "Mirror", "Clone"], decoys: ["Mimic"] },
      { title: "___ war", words: ["Price", "Trade", "Bidding"], decoys: ["Civil", "Clone"] },
    ],
  },
  {
    groups: [
      { title: "Rhyme with numbers", words: ["Hive", "Heaven", "Door"], decoys: [] },
      { title: "Have cells", words: ["Prison", "Battery", "Skin"], decoys: ["Hive"] },
      { title: "Idyllic places", words: ["Eden", "Camelot", "Elysium"], decoys: ["Heaven", "Nirvana", "Oasis"] },
      { title: "Rock bands", words: ["Nirvana", "Oasis", "Journey"], decoys: [] },
    ],
  },
];

// Waiting for approval. The game never uses these.
export const GROUP_DRAFTS = [
];
