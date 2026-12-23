export const BATCH_3 = [
  {
    on: "2027-01-01",
    text: "Resolution time. Name something you’d find in a gym.",
    tiers: [
      ["treadmill", "dumbbells", "weights", "mirror", "exercise bike"],
      [
        "barbell", "bench", "kettlebell", "yoga mat", "elliptical", "rowing machine", "towel", "water bottle", "locker",
        "personal trainer", "pull-up bar", "medicine ball", "squat rack", "jump rope", "resistance bands", "stair climber",
        "punching bag", "tv", "shower", "sauna", "people",
      ],
      [
        "battle ropes", "foam roller", "plyo box", "leg press", "lat pulldown", "cable machine", "smith machine", "weight belt",
        "chalk", "weight plates", "exercise ball", "ab roller", "hex bar", "sled", "leg extension", "leg curl", "bosu ball",
        "trx", "fan", "protein shake", "headphones", "vending machine", "scale", "gloves", "collars", "spray bottle", "sandbag",
        "wrist wraps", "dip bars", "rings", "preacher curl", "chest press", "pool", "front desk", "speakers", "clock",
        "hip thrust machine", "membership card", "climbing rope", "basketball hoop", "water fountain", "pec deck", "agility ladder",
      ],
      ["hack squat"], // the angled squat machine
    ],
    aliases: {
      dumbbell: "dumbbells", dumbell: "dumbbells", dumbells: "dumbbells", weight: "weights", mirrors: "mirror", bike: "exercise bike", "spin bike": "exercise bike", "stationary bike": "exercise bike",
      "bench press": "bench", "weight bench": "bench", kettlebells: "kettlebell", mat: "yoga mat", mats: "yoga mat", rower: "rowing machine", towels: "towel", lockers: "locker", trainer: "personal trainer",
      "pull-up bars": "pull-up bar", "chin-up bar": "pull-up bar", "medicine balls": "medicine ball", "skipping rope": "jump rope", "resistance band": "resistance bands", bands: "resistance bands", stairmaster: "stair climber",
      "stair master": "stair climber", "heavy bag": "punching bag", television: "tv", tvs: "tv", showers: "shower", "battle rope": "battle ropes", "swiss ball": "exercise ball", "yoga ball": "exercise ball", "stability ball": "exercise ball",
      "ab wheel": "ab roller", "trap bar": "hex bar", plates: "weight plates", earbuds: "headphones", "swimming pool": "pool", rope: "climbing rope", "hack squat machine": "hack squat", clips: "collars", belt: "weight belt", "leg press machine": "leg press",
    },
  },
  {
    text: "Name something with a zipper.",
    tiers: [
      ["jacket", "jeans", "pants", "backpack"],
      [
        "purse", "tent", "sleeping bag", "suitcase", "hoodie", "dress", "boots", "wallet", "pencil case", "skirt", "pillow",
        "coat", "shorts", "bag", "sweater", "luggage", "lunch box",
      ],
      [
        "wetsuit", "onesie", "garment bag", "cushion", "guitar case", "fanny pack", "duvet cover", "beanbag chair",
        "ziploc bag", "mascot costume", "cd case", "snowsuit", "body bag", "jumpsuit", "ski pants", "gloves", "coin purse",
        "diaper bag", "golf bag", "laptop case", "makeup bag", "couch", "mattress cover", "vest", "romper", "leather jacket",
        "tracksuit", "overalls", "duffel bag", "toiletry bag", "bra", "leotard", "wedding dress", "first aid kit", "cooler",
        "tie", "pajamas", "stuffed animal", "hazmat suit", "camera bag", "swimsuit", "raincoat", "binder", "sweatpants", "gym bag",
      ],
      ["spacesuit"],
    ],
    aliases: {
      trousers: "pants", handbag: "purse", pocketbook: "purse", rucksack: "backpack", bookbag: "backpack", boot: "boots", jean: "jeans", sweatshirt: "hoodie", hoody: "hoodie", bags: "bag", jackets: "jacket",
      "bum bag": "fanny pack", "belt bag": "fanny pack", "bean bag": "beanbag chair", beanbag: "beanbag chair", "bean bag chair": "beanbag chair", "ziplock bag": "ziploc bag", ziploc: "ziploc bag", ziplock: "ziploc bag", sofa: "couch", "sofa cushion": "cushion", "couch cushion": "cushion",
      pillowcase: "pillow", "pillow case": "pillow", "laptop bag": "laptop case", "cosmetic bag": "makeup bag", glove: "gloves", duffel: "duffel bag", "duffle bag": "duffel bag", lunchbox: "lunch box", "lunch bag": "lunch box", "pencil pouch": "pencil case",
      "space suit": "spacesuit", "winter coat": "coat", fleece: "jacket", costume: "mascot costume", pyjamas: "pajamas", footies: "onesie", "wet suit": "wetsuit", "puffer jacket": "jacket",
    },
  },
  {
    text: "Name a card game.",
    tiers: [
      ["poker", "uno", "go fish", "solitaire", "blackjack", "war"],
      [
        "old maid", "crazy eights", "hearts", "spades", "rummy", "gin rummy", "bridge", "euchre", "cribbage", "speed",
        "snap", "slapjack", "bs", "phase 10", "skip-bo", "spoons", "magic the gathering", "pokémon", "exploding kittens",
        "cards against humanity", "apples to apples",
      ],
      [
        "canasta", "pinochle", "whist", "baccarat", "pitch", "egyptian ratscrew", "nerts", "palace", "president", "durak",
        "scopa", "briscola", "skat", "oh hell", "five hundred", "tonk", "pai gow", "cassino", "beggar-my-neighbour", "golf",
        "garbage", "james bond", "kemps", "mao", "sevens", "pit", "set", "dutch blitz", "spider solitaire", "freecell",
        "klondike", "yu-gi-oh", "rook", "belote", "michigan rummy", "faro", "piquet", "écarté", "big two", "tien len",
        "mille bornes", "sheepshead", "jass", "hand and foot", "kings", "spit", "monopoly deal", "sushi go", "the mind", "memory",
        "concentration", "love letter", "red dog", "bourré", "tarot", "tripoley", "flip 7",
      ],
      ["bezique"], // Winston Churchill's favorite
    ],
    aliases: {
      "texas hold'em": "poker", "texas holdem": "poker", "holdem": "poker", "21": "blackjack", "twenty-one": "blackjack", patience: "solitaire", bullshit: "bs", cheat: "bs", "i doubt it": "bs", magic: "magic the gathering", mtg: "magic the gathering",
      gin: "gin rummy", "crazy 8s": "crazy eights", "crazy 8": "crazy eights", ers: "egyptian ratscrew", "egyptian rat screw": "egyptian ratscrew", nertz: "nerts", "500": "five hundred", casino: "cassino", trash: "garbage", "phase ten": "phase 10",
      "king's cup": "kings", bouree: "bourré", yugioh: "yu-gi-oh", "pokemon cards": "pokémon", "contract bridge": "bridge", skipbo: "skip-bo", "fan tan": "sevens", skitgubbe: "durak",
    },
  },
  {
    text: "Name something that has teeth but isn’t alive.",
    tiers: [
      ["comb", "saw", "zipper"],
      ["gear", "rake", "key", "jack-o’-lantern", "dentures", "chainsaw", "skeleton", "fork", "vampire", "knife", "zombie", "skull"],
      [
        "bear trap", "hair clip", "staple remover", "pinking shears", "sprocket", "excavator", "plow", "nutcracker",
        "hacksaw", "tiller", "circular saw", "crampons", "timing belt", "zip tie", "pliers", "alligator clip", "fossil", "doll",
        "wind-up teeth", "tape dispenser", "trowel", "razor", "harrow", "paper shredder", "statue", "puppet", "mask", "mascot",
        "hair clippers", "wrench", "ratchet", "dragon", "stuffed animal", "snowman", "emoji", "cheese grater", "clock", "bicycle chain",
        "tooth fairy", "dental model", "meat tenderizer", "taxidermy", "robot", "gargoyle", "vise",
      ],
      ["music box"], // its metal comb plucks the notes
    ],
    aliases: {
      combs: "comb", hairbrush: "comb", "hand saw": "saw", handsaw: "saw", zip: "zipper", gears: "gear", cog: "gear", cogs: "gear", cogwheel: "gear", keys: "key", pumpkin: "jack-o’-lantern", "carved pumpkin": "jack-o’-lantern", "false teeth": "dentures",
      "fake teeth": "dentures", "chain saw": "chainsaw", "claw clip": "hair clip", "bread knife": "knife", "serrated knife": "knife", "steak knife": "knife", digger: "excavator", backhoe: "excavator", rototiller: "tiller", plough: "plow", "table saw": "circular saw",
      "dinosaur fossil": "fossil", "dinosaur skeleton": "fossil", "chattering teeth": "wind-up teeth", crampon: "crampons", shaver: "razor", shredder: "paper shredder", clippers: "hair clippers", trap: "bear trap", "cable tie": "zip tie",
    },
  },
  {
    text: "Name a word that starts with “sun.”",
    tiers: [
      ["sunday", "sunshine", "sunset", "sunflower", "sunglasses", "sunscreen", "sunrise", "sunny"],
      ["sunlight", "sunburn", "suntan", "sunroof", "sundae", "sundress", "sunblock", "sundial", "sunbathe", "sunbeam", "sundown", "sunk", "sung"],
      [
        "sunfish", "sunspot", "sunstroke", "sunroom", "sunlamp", "sunlit", "sunhat", "sundew", "sunbird", "sunstone", "sunup",
        "sunless", "sunray", "sunbaked", "sunbed", "sundeck", "sundries", "sundry", "sunken", "sunder", "sunblind", "sunbather",
        "sunbonnet", "sunburst", "sunshade", "sunward", "sunchoke", "sunseeker", "sunrays", "sunbathing", "sundowner", "sunburnt",
        "sunni", "sunflowers", "sunsets", "sunbeams",
      ],
      ["sundog"], // a bright patch of light beside the sun
    ],
    aliases: { "sun dog": "sundog", sunburned: "sunburnt", "sun hat": "sunhat", "sun screen": "sunscreen", "sun glasses": "sunglasses", "sun dress": "sundress", "sun roof": "sunroof", "sun fish": "sunfish", "sun spot": "sunspot", "sun bed": "sunbed", sundogs: "sundog", "sun burn": "sunburn" },
  },
  {
    text: "Name a type of hat.",
    optional: "hat",
    tiers: [
      ["baseball cap", "beanie", "cowboy hat", "top hat"],
      [
        "fedora", "beret", "sun hat", "bucket hat", "visor", "hard hat", "helmet", "party hat", "santa hat", "chef's hat",
        "sombrero", "bowler hat", "bonnet", "snapback", "trucker hat", "straw hat", "witch hat",
      ],
      [
        "ushanka", "pith helmet", "tricorne", "deerstalker", "fez", "boater", "newsboy cap", "flat cap", "trilby", "panama hat",
        "pork pie hat", "cloche", "turban", "fascinator", "pillbox hat", "balaclava", "sou'wester", "mitre", "mortarboard",
        "tam o'shanter", "jester hat", "wizard hat", "bobble hat", "coonskin cap", "bearskin", "shako", "kepi", "toque", "kufi",
        "yarmulke", "swim cap", "shower cap", "sailor hat", "captain's hat", "nightcap", "propeller hat", "durag", "homburg", "gat",
        "crown", "headband", "bandana", "pirate hat", "dunce cap", "fishing hat", "safari hat", "ascot cap", "taqiyah", "earflap hat",
      ],
      ["bicorne"], // Napoleon's sideways one
    ],
    aliases: {
      cap: "baseball cap", "ball cap": "baseball cap", stetson: "cowboy hat", "ten-gallon": "cowboy hat", "winter hat": "beanie", "knit hat": "beanie", "wool hat": "beanie", sunhat: "sun hat", "construction hat": "hard hat", "bike helmet": "helmet", "birthday hat": "party hat",
      "christmas hat": "santa hat", derby: "bowler hat", trapper: "earflap hat", "trapper hat": "earflap hat", tricorn: "tricorne", "sherlock holmes hat": "deerstalker", newsboy: "newsboy cap", "pork pie": "pork pie hat", miter: "mitre", "graduation cap": "mortarboard",
      "pom pom hat": "bobble hat", kippah: "yarmulke", skullcap: "yarmulke", "swimming cap": "swim cap", "do-rag": "durag", tuque: "beanie", bicorn: "bicorne", "napoleon hat": "bicorne", bowler: "bowler hat", chefs: "chef's hat", tam: "tam o'shanter", "russian hat": "ushanka",
    },
  },
  {
    text: "Name a US state that ends in A.",
    tiers: [
      ["california", "florida", "alaska", "arizona", "georgia"],
      ["alabama", "pennsylvania", "virginia", "louisiana", "nevada", "minnesota", "oklahoma", "north carolina", "south carolina"],
      ["indiana", "montana", "nebraska", "iowa", "west virginia", "south dakota"],
      ["north dakota"],
    ],
    aliases: { cali: "california" },
  },
  {
    text: "Name a herb or spice.",
    tiers: [
      ["cinnamon", "pepper", "basil", "oregano", "garlic", "salt"],
      [
        "paprika", "cumin", "parsley", "thyme", "rosemary", "cilantro", "ginger", "nutmeg", "chili powder", "turmeric",
        "mint", "sage", "vanilla", "cloves", "bay leaf", "dill", "cayenne", "curry powder",
      ],
      [
        "cardamom", "saffron", "star anise", "allspice", "fennel", "tarragon", "marjoram", "chives", "mustard", "fenugreek",
        "sumac", "za'atar", "garam masala", "lemongrass", "lavender", "caraway", "juniper", "celery seed", "poppy seed",
        "sesame", "asafoetida", "mace", "sichuan pepper", "galangal", "five-spice", "herbes de provence", "epazote", "annatto",
        "lemon balm", "chervil", "sorrel", "white pepper", "onion powder", "horseradish", "licorice", "nigella", "savory",
        "lovage", "curry leaf", "amchur", "makrut lime", "chamomile", "red pepper flakes", "anise", "pumpkin spice", "borage", "hyssop", "catnip",
      ],
      ["grains of paradise"], // a peppery West African seed
    ],
    aliases: {
      "black pepper": "pepper", "garlic powder": "garlic", "sea salt": "salt", "smoked paprika": "paprika", coriander: "cilantro", chili: "chili powder", chilli: "chili powder", "chilli powder": "chili powder", clove: "cloves", bay: "bay leaf", "bay leaves": "bay leaf",
      "cayenne pepper": "cayenne", curry: "curry powder", chive: "chives", zaatar: "za'atar", "chinese five spice": "five-spice", "szechuan pepper": "sichuan pepper", "sichuan peppercorn": "sichuan pepper", "chili flakes": "red pepper flakes", peppermint: "mint",
      spearmint: "mint", "celery salt": "celery seed", "sesame seed": "sesame", "sesame seeds": "sesame", "poppy seeds": "poppy seed", asafetida: "asafoetida", hing: "asafoetida", achiote: "annatto", "kaffir lime": "makrut lime", "melegueta pepper": "grains of paradise", "alligator pepper": "grains of paradise",
      cardamon: "cardamom", tumeric: "turmeric", "peppercorn": "pepper", "peppercorns": "pepper", "mustard seed": "mustard", "nutmeg powder": "nutmeg",
    },
  },
  {
    text: "Name a type of cloud.",
    optional: "cloud",
    tiers: [
      ["cumulus", "cirrus", "stratus", "rain cloud"],
      ["cumulonimbus", "nimbus", "storm cloud", "fog", "nimbostratus", "stratocumulus", "mushroom cloud", "funnel cloud", "contrail", "dust cloud"],
      [
        "altocumulus", "altostratus", "cirrostratus", "cirrocumulus", "lenticular", "mammatus", "shelf cloud", "wall cloud",
        "arcus", "roll cloud", "asperitas", "pileus", "kelvin-helmholtz", "pyrocumulus", "banner cloud", "nacreous", "orographic",
        "castellanus", "undulatus", "scud", "ash cloud", "mist", "snow cloud", "oort cloud", "fallstreak hole", "interstellar cloud",
      ],
      ["noctilucent"], // the highest of all, glowing after sunset
    ],
    aliases: {
      thundercloud: "storm cloud", thunderhead: "storm cloud", "thunder cloud": "storm cloud", raincloud: "rain cloud", chemtrail: "contrail", mammatocumulus: "mammatus", "tornado cloud": "funnel cloud", "volcanic ash cloud": "ash cloud", "volcanic cloud": "ash cloud",
      cumulous: "cumulus", "polar stratospheric": "nacreous", "ufo cloud": "lenticular", lenticularis: "lenticular", "night-shining": "noctilucent",
    },
  },
  {
    text: "Name a word for a group of animals.",
    tiers: [
      ["herd", "pack", "flock", "pride", "school"],
      ["swarm", "colony", "litter", "gaggle", "pod", "murder", "hive", "brood", "army", "nest", "team", "gang", "family", "group", "den"],
      [
        "parliament", "tower", "crash", "dazzle", "conspiracy", "unkindness", "ambush", "bloat", "bask", "sleuth", "skulk",
        "romp", "prickle", "leap", "troop", "shrewdness", "cackle", "clowder", "kindle", "mob", "charm", "wake", "convocation",
        "cete", "barrel", "flamboyance", "ostentation", "muster", "rafter", "covey", "pandemonium", "tiding", "waddle", "shiver",
        "fever", "smack", "bale", "knot", "drove", "sounder", "string", "caravan", "clutter", "cloud", "quiver", "rookery",
        "raft", "huddle", "parade", "memory", "gam", "business", "sloth", "cluster", "warren", "fluffle", "bevy", "wisdom",
        "flight", "band", "kettle", "yoke", "clutch", "shoal", "zeal", "streak", "coalition", "plague",
      ],
      ["exaltation"], // of larks
    ],
    aliases: { herds: "herd", packs: "pack", flocks: "flock", "exaltation of larks": "exaltation", "murder of crows": "murder", "gaggle of geese": "gaggle", "parliament of owls": "parliament", "pride of lions": "pride", "school of fish": "school", "pod of whales": "pod" },
  },
];
