console.log('1 Задание');
function createUser(id, name, email, isActive) {
    if (isActive === void 0) { isActive = true; }
    return { id: id, name: name, email: email, isActive: isActive };
}
var user1 = createUser(1, "Богдан", "inkin.b@inbox.ru", false);
var user2 = createUser(2, "Леонид", "LeonidChopp@gmail.com", true);
var user3 = createUser(3, "Илья", "IlyaPechersky.mail.ru", true);
var user4 = createUser(4, "Владислав");
console.log('Вот пользователь', user1);
console.log('Вот пользователь', user2);
console.log('Вот пользователь', user3);
console.log('Вот пользователь', user4);
console.log('======================================================================');
console.log('2 Задание');
function createBook(book) {
    return book;
}
var book1 = createBook({
    title: "48 законов власти",
    author: "Роберт Грин",
    year: 1998,
    genre: 'non-fiction'
});
var book2 = createBook({
    title: "О дивный новый мир",
    author: "Хаксли",
    genre: 'fiction'
});
console.log('Книга', book1);
console.log('Книга', book2);
console.log('======================================================================');
console.log('3 Задание');
function calculateArea(shape, param) {
    if (shape == 'circle') {
        return Math.PI * param * param;
    }
    else {
        return param * param;
    }
}
console.log('Площадь круга с радиусом 7 = ', calculateArea("circle", 7));
console.log('Площадь квадрата со стороной 3 = ', calculateArea("square", 3));
console.log('======================================================================');
console.log('4 Задание');
function getStatusColor(status) {
    if (status == 'active') {
        return 'Зеленый';
    }
    if (status == 'inactive') {
        return 'Красный';
    }
    else {
        return 'Желтый';
    }
}
console.log('active --', getStatusColor('active'));
console.log('inactive --', getStatusColor('inactive'));
console.log('new --', getStatusColor('new'));
console.log("=======================================================================");
console.log("5 задание");
var First = function (input, uppercase) {
    if (uppercase === void 0) { uppercase = false; }
    if (!input)
        return input;
    var result = input[0].toUpperCase() + input.slice(1);
    return uppercase ? result.toUpperCase() : result;
};
var Second = function (input, uppercase) {
    if (uppercase === void 0) { uppercase = false; }
    var result = input.trim();
    return uppercase ? result.toUpperCase() : result;
};
console.log('First("мир"):', First('мир'));
console.log('First("мир", true):', First('мир', true));
console.log('Second("  мир  "):', Second('  мир  '));
console.log('Second("  мир  ", true):', Second('  мир  ', true));
console.log("=======================================================================");
console.log("6 задание");
function getFirstElement(arr) {
    return arr[0];
}
var number = [1, 2, 3, 4, 5];
var animal = ['fox', 'dog', 'cat'];
var emp = [];
console.log('Первый элемент среди чисел', getFirstElement(number));
console.log('Первый элемент среди строк', getFirstElement(animal));
console.log('Пустой массив', getFirstElement(emp));
console.log("=======================================================================");
console.log("7 задание");
function findById(item, id) {
    for (var i = 0; i < item.length; i++) {
        if (item[i].id === id) {
            return item[i];
        }
    }
    return undefined;
}
var User = [
    { id: 1, name: 'Алексей' },
    { id: 2, name: 'Сергей' },
    { id: 3, name: 'Станислав' },
    { id: 4, name: 'Мария' }
];
var Book = [
    { id: 103, author: 'Алексей' },
    { id: 102, author: 'Сергей' },
    { id: 12, author: 'Станислав' },
    { id: 23, author: 'Мария' }
];
console.log('Поиск юзера с id=2', findById(User, 2));
console.log('Поиск книги с id=102', findById(Book, 102));
