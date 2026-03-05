const quotes = [
    "Stay hungry, stay foolish.",
    "Make it work, make it right, make it fast.",
    "Simplicity is the ultimate sophistication.",
    "Progress over perfection.",
    "Build, measure, learn.",
    "Do it scared.",
    "Small steps every day.",
    "Dream big. Start small.",
    "Focus beats talent when talent doesn’t focus.",
    "Ship it, then shape it.",
    "Discipline equals freedom.",
    "Action cures fear.",
    "Consistency compounds.",
    "Be curious, not certain.",
    "Hard things make you stronger."
  ]
//   set has unique values, so we can use it to track which indexes have been used, and we can easily check if an index has already been used before adding it to the set. Also a faster lookup time compared to an array, as it uses a hash table internally.
  const usedIndexes = new Set();
  const quoteTag = document.getElementById("quote")

  function generateQuote() {

    if(usedIndexes.size === quotes.length) {
        usedIndexes.clear();
    }
    while(true) {
        const randomIdx = Math.floor(Math.random() * quotes.length);

        if (usedIndexes.has(randomIdx)) {
            continue;
        }

        const quote = quotes[randomIdx]
        
        quoteTag.innerHTML = quote;

        usedIndexes.add(randomIdx)

        break
    }
   
  }