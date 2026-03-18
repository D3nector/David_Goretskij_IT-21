/////////111111111111///////////
//Оголошення змінних
let age = 17;
let price = 16.99;
let userName = "David";
let isStudent = true;

console.log(typeof age, typeof price, typeof userName, typeof isStudent);

//Зміна значень та перевірка typeof
age = "Seventeen"; 
console.log(typeof age);

//Перетворення типів
let numStr = "50";
let convertedNum = Number(numStr);
console.log(10 + "5");
console.log(Number(true));

//Об'єкт та JSON
const userObj = {
    name: "David",
    age: 18,
    isActive: true
};
console.log(JSON.stringify(userObj));

////////////222222222222222//////////

// Введення трьох чисел
let a = Number(prompt("2Введіть перше число"));
let b = Number(prompt("2Введіть друге число"));
let c = Number(prompt("2Введіть третє число"));

//Середнє арифметичне
let average = (a + b + c) / 3;
console.log("Середнє арифметичне:", average);

//Арифметичні операції
let modA = Math.abs(a);
let ceilB = Math.ceil(b);
let floorC = Math.floor(c);
let powerA = a ** 2;

console.log("Модуль числа:", modA);
console.log("Округлення вгору:", ceilB);
console.log("Округлення вниз:", floorC);
console.log("Число у квадраті:", powerA);

//Перевірка ділення
let divisor = 5;
let results = [modA, ceilB, floorC, powerA];

results.forEach(r => {
  if (r % divisor === 0) {
    console.log(r + " ділиться на " + divisor);
  } else {
    console.log(r + " не ділиться на " + divisor);
  }
});

//Перевірка трикутника
if (a + b > c && a + c > b && b + c > a) {
  console.log("Трикутник може існувати");
} else {
  console.log("Трикутник не може існувати");
}

///////////333333333333//////////

// Введення трьох значень
let x = Number(prompt("3Введіть перше значення"));
let y = Number(prompt("3Введіть друге значення"));
let z = Number(prompt("3Введіть третє значення"));

//Знаходимо найбільше і найменше число
let max = Math.max(x, y, z);
let min = Math.min(x, y, z);

console.log("Найбільше число:", max);
console.log("Найменше число:", min);

//Перевірка чи хоча б одне число парне
let hasEven = (x % 2 === 0) || (y % 2 === 0) || (z % 2 === 0);
console.log("Хоча б одне число парне:", hasEven);

//Складна умова
let condition = (x > y) && (y < z);
console.log("x > y і y < z:", condition);

//Перевірка чи число просте
let num = Number(prompt("3.1Введіть число для перевірки на просте"));

let isPrime = true;

if (num <= 1) {
  isPrime = false;
} else {
  for (let i = 2; i < num; i++) {
    if (num % i === 0) {
      isPrime = false;
      break;
    }
  }
}

console.log("Число", num, "просте:", isPrime);


///////////////Завдання 4/////////////


let username = prompt("Ваше ім'я:");
let birthYear = Number(prompt("Рік народження:"));
let city = prompt("Ваше місто:");

let currentYear = new Date().getFullYear();
let userAge = currentYear - birthYear;

let category = "";
if (userAge < 12) category = "дитина";
else if (userAge < 18) category = "підліток";
else if (userAge < 60) category = "дорослий";
else category = "літня людина";

alert(`${userName}, вам ${userAge} р. Ви — ${category}.`);

if (city.toLowerCase() === "київ") {
    alert("Ви живете в столиці!");
}