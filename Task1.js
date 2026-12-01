
//Написать функцию pickPropArray, которая принимает 2 аргумента -
//массив с объектами и свойство объекта. На выходе должен получиться
//массив со значениями объектов по заданному свойству, если такое
//свойство есть в этом объекте
function pickPropArray(arr, prop) {
  let res = [];
  for (let i = 0; i < arr.length; i++) {
    if (arr[i][prop] != null) {
      res.push(arr[i][prop]); 
    }
  }
  return res;
}

const students = [
  { name: 'Павел', age: 20 },
  { name: 'Иван', age: 20 },
  { name: 'Эдем', age: 20 },
  { name: 'Денис', age: 20 },
  { name: 'Виктория', age: 20 },
  { age: 40 },
];

const result = pickPropArray(students, 'name')
console.log(result); 
