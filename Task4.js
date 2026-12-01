// Напишите функцию, которая принимает массив целый чисел nums и
// целое число target и возвращает индексы двух чисел так, чтобы они
// составляли в сумме target
// Вход: nums = [2,7,11,15], target = 9
// Вывод: [0,1]
// Объяснение: Поскольку nums[0] + nums[1] == 9, мы возвращаем [0, 1].
function twoSum(nums, target) {
  for (let i = 0; i < nums.length; i++) {
    for (let j = i + 1; j < nums.length; j++) {
      if (nums[i] + nums[j] === target) {
        return [i, j];
      }
    }
  }
}

console.log(twoSum([2, 7, 11, 15], 9)); 