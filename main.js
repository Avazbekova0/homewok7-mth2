//«Обратный отсчет»

//На экран
// let number = Number(prompt("Введите число:"));

// while (number >= 1) {
//   document.write(number + "<br>");
//   number--;
// }

// document.write("Поехали!");


//Консоль
// let num = Number(prompt("Введите число"));

// while (num >= 1) {
//     console.log(num);
//     num--;
// }

// console.log("Поехали!");





//«Таблица умножения на 5»
// let num = 5;
// let i = 1;

// while (i <= 10) {
//     document.write(num + " * " + i + " = " + (num * i) + "<br>");
//     console.log(num + " * " + i + " = " + (num * i));
//     i++;
// }





//«Игра: Угадай число»
// let secret = 7;
// let num;

// do {
//     num = prompt("Угадайте число");

//     if (num === null) {
//         console.log("Игра отменена");
//         break;
//     }

//     num = Number(num);

//     if (num !== secret) {
//         console.log("Вы не угадали число. Попробуйте еще раз.");
//     }

// } while (num !== secret);

// if (num === secret) {
//     console.log("Вы угадали число! Поздравляем!");
// }
    




//«Фильтрация четных строк»
// let n = Number(prompt("Введите число"));

// if (n % 2 === 0) {
//     for (let i = 0; i < n; i++) {
//         document.write("<h1>Привет, мир!</h1>");
//     }
// } else {
//     for (let i = 0; i < n; i++) {
//         document.write("<h1>Пока, мир!</h1>");
//     }
// }





//«Калькулятор копилки»
// let num;
// let result = 0;

// do {
//     num = prompt("Введите число");

//     if (num === null || num === "") break;

//     result += Number(num);

// } while (true);

// alert("Сумма чисел: " + result);