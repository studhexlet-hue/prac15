// ========== ЗАДАНИЕ 1: Класс «Человек» ==========
class Person {
    constructor(name, age) {
        this.name = name;
        this.age = age;
    }

    introduce() {
        console.log(`Привет, я ${this.name}, мне ${this.age} лет.`);
    }
}

console.log('--- Задание 1 ---');
const person1 = new Person('Анна', 25);
const person2 = new Person('Максим', 30);
person1.introduce();
person2.introduce();

// ========== ЗАДАНИЕ 2: Класс «Прямоугольник» ==========
class Rectangle {
    constructor(width, height) {
        this.width = width;
        this.height = height;
    }

    getArea() {
        return this.width * this.height;
    }

    getPerimeter() {
        return 2 * (this.width + this.height);
    }
}

console.log('\n--- Задание 2 ---');
const rect = new Rectangle(5, 10);
console.log('Площадь:', rect.getArea());
console.log('Периметр:', rect.getPerimeter());

// ========== ЗАДАНИЕ 3: Класс «Счётчик» ==========
class Counter {
    constructor() {
        this.count = 0;
    }

    increment() {
        this.count++;
    }

    decrement() {
        this.count--;
    }

    getValue() {
        return this.count;
    }
}

console.log('\n--- Задание 3 ---');
const counter = new Counter();
counter.increment();
counter.increment();
counter.increment();
counter.decrement();
console.log('Текущее значение счётчика:', counter.getValue());

// ========== ЗАДАНИЕ 4: Класс «Книга» ==========
class Book {
    constructor(title, author, year) {
        this.title = title;
        this.author = author;
        this.year = year;
    }

    getInfo() {
        return `${this.title} (${this.year}) — ${this.author}`;
    }
}

console.log('\n--- Задание 4 ---');
const book1 = new Book('Война и мир', 'Лев Толстой', 1869);
const book2 = new Book('Преступление и наказание', 'Фёдор Достоевский', 1866);
const book3 = new Book('Мастер и Маргарита', 'Михаил Булгаков', 1967);
console.log(book1.getInfo());
console.log(book2.getInfo());
console.log(book3.getInfo());

// ========== ЗАДАНИЕ 5: Класс «Таймер обратного отсчёта» ==========
class CountdownTimer {
    constructor(seconds) {
        this.seconds = seconds;
        this.intervalId = null;
    }

    start() {
        this.intervalId = setInterval(() => {
            if (this.seconds > 0) {
                console.log(this.seconds);
                this.seconds--;
            } else {
                console.log('Время вышло!');
                clearInterval(this.intervalId);
            }
        }, 1000);
    }

    reset(newSeconds) {
        this.seconds = newSeconds;
        if (this.intervalId) {
            clearInterval(this.intervalId);
            this.intervalId = null;
        }
    }
}

console.log('\n--- Задание 5 ---');
const timer = new CountdownTimer(5);
timer.start(); // каждую секунду будет выводить 5,4,3,2,1, затем "Время вышло!"
// Чтобы не мешать выводу остальных заданий, можно закомментировать, но для демонстрации оставим.
// Примечание: таймер работает асинхронно, остальной код выполнится сразу.

// ========== ЗАДАНИЕ 6: Класс «Корзина покупок» ==========
class ShoppingCart {
    constructor() {
        this.items = [];
    }

    addItem(item) {
        this.items.push(item);
    }

    removeItem(item) {
        const index = this.items.indexOf(item);
        if (index !== -1) {
            this.items.splice(index, 1);
        }
    }

    getTotalItems() {
        return this.items.length;
    }

    showItems() {
        console.log('Товары в корзине:', this.items.join(', '));
    }
}

console.log('\n--- Задание 6 ---');
const cart = new ShoppingCart();
cart.addItem('Хлеб');
cart.addItem('Молоко');
cart.addItem('Яйца');
cart.removeItem('Молоко');
console.log('Общее количество товаров:', cart.getTotalItems());
cart.showItems();

// ========== ЗАДАНИЕ 7: Класс «Пароль» ==========
class Password {
    constructor(value) {
        this.value = value;
    }

    isValid() {
        return this.value.length >= 8;
    }

    mask() {
        const firstThree = this.value.slice(0, 3);
        const stars = '*'.repeat(this.value.length - 3);
        return firstThree + stars;
    }
}

console.log('\n--- Задание 7 ---');
const pass1 = new Password('qwerty');
const pass2 = new Password('strongP@ss123');
console.log('Пароль "qwerty" валидный?', pass1.isValid());
console.log('Маска:', pass1.mask());
console.log('Пароль "strongP@ss123" валидный?', pass2.isValid());
console.log('Маска:', pass2.mask());

// ========== ЗАДАНИЕ 8: Класс «Календарь» ==========
class SimpleCalendar {
    constructor(day, month, year) {
        this.day = day;
        this.month = month;
        this.year = year;
    }

    getDateTime() {
        const d = String(this.day).padStart(2, '0');
        const m = String(this.month).padStart(2, '0');
        const y = String(this.year).padStart(4, '0');
        return `${d}.${m}.${y}`;
    }
}

console.log('\n--- Задание 8 ---');
const date1 = new SimpleCalendar(5, 3, 2023);
const date2 = new SimpleCalendar(15, 11, 1999);
const date3 = new SimpleCalendar(1, 1, 2000);
console.log(date1.getDateTime());
console.log(date2.getDateTime());
console.log(date3.getDateTime());

// ========== ЗАДАНИЕ 9: Класс «Калькулятор» ==========
class Calculator {
    calculate(a, b, operation) {
        switch (operation) {
            case '+':
                return a + b;
            case '-':
                return a - b;
            case '*':
                return a * b;
            case '/':
                return a / b;
            default:
                return null;
        }
    }
}

console.log('\n--- Задание 9 ---');
const calc = new Calculator();
console.log('10 + 5 =', calc.calculate(10, 5, '+'));
console.log('10 - 5 =', calc.calculate(10, 5, '-'));
console.log('10 * 5 =', calc.calculate(10, 5, '*'));
console.log('10 / 5 =', calc.calculate(10, 5, '/'));
console.log('10 % 5 =', calc.calculate(10, 5, '%')); // не поддерживается -> null

// ========== ЗАДАНИЕ 10: Класс «Игрок» ==========
class Player {
    constructor(name, health = 100, level = 1) {
        this.name = name;
        this.health = health;
        this.level = level;
    }

    takeDamage(amount) {
        this.health -= amount;
        if (this.health < 0) this.health = 0;
    }

    heal(amount) {
        this.health += amount;
        if (this.health > 100) this.health = 100;
    }

    levelUp() {
        this.level++;
    }
}

console.log('\n--- Задание 10 ---');
const player = new Player('Артур');
console.log('Начальное состояние:', player.name, 'здоровье:', player.health, 'уровень:', player.level);

player.takeDamage(30);
console.log('После урона 30:', player.health);

player.heal(20);
console.log('После лечения 20:', player.health);

player.levelUp();
console.log('После повышения уровня:', player.level);

player.takeDamage(100);
console.log('После мощного удара (100):', player.health);
player.heal(50);
console.log('Лечение после 0:', player.health); // должно стать 50, но не превышает 100