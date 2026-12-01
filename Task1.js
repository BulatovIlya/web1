function pickPropArray(arr, prop) {
  let res = [];

  for (let i = 0; i < arr.length; i++) {
    if (arr[i][prop] !== undefined) {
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

console.log(pickPropArray(students, 'name')); 
