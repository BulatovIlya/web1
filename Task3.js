function spinWords(str) {
  let words = str.split(' '); 
  let resultWords = [];

  for (let i = 0; i < words.length; i++) {
    let word = words[i];

    if (word.length >= 5) {
      let reversedWord = '';
      for (let j = word.length - 1; j >= 0; j--) {
        reversedWord = reversedWord + word[j];
      }
      resultWords.push(reversedWord);
    } else {
      resultWords.push(word);
    }
  }

  return resultWords.join(' '); 
}

const result1 = spinWords("Привет от Legacy");
console.log(result1); 

const result2 = spinWords("This is a test");
console.log(result2); 