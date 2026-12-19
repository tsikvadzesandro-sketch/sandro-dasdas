// 1. დაწერეთ ფუნქცია რომელსაც გადასცემ ორ რიცხვს (m,n) და დააბრუნებს რომელიც მეტია იმ რიცხვს , თუ რიცხვები ტოლია დააბრუნებს 0 -ს
function number(m, n) {
    if (m > n) {
        return m;
    } else if (n > m) {
        return n;
    } else {
        return 0;
    }
}
const result = number(7,4);
console.log(result);


// 2. დაწერეთ ფუნქცია რომელსაც გადასცემთ ორ ცვლადს(რიცხვს), დააბრუნეთ რიცხვების ჯამი
function sum(a, b) {
    return a + b;
}
const result1 = sum(7, 14);
console.log(result1);


// 3. დაწერეთ ფუნქცია რომელიც დააბეჭდავს თქვენ სახელს და გვარს ( ფუნქციას არ აქვს პარამეტრი)
function name() {  
      console.log("Sandro TsikvadZe")
}
name();


// 4. დაწერეთ ფუნქცია ორი პარამეტრით : firstname და lastname დააბრუნეთ სრული სახელი და დაბეჭდეთ ( ფუნქცია აბრუნებს სრულ სახელს და ფუნქციის გარეთ ბეჭდავთ)
function name1(firstname, lastname) {
    return firstname + " " + lastname;
}
const result2 = name1("Sandro","Tsikvadze");
console.log(result2);


// 5. Დაწერეთ ფუნქცია რომელსაც გადასცემთ ერთ რიცხვს (n) და ფუნქციამ უნდა დააბრუნოს 1 დან ამ რიცხვამდე  (n-მდე) რიცხვების ნამრავლი ( ანუ თუ რიცხვი არის 3 ფუნქციამ უნდა დააბრუნოს 1*2*3 -ის მნიშვნელობა, დაგჭირდებათ ახალი ცვლადის გამოცხადება ფუნქციის შიგნით რომელსაც მიანიჭებთ ნამრავლის მნიშვნელობას. Პ.ს. გამოიყენეთ თქვენთვის სასურველი ციკლი)
function multiply(n) {
    let num = 1;
    for (let index = 1; index < n ; index++) {
        num = num * index;
    }
    return num;
}
let result3 = multiply(17);
console.log(result3);


// 6. დაბეჭდეთ  სტუდენტის სრული სახელი და ასაკი (სახელი+გვარი+ასაკი  გამოიყენეთ student ობიექტის მეთოდი)
let student = {
    firstName: "sandro",
    lastName: "Tsikvadze",
    age: 23,
    scores: [4, 7, 5, 3, 2],
FullName: function() {
    return this.firstName + " " + this.lastName + " " + this.age
}
}
console.log(student.FullName());

// 7. Დაწერეთ ფუნქცია რომელსაც გადასცემთ სტუდენტის ქულებს ( scores) და ფუნქცია დააბრუნებს  ქულების ჯამს
function sumscores(scores) {
    let sum = 0;
    for (let index = 0; index < scores.length; index++) {
        sum= sum + scores[index];
    }
    return sum;
}
let result4 = sumscores(student.scores);
console.log(result4)

// 8. დაბეჭდეთ სტუდენტის სახელი და ასაკი ცალცალკე(ფუნქციისა და მეთოდის გარეშე)
console.log(student.firstName);
console.log(student.age);