// EVERYTHING YOU NEED TO EDIT IS IN THIS FILE.
// These questions are made up. Replace them with real ones about you.
//
// In "answers", the FIRST one is the correct one. The quiz shuffles them.
// "right" and "wrong" are what the host says afterwards.

const QUIZ = {
  sign: "How Well Do You Know Me?",
  welcome: "Good evening! I'm Chorizo, your host. Yes, the dog. Tonight's only subject is the person you married.",
  start: "I was born ready",

  questions: [
    { q: "I'm lost, but I won't admit it. What do I say?",
      answers: ["\"This is the scenic route\"", "\"We're lost\"", "\"Let's ask someone\"", "\"You were right\""],
      right: "Correct. We have all seen a lot of scenery.", wrong: "If only. It was \"This is the scenic route\"." },
    { q: "How long is my \"five more minutes\"?",
      answers: ["Anywhere up to an hour", "Five minutes", "Ten minutes", "Four, I'm efficient"],
      right: "Yes. Science still can't explain it.", wrong: "So trusting. It can take up to an hour." },
    { q: "What do I do with instructions for new furniture?",
      answers: ["Read them once it's gone wrong", "Read them first", "File them neatly", "Translate them for fun"],
      right: "Correct, and there are always screws left over.", wrong: "Generous of you. I read them once it's gone wrong." },
    { q: "Who really decides what we watch?",
      answers: ["You do, and I pretend to help", "I do", "We take turns", "A fair vote"],
      right: "Correct. Democracy is a lovely idea.", wrong: "We both know it's you." },
    { q: "I say I'm not hungry. What happens next?",
      answers: ["I finish your dinner", "I eat nothing", "I have a small salad", "I go to bed"],
      right: "Correct. Guard your plate.", wrong: "Check your plate. It was me." },
    { q: "I fall asleep in bed holding my phone. What happens next?",
      answers: ["I drop it", "I put it on the charger", "I sleep-text my boss", "I hand it to you politely"],
      right: "Correct. I hear the thud every time.", wrong: "No. Thud. Every time." },
    { q: "When did I actually buy your Christmas present?",
      answers: ["I built it, two days before", "In August", "In November", "What present?"],
      right: "Correct! You're holding it.", wrong: "You're holding it. It was finished two days before." }
  ],

  // The last round. Every answer is correct.
  twist: "Now the final round. These ones aren't about me.",
  finalRound: [
    { q: "What do I love about you?",
      answers: ["Your laugh", "How kind you are", "Your terrible jokes", "How you look at me"],
      say: "Correct. All of them are." },
    { q: "When do I think about you?",
      answers: ["When I wake up", "In boring meetings", "When something's funny", "Right now"],
      say: "Correct again. It's all of the above." },
    { q: "Would I choose you again?",
      answers: ["Yes", "Yes, sooner this time", "Every single time", "Obviously"],
      say: "There was never a wrong answer to that one." }
  ],

  winTitle: "We have a winner",
  winText: "You've won {kisses} kisses and one date night. Kisses can be collected right away.",
  winButton: "Claim my date night"
};
