const word = "apple";
let frequency = {};
for (let i = 0; i <= word.length - 1; i++) {
  frequency[word[i]] = (frequency[word[i]] || 0) + 1;
}

console.log(frequency);
