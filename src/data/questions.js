import { BATCH_3 } from "./batches/batch-3.js";
import { BATCH_4 } from "./batches/batch-4.js";
import { BATCH_5 } from "./batches/batch-5.js";
import { BATCH_6 } from "./batches/batch-6.js";
import { BATCH_7 } from "./batches/batch-7.js";
import { BATCH_8 } from "./batches/batch-8.js";
import { BATCH_9 } from "./batches/batch-9.js";

// The question queue. Each day takes the next three that have no date, in this order,
// and starts again from the top when they run out. So keep adding to the end.
//
// A question with on: "2026-12-24" is saved for that date and plays as the last question.
//
// tiers: [common, rare, very rare, universal]. Exactly one universal answer each.
// aliases: other ways to type an answer, pointing at the one in the tiers.
// optional: a word players can add or leave out, such as "blue" in "navy blue".
// Capitals, accents, hyphens, apostrophes and a leading "the", "a" or "an" never matter when matching.
//
// Run `npm run schedule` after editing: it checks the lists and prints the calendar.
const FIRST_BATCHES = [
  {
    text: "Name a country in South America.",
    tiers: [
      ["brazil", "argentina", "colombia", "peru"],
      ["chile", "ecuador", "venezuela", "bolivia"],
      ["uruguay", "paraguay", "guyana"],
      ["suriname"],
    ],
  },
  {
    text: "Name a sport played with a racket or paddle.",
    tiers: [
      ["tennis", "badminton", "table tennis"],
      ["squash", "pickleball", "racquetball", "padel", "paddle tennis", "paddleball"],
      [
        "real tennis", "platform tennis", "beach tennis", "soft tennis", "rackets", "crossminton",
        "frontenis", "frescobol", "matkot", "battledore", "basque pelota", "canoe polo",
      ],
      ["racketlon"],
    ],
    aliases: {
      "ping pong": "table tennis", pingpong: "table tennis", racketball: "racquetball",
      "court tennis": "real tennis", "royal tennis": "real tennis", racquets: "rackets",
      speedminton: "crossminton", pelota: "basque pelota", "kayak polo": "canoe polo",
      "battledore and shuttlecock": "battledore",
    },
  },
  {
    // Dwarf planets and planets round other stars count too.
    text: "Name a planet, moon or star.",
    tiers: [
      ["earth", "mars", "moon", "sun", "jupiter", "saturn", "venus", "mercury", "neptune", "uranus", "pluto"],
      [
        "polaris", "sirius", "betelgeuse", "alpha centauri", "proxima centauri", "rigel", "vega", "antares",
        "arcturus", "aldebaran", "altair", "deneb", "castor", "pollux", "europa", "titan", "io", "ganymede",
        "callisto", "enceladus", "triton", "phobos", "deimos", "charon", "ceres", "eris",
      ],
      [
        "spica", "regulus", "canopus", "capella", "procyon", "bellatrix", "makemake", "haumea", "sedna",
        "quaoar", "gonggong", "achernar", "fomalhaut", "mira", "algol", "alnitak", "alnilam", "mintaka",
        "saiph", "mizar", "alcor", "dubhe", "merak", "phecda", "megrez", "alioth", "alkaid", "kochab",
        "hadar", "shaula", "elnath", "alhena", "mirfak", "alpheratz", "mirach", "almach", "hamal", "menkar",
        "diphda", "ankaa", "avior", "denebola", "algieba", "alphard", "sadr", "albireo", "markab", "scheat",
        "enif", "nunki", "eltanin", "rasalhague", "vindemiatrix", "zubenelgenubi", "zubeneschamali",
        "barnard's star", "wolf 359", "tau ceti", "epsilon eridani", "trappist-1", "uy scuti",
        "vy canis majoris", "proxima b", "51 pegasi b", "kepler-22b", "kepler-186f",
        "mimas", "rhea", "iapetus", "dione", "tethys", "hyperion", "phoebe", "titania", "oberon", "miranda",
        "ariel", "umbriel", "amalthea", "himalia", "thebe", "metis", "adrastea", "elara", "leda", "carme",
        "ananke", "pasiphae", "sinope", "lysithea", "janus", "epimetheus", "pandora", "prometheus", "pan",
        "atlas", "daphnis", "helene", "telesto", "calypso", "puck", "caliban", "sycorax", "portia",
        "cordelia", "ophelia", "bianca", "cressida", "desdemona", "juliet", "rosalind", "belinda", "nereid",
        "proteus", "larissa", "naiad", "thalassa", "despina", "galatea", "nix", "hydra", "kerberos", "styx",
        "dysnomia",
      ],
      ["thuban"], // the pole star when the pyramids were built
    ],
    aliases: { "north star": "polaris", "pole star": "polaris", "dog star": "sirius", luna: "moon", sol: "sun" },
  },

  // Batch 1
  {
    on: "2026-12-24",
    text: "Name a gift from “The Twelve Days of Christmas.”",
    tiers: [
      ["partridge", "golden rings", "turtle doves"],
      ["french hens", "calling birds", "swans", "drummers"],
      ["geese", "lords", "ladies", "pipers"],
      ["maids"],
    ],
    aliases: {
      "partridge in a pear tree": "partridge", "a partridge in a pear tree": "partridge", "pear tree": "partridge",
      "gold rings": "golden rings", rings: "golden rings", "five golden rings": "golden rings", "5 golden rings": "golden rings", "five gold rings": "golden rings",
      doves: "turtle doves", "two turtle doves": "turtle doves", "2 turtle doves": "turtle doves",
      hens: "french hens", "three french hens": "french hens", "3 french hens": "french hens",
      "colly birds": "calling birds", "four calling birds": "calling birds", "4 calling birds": "calling birds",
      "swans a-swimming": "swans", "swans swimming": "swans", "seven swans a-swimming": "swans",
      "drummers drumming": "drummers", "twelve drummers drumming": "drummers",
      "geese a-laying": "geese", "geese laying": "geese", "six geese a-laying": "geese",
      "lords a-leaping": "lords", "lords leaping": "lords", "ten lords a-leaping": "lords",
      "ladies dancing": "ladies", "nine ladies dancing": "ladies",
      "pipers piping": "pipers", "eleven pipers piping": "pipers",
      "maids a-milking": "maids", "maids milking": "maids", milkmaids: "maids", "eight maids a-milking": "maids",
    },
  },
  {
    on: "2026-12-31",
    text: "Name something you’d see at a New Year’s Eve party.",
    tiers: [
      ["champagne", "fireworks", "confetti", "balloons", "people"],
      [
        "party hats", "noisemakers", "disco ball", "streamers", "sparklers", "kiss", "countdown", "ball drop",
        "music", "food", "clock", "glitter", "party glasses", "dancing", "beer", "wine", "tv",
      ],
      [
        "tiara", "sequins", "punch", "cocktails", "photo booth", "top hat", "glow sticks", "karaoke", "cork", "banner", "dj",
        "champagne tower", "cheese board", "black-eyed peas", "bow tie", "party poppers", "bubbles", "candles",
        "party dress", "tuxedo", "toast", "resolutions", "playlist", "ice bucket", "sash", "selfie",
      ],
      ["grapes"], // eating 12 at midnight is a Spanish tradition
    ],
    aliases: {
      balloon: "balloons", "party hat": "party hats", hats: "party hats", noisemaker: "noisemakers", "noise makers": "noisemakers",
      "party horns": "noisemakers", "party blowers": "noisemakers", sparkler: "sparklers", kissing: "kiss", dance: "dancing",
      "new year's glasses": "party glasses", glasses: "party glasses", television: "tv", snacks: "food", tiaras: "tiara",
      cocktail: "cocktails", "party popper": "party poppers", poppers: "party poppers", tux: "tuxedo", friends: "people",
      "twelve grapes": "grapes", "12 grapes": "grapes", cheese: "cheese board", photobooth: "photo booth", "glow stick": "glow sticks",
    },
  },
  {
    text: "Name a country the equator crosses, on land or at sea.",
    tiers: [
      ["brazil", "ecuador", "kenya"],
      ["indonesia", "colombia", "uganda", "democratic republic of the congo"],
      ["somalia", "gabon", "republic of the congo", "maldives", "são tomé and príncipe"],
      ["kiribati"],
    ],
    aliases: {
      drc: "democratic republic of the congo", "dr congo": "democratic republic of the congo", "democratic republic of congo": "democratic republic of the congo",
      congo: "republic of the congo", "republic of congo": "republic of the congo", "congo brazzaville": "republic of the congo",
      "sao tome": "são tomé and príncipe",
    },
  },
  {
    text: "Name something that spins.",
    tiers: [
      ["top", "wheel", "earth", "fan", "fidget spinner"],
      [
        "record", "washing machine", "merry-go-round", "globe", "tornado", "ballerina", "yo-yo", "dreidel",
        "windmill", "helicopter blades", "cd", "figure skater", "basketball", "coin", "drill", "blender",
        "roulette wheel", "propeller", "planet", "dryer", "ferris wheel",
      ],
      [
        "gyroscope", "turbine", "centrifuge", "lathe", "pottery wheel", "spindle", "lazy susan", "weather vane",
        "hard drive", "disco ball", "rotisserie", "salad spinner", "cement mixer", "baton", "whirlpool", "galaxy",
        "black hole", "electron", "pinwheel", "hurricane", "bobbin", "cassette", "microwave plate", "breakdancer",
        "satellite", "maple seed", "flywheel", "beyblade", "bowling ball", "bullet", "frisbee", "revolving door",
        "spinning wheel", "teacups", "gear", "office chair", "moon", "sun",
      ],
      ["pulsar"], // a dead star that can spin hundreds of times a second
    ],
    aliases: {
      "spinning top": "top", wheels: "wheel", tire: "wheel", world: "earth", "ceiling fan": "fan", vinyl: "record", "record player": "record", turntable: "record",
      carousel: "merry-go-round", yoyo: "yo-yo", helicopter: "helicopter blades", dvd: "cd", "ice skater": "figure skater", "tumble dryer": "dryer",
      ball: "basketball", "potter's wheel": "pottery wheel", weathervane: "weather vane", planets: "planet", gears: "gear", chair: "office chair", "swivel chair": "office chair",
      "concrete mixer": "cement mixer", "tea cups": "teacups", microwave: "microwave plate",
    },
  },
  {
    text: "Name a bone in the human body.",
    tiers: [
      ["skull", "rib", "femur", "spine"],
      [
        "tibia", "fibula", "humerus", "pelvis", "mandible", "patella", "clavicle", "scapula", "radius", "ulna",
        "sternum", "coccyx", "vertebra",
      ],
      [
        "sacrum", "metacarpal", "metatarsal", "phalanges", "carpal", "tarsal", "calcaneus", "talus", "navicular",
        "cuboid", "cuneiform", "scaphoid", "lunate", "triquetrum", "pisiform", "trapezium", "trapezoid", "capitate",
        "hamate", "maxilla", "zygomatic", "nasal", "lacrimal", "vomer", "palatine", "ethmoid", "sphenoid", "frontal",
        "parietal", "occipital", "temporal", "stapes", "incus", "malleus", "atlas", "axis", "ilium", "ischium", "pubis",
      ],
      ["hyoid"], // in the throat, and joined to no other bone
    ],
    aliases: {
      cranium: "skull", ribs: "rib", "rib cage": "rib", ribcage: "rib", "thigh bone": "femur", thighbone: "femur", backbone: "spine", "shin bone": "tibia", shinbone: "tibia",
      shin: "tibia", "jaw bone": "mandible", jawbone: "mandible", jaw: "mandible", kneecap: "patella", "knee cap": "patella", collarbone: "clavicle",
      "collar bone": "clavicle", "shoulder blade": "scapula", "breast bone": "sternum", breastbone: "sternum", tailbone: "coccyx", "tail bone": "coccyx",
      vertebrae: "vertebra", metacarpals: "metacarpal", metatarsals: "metatarsal", phalanx: "phalanges", carpals: "carpal", tarsals: "tarsal",
      "heel bone": "calcaneus", heel: "calcaneus", cheekbone: "zygomatic", stirrup: "stapes", anvil: "incus", hammer: "malleus",
      "hip bone": "pelvis", hip: "pelvis", "funny bone": "humerus",
    },
  },
  {
    text: "Name a play by Shakespeare.",
    tiers: [
      ["romeo and juliet", "hamlet", "macbeth"],
      [
        "othello", "king lear", "a midsummer night's dream", "julius caesar", "tempest", "much ado about nothing",
        "twelfth night", "merchant of venice", "taming of the shrew",
      ],
      [
        "richard iii", "richard ii", "henry iv", "henry v", "henry vi", "henry viii", "as you like it",
        "antony and cleopatra", "measure for measure", "all's well that ends well", "comedy of errors", "coriolanus",
        "titus andronicus", "troilus and cressida", "two gentlemen of verona", "merry wives of windsor",
        "love's labour's lost", "winter's tale", "pericles", "timon of athens", "king john", "two noble kinsmen",
      ],
      ["cymbeline"],
    ],
    aliases: {
      "romeo & juliet": "romeo and juliet", lear: "king lear", "midsummer night's dream": "a midsummer night's dream", "a midsummer nights dream": "a midsummer night's dream",
      "much ado": "much ado about nothing", "richard 3": "richard iii", "richard 2": "richard ii", "henry 4": "henry iv", "henry 5": "henry v",
      "henry 6": "henry vi", "henry 8": "henry viii", "henry iv part 1": "henry iv", "henry iv part 2": "henry iv", "henry vi part 1": "henry vi",
      "henry vi part 2": "henry vi", "henry vi part 3": "henry vi", "love's labor's lost": "love's labour's lost", "the scottish play": "macbeth", "scottish play": "macbeth",
      "anthony and cleopatra": "antony and cleopatra",
    },
  },
  {
    text: "Name a pasta shape.",
    tiers: [
      ["spaghetti", "penne", "macaroni"],
      [
        "rigatoni", "linguine", "fettuccine", "farfalle", "ravioli", "lasagna", "angel hair", "rotini", "fusilli",
        "shells", "ziti", "tortellini", "orzo",
      ],
      [
        "tagliatelle", "pappardelle", "bucatini", "cavatappi", "orecchiette", "gemelli", "campanelle", "ditalini",
        "manicotti", "cannelloni", "agnolotti", "tortelloni", "vermicelli", "radiatori", "casarecce", "trofie",
        "paccheri", "mafaldine", "cavatelli", "fregola", "stelline", "garganelli", "mezzelune", "bigoli", "pici",
        "rotelle", "acini di pepe", "tubetti", "calamarata", "lumache", "gigli", "malloreddus",
      ],
      ["strozzapreti"], // the name means "priest stranglers"
    ],
    aliases: {
      elbows: "macaroni", "elbow macaroni": "macaroni", linguini: "linguine", fettucine: "fettuccine", fettuccini: "fettuccine", "bow tie": "farfalle", "bow ties": "farfalle",
      bowtie: "farfalle", lasagne: "lasagna", capellini: "angel hair", shell: "shells", conchiglie: "shells", "wagon wheels": "rotelle", wheels: "rotelle",
      mafalda: "mafaldine", cellentani: "cavatappi",
    },
  },
  {
    text: "Name an animal with a double letter in its name.",
    tiers: [
      ["rabbit", "giraffe", "kangaroo", "gorilla"],
      [
        "squirrel", "sheep", "deer", "goose", "moose", "parrot", "cheetah", "otter", "raccoon", "buffalo", "butterfly",
        "bee", "hummingbird", "seagull", "reindeer", "llama", "aardvark", "hippopotamus", "kitten", "puppy", "beetle",
      ],
      [
        "puffin", "wallaby", "armadillo", "opossum", "quokka", "grasshopper", "chinchilla", "barracuda", "caterpillar",
        "swallow", "sparrow", "cassowary", "loon", "baboon", "cuttlefish", "mussel", "gazelle", "wildebeest", "meerkat",
        "stallion", "bull", "bullfrog", "mallard", "booby", "poodle", "collie", "cuckoo", "rattlesnake", "peccary",
        "millipede", "terrapin", "ferret", "woodpecker", "eel", "jellyfish", "quoll", "leech", "rooster",
      ],
      ["aardwolf"], // a small termite-eating relative of the hyena
    ],
    aliases: { hippo: "hippopotamus", possum: "opossum", racoon: "raccoon", bunny: "rabbit", geese: "goose", bees: "bee", bumblebee: "bee", "honey bee": "bee" },
  },
  {
    text: "Name a capital city that starts with B.",
    tiers: [
      ["berlin", "beijing", "bangkok", "brussels"],
      ["budapest", "buenos aires", "bogotá", "baghdad", "belgrade", "bucharest", "beirut", "bern", "brasília"],
      [
        "bratislava", "baku", "bamako", "banjul", "bishkek", "bissau", "bridgetown", "basseterre", "bangui",
        "brazzaville", "belmopan",
      ],
      ["bandar seri begawan"], // Brunei
    ],
    aliases: { berne: "bern" },
  },
  {
    text: "Name a word for a sound an animal makes.",
    tiers: [
      ["bark", "meow", "moo", "roar", "woof"],
      [
        "oink", "neigh", "quack", "growl", "hiss", "chirp", "howl", "purr", "tweet", "buzz", "squeak", "ribbit", "baa",
        "cluck", "cock-a-doodle-doo", "hoot", "croak",
      ],
      [
        "bray", "bleat", "honk", "squawk", "caw", "coo", "whinny", "snort", "gobble", "cackle", "trumpet", "bellow",
        "low", "yelp", "yip", "yap", "whine", "grunt", "screech", "chatter", "trill", "warble", "bugle", "caterwaul",
        "nicker", "hee-haw", "snarl", "chitter", "click", "whistle", "twitter", "cheep", "peep", "crow", "mew", "squeal",
      ],
      ["gekker"], // the stuttering chatter of a fox
    ],
    aliases: { miaow: "meow", ruff: "woof", heehaw: "hee-haw", "cock a doodle doo": "cock-a-doodle-doo", gekkering: "gekker", barking: "bark", mooing: "moo", roaring: "roar", bah: "baa" },
  },

  // Batch 2
  {
    on: "2026-12-25",
    text: "Name something people hang on a Christmas tree.",
    tiers: [
      ["ornament", "lights", "star", "tinsel", "candy cane", "angel"],
      [
        "garland", "popcorn", "ribbon", "bow", "snowflake", "bell", "gingerbread man", "pinecone", "icicle",
        "reindeer", "snowman", "santa", "stocking", "beads", "photo", "candle", "elf",
      ],
      [
        "orange slices", "cranberries", "bird", "nutcracker", "salt dough", "paper chain", "cinnamon sticks", "drum",
        "mitten", "nativity", "dove", "train", "holly", "mistletoe", "heart", "wreath", "cookie", "acorn", "feather",
        "tree skirt", "walnut", "trumpet", "sleigh", "candy", "poinsettia", "rocking horse", "teddy bear", "handprint", "card",
        "cross", "berries", "present", "chocolate", "mouse", "macaroni",
      ],
      ["pickle"], // hidden for a lucky finder, an American tradition
    ],
    aliases: {
      ornaments: "ornament", bauble: "ornament", baubles: "ornament", ball: "ornament", balls: "ornament", light: "lights", "fairy lights": "lights",
      "string lights": "lights", stars: "star", "candy canes": "candy cane", angels: "angel", "popcorn string": "popcorn", "popcorn garland": "popcorn",
      ribbons: "ribbon", bows: "bow", snowflakes: "snowflake", bells: "bell", "jingle bell": "bell", "jingle bells": "bell", gingerbread: "gingerbread man", "gingerbread men": "gingerbread man",
      "pine cone": "pinecone", "pine cones": "pinecone", pinecones: "pinecone", icicles: "icicle", "santa claus": "santa", stockings: "stocking", photos: "photo", picture: "photo",
      candles: "candle", "dried oranges": "orange slices", "dried orange": "orange slices", orange: "orange slices", cranberry: "cranberries", birds: "bird", cinnamon: "cinnamon sticks",
      mittens: "mitten", "nativity scene": "nativity", cookies: "cookie", "paper chains": "paper chain", gift: "present", presents: "present", gifts: "present", hearts: "heart",
      "pickle ornament": "pickle", gherkin: "pickle", robin: "bird", cards: "card",
    },
  },
  {
    text: "Name a word that rhymes with “spin.”",
    tiers: [
      ["win", "pin", "bin", "fin", "tin", "in"],
      ["chin", "thin", "skin", "grin", "sin", "twin", "begin", "gin", "shin", "kin", "inn", "been", "within"],
      [
        "violin", "berlin", "akin", "din", "yin", "chagrin", "mandolin", "herein", "therein", "wherein", "tailspin",
        "topspin", "backspin", "mannequin", "harlequin", "finn", "lynn", "quinn", "flynn", "drive-in", "check-in",
        "break-in", "built-in", "plug-in", "unpin", "min", "lin", "jin",
        // Same sound, other spellings
        "adrenaline", "epinephrine", "norepinephrine", "medicine", "engine", "imagine", "examine", "determine",
        "predetermine", "discipline", "doctrine", "feminine", "masculine", "genuine", "heroine", "famine", "urine",
        "jasmine", "ermine", "intestine", "clandestine", "crystalline", "saccharine", "glycerine", "margarine",
        "sanguine", "peregrine", "catherine", "brooklyn", "evelyn", "marilyn", "jocelyn", "carolyn", "kathryn",
        "robyn", "gwendolyn", "brynn", "gwyn", "corinne",
      ],
      ["djinn"], // a genie
    ],
    aliases: {
      jinn: "djinn", djin: "djinn", lyn: "lynn", "log-in": "check-in", katherine: "catherine", kathrine: "catherine",
      bryn: "brynn", gwynn: "gwyn", intestines: "intestine",
    },
  },
  {
    text: "Name a musical instrument.",
    tiers: [
      ["guitar", "piano", "drums", "violin", "flute", "trumpet"],
      [
        "saxophone", "clarinet", "cello", "trombone", "harp", "tuba", "ukulele", "banjo", "harmonica", "bass", "viola",
        "keyboard", "xylophone", "triangle", "tambourine", "recorder", "accordion", "organ", "french horn", "oboe", "bagpipes",
      ],
      [
        "bassoon", "piccolo", "mandolin", "sitar", "maracas", "bongos", "cowbell", "kazoo", "lute", "lyre", "harpsichord",
        "glockenspiel", "marimba", "vibraphone", "timpani", "gong", "cymbals", "castanets", "didgeridoo", "theremin",
        "hurdy-gurdy", "dulcimer", "zither", "kalimba", "djembe", "cajón", "congas", "steel drum", "synthesizer",
        "melodica", "euphonium", "cornet", "bugle", "flugelhorn", "sousaphone", "english horn", "pan flute", "tin whistle",
        "ocarina", "erhu", "koto", "shamisen", "pipa", "guzheng", "tabla", "balalaika", "bouzouki", "oud", "concertina",
        "vuvuzela", "rain stick", "jaw harp", "bodhrán", "charango", "autoharp", "celesta", "clavichord", "washboard",
        "musical saw", "spoons", "güiro", "claves", "shofar", "conch", "taiko", "nyckelharpa", "bell", "baritone", "alphorn", "whistle",
      ],
      ["glass armonica"], // spinning glass bowls, invented by Benjamin Franklin
    ],
    aliases: {
      "electric guitar": "guitar", "acoustic guitar": "guitar", drum: "drums", "drum kit": "drums", "drum set": "drums", "snare drum": "drums", "bass drum": "drums", fiddle: "violin", sax: "saxophone",
      uke: "ukulele", "bass guitar": "bass", "double bass": "bass", "upright bass": "bass", "pipe organ": "organ", horn: "french horn", bagpipe: "bagpipes",
      maraca: "maracas", bongo: "bongos", "bongo drums": "bongos", kettledrum: "timpani", kettledrums: "timpani", cymbal: "cymbals", conga: "congas", "steel drums": "steel drum", "steel pan": "steel drum",
      synth: "synthesizer", "cor anglais": "english horn", panpipes: "pan flute", "pan pipes": "pan flute", "penny whistle": "tin whistle", rainstick: "rain stick", "mouth harp": "jaw harp",
      "thumb piano": "kalimba", mbira: "kalimba", didjeridu: "didgeridoo", "glass harmonica": "glass armonica", bells: "bell", handbell: "bell",
    },
  },
  {
    text: "Name a Greek god or goddess.",
    tiers: [
      ["zeus", "poseidon", "hades", "athena", "aphrodite", "ares", "apollo"],
      ["hera", "hermes", "artemis", "dionysus", "demeter", "hephaestus", "eros", "persephone", "nike", "pan", "hestia", "cronus", "gaia"],
      [
        "uranus", "helios", "selene", "eos", "nyx", "hypnos", "thanatos", "morpheus", "nemesis", "iris", "hebe", "hecate",
        "asclepius", "tyche", "eris", "rhea", "oceanus", "hyperion", "themis", "prometheus", "atlas", "mnemosyne", "metis",
        "leto", "proteus", "triton", "amphitrite", "aeolus", "boreas", "zephyrus", "chronos", "erebus", "aether", "phobos",
        "deimos", "harmonia", "eirene", "priapus", "hygieia", "thetis", "nereus", "pontus", "tartarus", "coeus", "crius",
        "iapetus", "phoebe", "tethys", "theia", "heracles", "chaos", "notus", "eurus", "enyo",
      ],
      ["momus"], // the god of mockery, thrown off Olympus for criticizing everyone
    ],
    aliases: { athene: "athena", hephaistos: "hephaestus", kronos: "cronus", gaea: "gaia", hekate: "hecate", dionysos: "dionysus", ouranos: "uranus", hercules: "heracles", momos: "momus", helius: "helios", hygeia: "hygieia" },
  },
  {
    text: "Name a chemical element.",
    tiers: [
      ["oxygen", "hydrogen", "gold", "silver", "iron", "carbon", "helium"],
      [
        "nitrogen", "copper", "aluminum", "calcium", "sodium", "potassium", "lead", "mercury", "zinc", "neon", "chlorine",
        "uranium", "nickel", "tin", "titanium", "platinum", "magnesium", "sulfur", "iodine", "lithium", "fluorine",
        "phosphorus", "silicon", "argon", "plutonium", "radium", "cobalt", "tungsten", "arsenic", "krypton",
      ],
      [
        "beryllium", "boron", "scandium", "vanadium", "chromium", "manganese", "gallium", "germanium", "selenium", "bromine",
        "rubidium", "strontium", "yttrium", "zirconium", "niobium", "molybdenum", "technetium", "ruthenium", "rhodium",
        "palladium", "cadmium", "indium", "antimony", "tellurium", "xenon", "cesium", "barium", "lanthanum", "cerium",
        "praseodymium", "neodymium", "promethium", "samarium", "europium", "gadolinium", "terbium", "dysprosium", "holmium",
        "erbium", "thulium", "lutetium", "hafnium", "tantalum", "rhenium", "osmium", "iridium", "thallium", "bismuth",
        "polonium", "astatine", "radon", "francium", "actinium", "thorium", "protactinium", "neptunium", "americium",
        "curium", "berkelium", "californium", "einsteinium", "fermium", "mendelevium", "nobelium", "lawrencium",
        "rutherfordium", "dubnium", "seaborgium", "bohrium", "hassium", "meitnerium", "darmstadtium", "roentgenium",
        "copernicium", "nihonium", "flerovium", "moscovium", "livermorium", "tennessine", "oganesson",
      ],
      ["ytterbium"], // one of four named after the same Swedish village
    ],
    aliases: { aluminium: "aluminum", sulphur: "sulfur", caesium: "cesium", wolfram: "tungsten", quicksilver: "mercury" },
  },
  {
    text: "Name a type of cheese.",
    optional: "cheese",
    tiers: [
      ["cheddar", "mozzarella", "swiss", "parmesan", "american"],
      [
        "brie", "gouda", "feta", "blue cheese", "provolone", "goat cheese", "monterey jack", "pepper jack", "colby",
        "ricotta", "cream cheese", "cottage cheese", "string cheese", "camembert", "gruyère",
      ],
      [
        "manchego", "gorgonzola", "roquefort", "stilton", "havarti", "asiago", "emmental", "edam", "halloumi", "paneer",
        "burrata", "mascarpone", "pecorino", "fontina", "muenster", "limburger", "cotija", "queso fresco", "oaxaca",
        "jarlsberg", "wensleydale", "red leicester", "double gloucester", "taleggio", "reblochon", "raclette", "boursin",
        "époisses", "cheshire", "lancashire", "caerphilly", "comté", "grana padano", "brick", "cheese curds", "brunost",
        "neufchâtel", "port salut", "stracciatella", "scamorza", "caciocavallo", "mimolette", "tilsit", "cantal",
        "farmer cheese", "quark", "colby jack", "bocconcini", "cambozola", "dubliner", "fromage blanc", "labneh",
      ],
      ["casu marzu"], // the Sardinian one with live maggots
    ],
    aliases: {
      parmigiano: "parmesan", "parmigiano-reggiano": "parmesan", bleu: "blue cheese", chèvre: "goat cheese", jack: "monterey jack", "pecorino romano": "pecorino", romano: "pecorino",
      munster: "muenster", "red leister": "red leicester", gloucester: "double gloucester", curds: "cheese curds", "cheese curd": "cheese curds", gjetost: "brunost", haloumi: "halloumi", emmentaler: "emmental",
      emmenthal: "emmental", "queso oaxaca": "oaxaca", "co-jack": "colby jack", "casu martzu": "casu marzu",
    },
  },
  {
    text: "Name a shade of blue.",
    optional: "blue",
    tiers: [
      ["navy blue", "sky blue", "baby blue", "royal blue", "light blue", "dark blue"],
      [
        "turquoise", "teal", "aqua", "cyan", "indigo", "cobalt blue", "powder blue", "midnight blue", "sapphire", "denim",
        "ocean blue", "electric blue", "ice blue", "periwinkle", "cerulean", "azure", "aquamarine",
      ],
      [
        "ultramarine", "prussian blue", "cornflower blue", "steel blue", "slate blue", "robin's egg blue", "tiffany blue",
        "carolina blue", "lapis lazuli", "egyptian blue", "neon blue", "arctic blue", "air force blue", "oxford blue",
        "cambridge blue", "duck egg blue", "french blue", "dodger blue", "persian blue", "phthalo blue", "maya blue",
        "peacock blue", "delft blue", "klein blue", "wedgwood blue", "columbia blue", "dusty blue", "cadet blue",
        "alice blue", "bondi blue", "pale blue", "bright blue", "pacific blue", "yale blue", "capri", "celeste", "pastel blue",
        "deep blue", "seafoam", "blueberry", "cadmium blue", "medium blue", "blue-gray", "blue-green", "sea blue", "true blue",
      ],
      ["zaffre"], // an old pigment made by roasting cobalt ore
    ],
    aliases: {
      "robin egg": "robin's egg blue", "robins egg": "robin's egg blue", lapis: "lapis lazuli", jean: "denim", jeans: "denim", "international klein": "klein blue", cornflower: "cornflower blue", zaffer: "zaffre",
      icy: "ice blue", water: "ocean blue", "blue grey": "blue-gray", "sea foam": "seafoam",
    },
  },
  {
    text: "Name a dog breed.",
    tiers: [
      ["labrador", "golden retriever", "german shepherd", "poodle", "pug", "chihuahua"],
      [
        "bulldog", "french bulldog", "beagle", "rottweiler", "dachshund", "husky", "boxer", "great dane", "dalmatian",
        "corgi", "shih tzu", "yorkshire terrier", "pomeranian", "doberman", "border collie", "pit bull", "cocker spaniel",
        "maltese", "australian shepherd", "jack russell terrier", "boston terrier", "greyhound", "saint bernard", "schnauzer", "shiba inu",
      ],
      [
        "akita", "samoyed", "malamute", "newfoundland", "bernese mountain dog", "weimaraner", "vizsla", "whippet",
        "basset hound", "bloodhound", "bichon frise", "havanese", "papillon", "pekingese", "chow chow", "shar pei",
        "mastiff", "bullmastiff", "cane corso", "irish setter", "english setter", "gordon setter", "pointer",
        "springer spaniel", "cavalier king charles spaniel", "airedale terrier", "west highland white terrier",
        "scottish terrier", "bull terrier", "afghan hound", "saluki", "borzoi", "basenji", "rhodesian ridgeback",
        "komondor", "puli", "keeshond", "schipperke", "xoloitzcuintli", "lhasa apso", "collie", "shetland sheepdog",
        "old english sheepdog", "great pyrenees", "leonberger", "irish wolfhound", "portuguese water dog",
        "belgian malinois", "catahoula", "coonhound", "foxhound", "harrier", "azawakh", "kuvasz", "affenpinscher",
        "brussels griffon", "cairn terrier", "italian greyhound", "australian cattle dog", "chinese crested",
        "norfolk terrier", "norwich terrier", "otterhound", "beauceron", "briard", "lagotto romagnolo", "tibetan mastiff",
        "rat terrier", "fox terrier", "miniature pinscher", "dogo argentino", "coton de tulear", "german shorthaired pointer",
        "wheaten terrier", "staffordshire bull terrier", "american staffordshire terrier", "anatolian shepherd", "spitz", "irish terrier",
      ],
      ["norwegian lundehund"], // a puffin hunter with six toes on each foot
    ],
    aliases: {
      lab: "labrador", "labrador retriever": "labrador", "german shepard": "german shepherd", alsatian: "german shepherd", "english bulldog": "bulldog", "sausage dog": "dachshund", "wiener dog": "dachshund",
      "siberian husky": "husky", "pembroke welsh corgi": "corgi", "welsh corgi": "corgi", yorkie: "yorkshire terrier", "doberman pinscher": "doberman", pitbull: "pit bull", "pit bull terrier": "pit bull",
      "jack russell": "jack russell terrier", "st bernard": "saint bernard", "miniature schnauzer": "schnauzer", shiba: "shiba inu", "alaskan malamute": "malamute", bernese: "bernese mountain dog",
      bichon: "bichon frise", chow: "chow chow", "english mastiff": "mastiff", "english springer spaniel": "springer spaniel", "king charles spaniel": "cavalier king charles spaniel", cavalier: "cavalier king charles spaniel",
      airedale: "airedale terrier", westie: "west highland white terrier", scottie: "scottish terrier", sheltie: "shetland sheepdog", xolo: "xoloitzcuintli", malinois: "belgian malinois",
      "blue heeler": "australian cattle dog", aussie: "australian shepherd", "pyrenean mountain dog": "great pyrenees", lundehund: "norwegian lundehund", "min pin": "miniature pinscher", "rough collie": "collie",
      frenchie: "french bulldog", staffy: "staffordshire bull terrier", "toy poodle": "poodle", "standard poodle": "poodle", "miniature poodle": "poodle", setter: "irish setter", "english pointer": "pointer", "akita inu": "akita",
    },
  },
  {
    text: "Name a landlocked country.",
    tiers: [
      ["switzerland", "austria", "mongolia", "bolivia"],
      [
        "hungary", "czech republic", "paraguay", "nepal", "afghanistan", "luxembourg", "serbia", "slovakia", "chad",
        "ethiopia", "kazakhstan", "vatican city", "uganda", "liechtenstein",
      ],
      [
        "north macedonia", "andorra", "san marino", "moldova", "belarus", "kosovo", "bhutan", "laos", "uzbekistan",
        "turkmenistan", "tajikistan", "kyrgyzstan", "armenia", "azerbaijan", "niger", "mali", "burkina faso",
        "central african republic", "south sudan", "rwanda", "burundi", "zambia", "zimbabwe", "malawi", "botswana", "lesotho",
      ],
      ["eswatini"], // called Swaziland until 2018
    ],
    aliases: { czechia: "czech republic", vatican: "vatican city", "holy see": "vatican city", macedonia: "north macedonia", swaziland: "eswatini", car: "central african republic" },
  },
  {
    text: "Name a Winter Olympics sport or event.",
    tiers: [
      ["skiing", "snowboarding", "ice hockey", "figure skating"],
      ["curling", "bobsled", "luge", "speed skating", "ski jumping", "skeleton", "cross-country skiing", "biathlon", "ice dance"],
      [
        "short track", "freestyle skiing", "downhill", "slalom", "giant slalom", "super-g", "moguls", "dual moguls",
        "aerials", "halfpipe", "slopestyle", "big air", "ski cross", "snowboard cross", "parallel giant slalom", "monobob",
        "pair skating", "mass start", "ski mountaineering", "team combined", "team pursuit", "two-man bobsled", "four-man bobsled",
      ],
      ["nordic combined"], // ski jumping, then a cross-country race
    ],
    aliases: {
      "alpine skiing": "skiing", snowboard: "snowboarding", hockey: "ice hockey", "ice skating": "figure skating", bobsleigh: "bobsled", bobsledding: "bobsled", "ski jump": "ski jumping",
      "cross-country": "cross-country skiing", "ice dancing": "ice dance", "short track speed skating": "short track", "super giant slalom": "super-g", "half pipe": "halfpipe", mogul: "moguls", "pairs skating": "pair skating",
      "pairs figure skating": "pair skating", "freestyle": "freestyle skiing", skimo: "ski mountaineering", snowboardcross: "snowboard cross", "speedskating": "speed skating",
    },
  },
];

// New batches go on the end, so days that have already been played keep their questions.
export const QUESTIONS = [
  ...FIRST_BATCHES, ...BATCH_3, ...BATCH_4, ...BATCH_5, ...BATCH_6, ...BATCH_7, ...BATCH_8, ...BATCH_9,
];
