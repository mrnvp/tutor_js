// Напишите проверку, которая позволит определить, является слово палиндромом или нет.

const palindrom = 'Довод';
const word = palindrom.toLowerCase();
let isPalindrom = true;

for (let i = 0; i <= word.length / 2; i++) {
    if (word[i] !== word[word.length-1-i]) {
        isPalindrom = false;
        break;
    }
}

if (isPalindrom) {
    console.log(`Слово ${palindrom} является палиндромом`);
} else {
    console.log(`Слово ${palindrom} не является палиндромом`);
}

// Создайте новый массив и запишите в него только уникальные значения из массива arr. Выведите получившийся массив в консоль.
const arr = [1, 2, 3, 1, 5, 4, 2, 3, 5, 'they', 'don\'t', 'know', 'that', 'we', 'know', 'that', 'they', 'know' ];
let arrSet = Array.from(new Set(arr));;

console.log(arrSet);

// Запросите у пользователя любое число. 
// На основании ответа создайте массив и заполните его числами от нуля до введённого числа. 
// Не забудьте привести полученное от пользователя значение к типу number.

const userInput = +prompt("Введите любое число:");

if (isNaN(userInput)) {
    console.log("Вы ввели не число!");
} else {
    let arr = [];
    for (let i = 0; i <= userInput; i++) {
        arr.push(i);
    }
    console.log(arr);
}

// С помощью цикла нарисуйте в консоли заполненное поле для игры «Крестики-нолики». Выведите результат в консоль.

for (let i = 0; i < 3; i++) {
    const row = [];
    for (let j = 0; j < 3; j++) {
        row.push((i + j) % 2 === 0 ? 'x' : 'o');
    }
    console.log(row.join(' '));
}

// Есть объект obj. В одном из ключей объекта — массив. 
// Добавьте в новый массив arrValues значения всех ключей объекта. Если значение — массив, добавьте каждый элемент в массив arrValues.
// Выведите получившийся массив в консоль.

const obj = {
    some: 'some',
    dom: 'text',
    arr: [1, 2, 3, 4, 5],
    tom: 'there'
};

const arrValues = [];

for (let key in obj) {
    let value = obj[key];
    
    if (Array.isArray(value)) {
        arrValues.push(...value); 
    } else {
        arrValues.push(value);
    }
}

console.log(arrValues);

