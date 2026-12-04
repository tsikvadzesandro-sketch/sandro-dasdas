// 1 გამოაცხადეთ ორი ცვლადი , მიანიჭეთ მნიშვნელობები 87 და 65, დაბეჭდეთ ორი რიცხვის ჯამი
const a = 87;
const b = 65;
console.log(a + b);
// 2 გამოაცხადეთ ობიექტი student, ფროფერთებით: firstName, lastName, age, email, marks[8,6,4,12], დაბეჭდეთ student ის სახელი
const student = {
    firstName: "John",
    lastName: "Doe",
    age: 20,
    email: "john.doe@gmail.com",
    marks: [8, 6, 4, 12]
};
console.log(student.firstName)
// 3 დაბეჭდეთ student ის მესამე ქულა (4)
console.log (student.marks[2])
// 4 გამოაცხადეთ ცვლადი a, b და c. სადაც a = 23, b=a-ნახევარი, c= a-ს და b-ს ჯამი. დაბეჭდეთ c.
const x = 23;
const y = x / 2;
const z = x + y;
console.log(z);
// 5 გამოაცხადეთ მასივი phones ელემენტებით : Iphone, Samsung, Pixel, Huawei, Xiaomi და დაბეჭდეთ.
const phones = ["Iphone","Samsung","Pixel","Huawei","xiaomi"];
console.log(phones);
// 6 დაბეჭდეთ phones მასივის პირველი და ბოლო ელემენტი ( ცალ-ცალკე console.log ეგში)
console.log(phones[0]);
console.log(phones[4]);
