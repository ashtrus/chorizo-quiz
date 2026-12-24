// EVERYTHING YOU NEED TO EDIT IS IN THIS FILE.
//
// In "answers", the FIRST one is the correct one. The quiz shuffles them.
// "right" and "wrong" are what the host says afterwards.

const QUIZ = {
  sign: "How Well Do You Know Me?",
  welcome: "Good evening! I'm Chorizo, your host. Yes, the dog. Tonight's only subject is the person you married.",
  start: "I was born ready",

  questions: [
    { q: "What was your very first impression of me?",
      answers: ["Husband material", "Bad boy", "Too sexy to talk to", "Handsome, but suspicious"],
      right: "Correct. I was paid in sausages to say that.", wrong: "The official answer is husband material. I don't write the questions." },
    { q: "The house is on fire. You and Chorizo are safe. What do I save next?",
      answers: ["My phone, to film it", "The candies", "The passports, like a responsible adult", "Nothing, I'm already down the street"],
      right: "Correct. At least we'll have it on video.", wrong: "No, it's the phone. The candies were a close second." },
    { q: "Who does Chorizo love the most?",
      answers: ["Me, of course", "You", "Both of us equally", "Himself"],
      right: "Correct. That's what I was told to say, anyway.", wrong: "Officially, it's the one who wrote this quiz. I'm not allowed to comment." },
    { q: "Who really decides what we watch?",
      answers: ["You do, and I pretend to help", "I do", "We vote, like adults", "Whoever is sitting on the remote"],
      right: "Correct. Democracy is a lovely idea.", wrong: "We both know it's you." },
    { q: "I fall asleep in bed holding my phone. What happens next?",
      answers: ["Thud. It's on the floor", "It lands on my face", "I put it neatly on the charger", "I keep scrolling in my sleep"],
      right: "Correct. I thought we were under attack.", wrong: "No. Floor. Every time." },
    { q: "When did I get your Christmas present ready?",
      answers: ["A few days ago, in a mild panic", "In August, I'm very organised", "Chorizo did it", "What present?"],
      right: "Correct! You're holding it.", wrong: "You're holding it. It's a few days old." },
    { q: "When did I know you were the one?",
      answers: ["When you shared your dessert", "After our first date", "When you laughed at my joke out of pity", "I'm still reviewing applications"],
      right: "Correct. Sharing food is the highest form of love.", wrong: "It was the moment you shared your dessert. I'd have married you too." }
  ],

  // The last round. Every answer is correct.
  twist: "Now the final round. These ones aren't about me.",
  finalRound: [
    { q: "What do I love about you?",
      answers: ["Your voice", "Your smile", "Your kind heart", "How deeply you care about people"],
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
