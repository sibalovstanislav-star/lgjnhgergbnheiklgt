// Задание 1
const book = {
    title: "Мастер и Маргарита",
    author: "Михаил Булгаков",
    year: 1967
};

console.log(book.title + " by " + book.author + " (" + book.year + ")");


// Задание 2
const student = {
    name: "Алексей",
    age: 20,
    grades: [5, 4, 3, 5, 4],
    getAverageGrade: function() {
        let sum = 0;
        for (let i = 0; i < this.grades.length; i++) {
            sum += this.grades[i];
        }
        return sum / this.grades.length;
    }
};

console.log("Студент: " + student.name);
console.log("Средний балл: " + student.getAverageGrade());


// Задание 3
const calculator = {
    a: 0,
    b: 0,
    read: function(a, b) {
        this.a = a;
        this.b = b;
        console.log("Сохранены числа: " + this.a + " и " + this.b);
    },
    sum: function() {
        return this.a + this.b;
    },
    mult: function() {
        return this.a * this.b;
    }
};

calculator.read(10, 5);
console.log("Сумма: " + calculator.sum());
console.log("Произведение: " + calculator.mult());


// Задание 4
const trafficLight = {
    currentColor: "red",
    next: function() {
        if (this.currentColor === "red") {
            this.currentColor = "green";
        } else if (this.currentColor === "green") {
            this.currentColor = "yellow";
        } else if (this.currentColor === "yellow") {
            this.currentColor = "red";
        }
        console.log("Светофор переключился на: " + this.currentColor);
    }
};

console.log("Начальный цвет: " + trafficLight.currentColor);
trafficLight.next();
trafficLight.next();
trafficLight.next();
trafficLight.next();


// Задание 5
const bankAccount = {
    owner: "Иван Петров",
    balance: 1000,
    deposit: function(amount) {
        this.balance += amount;
        console.log("Пополнение на " + amount + " руб. Текущий баланс: " + this.balance + " руб.");
    },
    withdraw: function(amount) {
        if (amount > this.balance) {
            console.log("Ошибка! Недостаточно средств. Доступно: " + this.balance + " руб.");
        } else {
            this.balance -= amount;
            console.log("Снятие " + amount + " руб. Остаток: " + this.balance + " руб.");
        }
    }
};

console.log("Владелец: " + bankAccount.owner);
bankAccount.deposit(500);
bankAccount.withdraw(300);
bankAccount.withdraw(1500);
bankAccount.deposit(200);
console.log("Итоговый баланс: " + bankAccount.balance + " руб.");


// Задание 6
const cat = {
    name: "Барсик",
    isHungry: true,
    meow: function() {
        console.log("Мяу! Меня зовут " + this.name);
    },
    feed: function() {
        if (this.isHungry) {
            this.isHungry = false;
            console.log(this.name + " поел! Теперь он сытый.");
        } else {
            console.log(this.name + " не хочет есть, он уже сытый.");
        }
    }
};

cat.meow();
cat.feed();
cat.feed();


// Задание 7
const product = {
    name: "Ноутбук",
    price: 50000,
    quantity: 10
};

const cartItem = {
    product: product,
    quantity: 2,
    getTotalPrice: function() {
        return this.product.price * this.quantity;
    }
};

console.log("Товар: " + cartItem.product.name);
console.log("Цена за шт: " + cartItem.product.price + " руб.");
console.log("Количество в корзине: " + cartItem.quantity);
console.log("Общая стоимость: " + cartItem.getTotalPrice() + " руб.");


// Задание 8
const userProfile = {
    username: "cool_coder",
    email: "coder@example.com",
    isOnline: false,
    toggleStatus: function() {
        this.isOnline = !this.isOnline;
        var status = this.isOnline ? "online" : "offline";
        console.log("Пользователь " + this.username + " теперь " + status);
    }
};

console.log("Начальный статус: " + (userProfile.isOnline ? "online" : "offline"));
userProfile.toggleStatus();
userProfile.toggleStatus();


// Задание 9
const rectangle = {
    width: 10,
    height: 10,
    getArea: function() {
        return this.width * this.height;
    },
    getPerimeter: function() {
        return 2 * (this.width + this.height);
    },
    isSquare: function() {
        return this.width === this.height;
    }
};

console.log("Ширина: " + rectangle.width + ", Высота: " + rectangle.height);
console.log("Площадь: " + rectangle.getArea());
console.log("Периметр: " + rectangle.getPerimeter());
console.log("Является квадратом? " + (rectangle.isSquare() ? "Да" : "Нет"));

rectangle.width = 15;
rectangle.height = 10;
console.log("\nПосле изменения: ширина " + rectangle.width + ", высота " + rectangle.height);
console.log("Является квадратом? " + (rectangle.isSquare() ? "Да" : "Нет"));


// Задание 10
const library = {
    books: [],
    addBook: function(book) {
        this.books.push(book);
        console.log("Книга \"" + book.title + "\" добавлена в библиотеку");
    },
    findBooksByAuthor: function(authorName) {
        const result = [];
        for (let i = 0; i < this.books.length; i++) {
            if (this.books[i].author === authorName) {
                result.push(this.books[i]);
            }
        }
        return result;
    },
    getAllTitles: function() {
        const titles = [];
        for (let i = 0; i < this.books.length; i++) {
            titles.push(this.books[i].title);
        }
        return titles;
    }
};

const book1 = { title: "Война и мир", author: "Лев Толстой", year: 1869 };
const book2 = { title: "Анна Каренина", author: "Лев Толстой", year: 1877 };
const book3 = { title: "Преступление и наказание", author: "Фёдор Достоевский", year: 1866 };
const book4 = { title: "Евгений Онегин", author: "Александр Пушкин", year: 1833 };

library.addBook(book1);
library.addBook(book2);
library.addBook(book3);
library.addBook(book4);

console.log("\nКниги Льва Толстого:");
const tolstoyBooks = library.findBooksByAuthor("Лев Толстой");
for (let i = 0; i < tolstoyBooks.length; i++) {
    console.log(" - " + tolstoyBooks[i].title + " (" + tolstoyBooks[i].year + ")");
}

console.log("\nВсе книги в библиотеке:");
const allTitles = library.getAllTitles();
for (let i = 0; i < allTitles.length; i++) {
    console.log((i + 1) + ". " + allTitles[i]);
}