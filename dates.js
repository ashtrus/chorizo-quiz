// EVERYTHING YOU NEED TO EDIT IS IN THIS FILE.
// Each line is: [emoji, short name for the reel, full sentence for the ticket]
// Add or remove lines freely, but keep at least 4 in each list.
// Any food can meet any plan and any twist, so keep each one general.

const DATES = {
  sign: "Date Night",
  subtitle: "Pull the lever. The machine's decision is almost final.",
  from: "",            // your name, shown on the ticket. Leave "" to skip it
  pulls: 3,            // pulls allowed per date
  jackpotChance: 0.08, // 0.08 = about 1 pull in 12

  food: [
    ["🍕", "Homemade pizza", "Homemade pizza, with one topping each that the other can't veto"],
    ["🍣", "Sushi", "Sushi, and nobody counts how many pieces you had"],
    ["🥞", "Breakfast for dinner", "Breakfast for dinner"],
    ["🌮", "Tacos", "Tacos, eaten messily"],
    ["🫕", "Fondue", "Fondue. Drop your bread, pay with a kiss"],
    ["🍰", "Dessert only", "Dessert only. We are adults and can do this"],
    ["🥡", "Fancy takeaway", "Takeaway on the good plates, with candles"],
    ["🍝", "Pasta and wine", "Pasta and something nice to drink"],
    ["🧀", "Picnic on the floor", "A picnic on the living room floor"],
    ["🍔", "Burgers", "Burgers, with your own portion of fries"]
  ],
  plan: [
    ["🎬", "Film in a fort", "A film in a blanket fort"],
    ["🌙", "Night walk", "A night walk with no destination"],
    ["🎲", "Board games", "Board games, best of three"],
    ["💃", "Kitchen dancing", "Dancing in the kitchen, five songs minimum"],
    ["🎤", "Karaoke", "Karaoke, at home or in public if we're brave"],
    ["🎳", "Bowling", "Bowling, bumpers allowed"],
    ["⛸️", "Ice skating", "Ice skating, holding hands for safety reasons"],
    ["🎨", "Paint each other", "Painting portraits of each other, then hanging up both"],
    ["🧩", "Puzzle night", "A big puzzle and a good playlist"],
    ["🛁", "Spa night", "A home spa, back massage included"]
  ],
  twist: [
    ["📵", "Phones away", "Phones stay in a drawer until morning"],
    ["🎩", "Overdressed", "We both dress far too well for it"],
    ["🧦", "Pyjamas only", "Pyjamas are the dress code"],
    ["🧽", "Loser washes up", "Everything is a competition, and the loser washes up"],
    ["🎁", "Tiny gift", "We each bring a gift that costs almost nothing"],
    ["🥸", "Perfect strangers", "We pretend we've only just met"],
    ["📸", "Four silly photos", "We take four photo booth pictures, all of them silly"],
    ["💌", "One nice note", "We each write the other a note to open the next day"],
    ["🎧", "Your playlist", "You control the music and I may not comment"],
    ["🕯️", "Candles only", "No lamps all evening, only candles"]
  ],
  jackpot: ["❤️", "Jackpot", "Jackpot. You choose everything, and I say yes to all of it"]
};
