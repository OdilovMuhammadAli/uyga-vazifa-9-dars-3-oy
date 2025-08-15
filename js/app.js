     // 8-dars-3-oy

// 9.

// function doubleNumbers(numbers) {
//   let doubleNumber = numbers.map((num) => {
//   return num *2;
//   })
//   return doubleNumber
// }
// console.log(doubleNumbers([1, 2, 3]));

// 10.
// function splitChars(str) {
// return str.split("")
// }
// console.log(splitChars("hello"))

// 12.
// function addIndex(arr) {
//  let calculate = arr.map((num,index,array)=> {
//   return num + index;
//  })
//  return calculate
// }
// console.log(addIndex([10, 20, 30]));


            //  7-dars-3-oy

// 1-masala
// function addToEnd(arr, value) {
//   arr.push(value)
//   return arr
// }
// console.log(addToEnd([1,2,3,4,5],9));


// 2-masala
// function removeLast(arr) {
//   arr.pop();
//   return arr
// }
// console.log(removeLast([1,2,3,4]));

// 3-masala
// function addToStart(arr, value) {
//   arr.unshift(value);
//   return arr
// }
// console.log(addToStart(["Yahshi!"],"Qale?"));

// 4-masala
// function removeFirst(arr) {
//   arr.shift();
//   return arr
// }
// console.log(removeFirst([1,2,3,4,5],));



    //    5-dars-3-oy 

//   --12-masala--
// const car = Object.freeze({
//     model: "Malibu",
// })

// function updateUser(user){
//     if (Object.isFrozen(user)) {
//         return "Frozen"
//     }else{
//         return "Not frozen"
//     }
// }

//   --15-masala--

// const book = { title: "Js Fundamentals", author:"Mirzo Aka"}

// function checkProperty (obj, key) {
//     return key in obj;
// }

// const result = checkProperty (book, "author");
// console.log(result);