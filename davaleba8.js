// // // 1. Დაბეჭდეთ რიცხვები 2 დან 8 მდე


let index = 2
for (index; index < 8; index++)
    console.log(index)

// // 2. 5 დან 35 - ის ჩათვლით დაბეჭდეთ ყოველი მეოთხე რიცხვი (უნდა დაიბეჭდოს 5,9,13…)


let index1 = 5 
for (index1; index1 <= 35; index1 +=4)
    console.log(index1)

// // 3. დაბეჭდეთ 3 დან 8 მდე რიცხვების ნამრავლი


let number = 1;

for (let index2 = 3; index2 < 8; index2++) {
    number = number * index2;
}
 
console.log(number)

// // 4. Გამოაცხადეთ ობიექტი person რომელსაც აქვს firstName, lastName, age და დაბეჭდეთ person-სრული სახელი ( სახელი და გვარი)

let person = {
    firstname: "Sandro",
    lastname: "Tsikvadze",
    age: 23

}
console.log(person.firstname, person.lastname)

// // 5. დაბეჭდეთ ბონუსი: თუ 
// // ხელფასი არის 1000 - ბონუსი ხელფასის 20%
// // ხელფასი არის 1000 დან 2000მდე  - ბონუსი ხელფასის 10%
// // ხელფასი არის 2000 დან 5000მდე  - ბონუსი ხელფასის 5%
// // თუ ხელფასი 5000 მეტია - ბონუსი არის 0

const salary = 1500 
let bonus = 0 
if (salary === 1000) {
    bonus = salary * 0.2
} 
else if (salary > 1000 && salary < 2000) {
    bonus = salary * 0.1
} 
else if (salary >= 2000 && salary < 5000) {
    bonus = salary * 0.05
}
else if (salary >= 5000) {
    bonus = 0
}
console.log(bonus)

// // 6. დაწერეთ მასივი fruits ელემენტებით ["Apple", "Banana", "Orange"]; დაბეჭდეთ მასივის თითოეული წევრი.


let fruits = ["Apple", "Banana", "Orange"];
for (let index3 = 0; index3 < fruits.length; index3++) 
console.log(fruits[index3])


// // 7. დაამატეთ fruits მასივის თავში Grapes და ბოლოში  Pineapples დაბეჭდეთ fruits


fruits.unshift("grapes")
fruits.push("pineapples")
console.log(fruits)

// // 8.დაბეჭდეთ 1 დან 34 მდე რიცხვების ჯამი


let sum = 0
for (let index4 = 1; index4 <34; index4++) {
    sum = sum + index4
}
console.log(sum)
