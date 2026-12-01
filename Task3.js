// Напишите функцию spinWords, которая принимает строку из одного или
// нескольких слов и возвращает ту же строку, но с перевернутыми
// словами из пяти или более букв.

function spinWords(str) {
  const result = [];

  for (const word of str.split(' ')) {
    if (word.length >= 5) {
      result.push(word.split('').reverse().join(''));
    } else {
      result.push(word);
    }
  }
  return result.join(' ');
}

const result1 = spinWords("Привет от Legacy");
console.log(result1); 

const result2 = spinWords("This is a test");
console.log(result2); 