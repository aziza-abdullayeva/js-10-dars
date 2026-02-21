//Array mathods
const arr = [1 ,2 , 3, 4]

//push - arrayga yangi element qo'shish (oxirga)
arr.push(5)
console.log(arr);
 
//pop - arrayning oxirgi elementini o'chiradi
arr.pop()
console.log(arr, 'pop');

//unshift -arrayga yangi element qo'shish (boshiga)
arr.unshift(0)
console.log(arr);

//shift - arrayning birinchi elementini o'chiradi
arr.shift()
console.log(arr);

//delete -index bo'yicha array elementlarini o'chiradi
delete arr[0]
console.log(arr);

//slice -array elementlarini index bo'yicha nusxalaydi
const newArr = arr.slice(0,2)
console.log(newArr);
//splice- array elementlarini index bo'yicha o'zgartiradi
//p-place - replace
arr.splice(1 ,2, 'test ', true)
console.log(arr.reverse());