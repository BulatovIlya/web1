function longestCommonEnd(strs) {
  if (strs.length === 0) return "";

  let firstWord = strs[0];
  let result = "";

  for (let i = 0; i < firstWord.length; i++) {
    let char = firstWord[firstWord.length - 1 - i]; 

    for (let j = 1; j < strs.length; j++) {
      let currentWord = strs[j];
      let currentChar = currentWord[currentWord.length - 1 - i];

      if (currentChar !== char) {
        if (result.length < 2) {
          return ""; 
        }
        return result;
      }
    }

    result = char + result;
  }

  if (result.length < 2) return "";
  return result;
}

console.log(longestCommonEnd(["цветок", "поток", "хлопок"])); 
console.log(longestCommonEnd(["собака", "гоночная машина", "машина"]));