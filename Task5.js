// Напишите функцию, которая находит самую длинную строку общего
// префикса среди массива строк. Если общего префикса нет, то вернуть
// пустую строку “”.
// Префикс - это сочетание из минимум 2-ух букв

function getCommonEnd(word1, word2) {
  let i = word1.length - 1; 
  let j = word2.length - 1; 
  let end = "";

  while (i >= 0 && j >= 0 && word1[i] === word2[j]) {
    end = word1[i] + end;
    i--;
    j--;
  }

  return end;
}


function longestCommonEnd(strs) {
  if (strs.length === 0) return "";

  let common = strs[0]; 

  for (let i = 1; i < strs.length; i++) {
    common = getCommonEnd(common, strs[i]);
  }

  if (common.length < 2) return "";

  return common;
}

console.log(longestCommonEnd(["цветок", "поток", "хлопок"])); 
console.log(longestCommonEnd(["собака", "гоночная машина", "машина"])); 