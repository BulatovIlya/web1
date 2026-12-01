// Написать функцию createCounter, которая при вызове создает
// функцию, изменяющую локальную переменную count, к которой нет
// доступа вне функции. То есть мы не можем получить доступ к самой
// count. Также при вызове созданной функции необходимо выводить в
// консоль значение локальной переменной.

function createCounter() {
  let count = 0; 

  return function () {
    count = count + 1; 
    console.log(count); 
  };
}

const counter1 = createCounter();
counter1(); 
counter1(); 

const counter2 = createCounter();
counter2(); 
counter2(); 