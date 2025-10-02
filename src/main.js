/* eslint-disable @stylistic/js/multiline-ternary */
/* eslint-disable @stylistic/js/array-element-newline */
// 1-Number List:
let numbers = [23, 54, 32, 87, 47, 15, 98, 6, 63, 41]

// 2-Even/Odd Counter:
let evenCount = 0
let oddCount = 0
for (let i = 0; i < numbers.length; i++) {
  numbers[i] % 2 === 0 ? evenCount++ : oddCount++
}
console.log(`Even numbers: ${evenCount}`)
console.log(`Odd numbers: ${oddCount}`)

// 3-Range Classifier:
let low = 0
let mid = 0
let high = 0
for (let i = 0; i < numbers.length; i++) {
  if (numbers[i] < 30) {
    low++
  } else if (numbers[i] >= 30 && numbers[i] <= 70) {
    mid++
  } else {
    high++
  }
}
console.log(`Low numbers: ${low}`)
console.log(`Medium numbers: ${mid}`)
console.log(`High numbers: ${high}`)

// 4-Sum and Average:
let sum = 0
let average = 0
for (let i = 0; i < numbers.length; i++) {
  sum += numbers[i]
}
average = (sum / numbers.length).toFixed(2)
console.log(`Sum: ${sum}`)
console.log(`Average: ${average}`)
