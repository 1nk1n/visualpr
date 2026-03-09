console.log('1 Задание');

interface User{
    id: number;
    name: string;
    email?: string;
    isActive: boolean;
}

function createUser(id: number, name: string, email?: string, isActive: boolean=true): User{
    return{ id, name, email, isActive};
}

const user1 = createUser(1, "Богдан", "inkin.b@inbox.ru", false);
const user2 = createUser(2, "Леонид", "LeonidChopp@gmail.com", true);
const user3 = createUser(3, "Илья", "IlyaPechersky.mail.ru", true);
const user4 = createUser(4, "Владислав",);

console.log('Вот пользователь', user1);
console.log('Вот пользователь', user2);
console.log('Вот пользователь', user3);
console.log('Вот пользователь', user4);

console.log('======================================================================');
console.log('2 Задание');

type Genre = 'fiction'|'non-fiction';
interface Book{
    title: string;
    author: string;
    year?: number;
    genre: Genre;
}

function createBook(book: Book): Book{
    return book;
}

const book1 = createBook({
    title:"48 законов власти",
    author:"Роберт Грин",
    year:1998,
    genre:'non-fiction'
});

const book2 = createBook({
    title:"О дивный новый мир",
    author:"Хаксли",
    genre:'fiction'
});

console.log('Книга', book1)
console.log('Книга', book2)

console.log('======================================================================');
console.log('3 Задание');

function calculateArea(shape: 'circle', radius: number):number;
function calculateArea(shape: 'square', side: number):number;
function calculateArea(shape: 'circle'|'square', param: number):number{
    if (shape=='circle'){
        return Math.PI * param * param;
    }
    else{
        return param * param;
    }
}

console.log('Площадь круга с радиусом 7 = ', calculateArea("circle", 7));
console.log('Площадь квадрата со стороной 3 = ', calculateArea("square", 3));

console.log('======================================================================');
console.log('4 Задание');

type Status = 'active' | 'inactive'| 'new'

function getStatusColor(status:Status): string{
    if (status == 'active'){
         return 'Зеленый';}
    if (status=='inactive'){
        return 'Красный';
    }
    else{
        return 'Желтый'
    }
}

console.log('active --', getStatusColor('active'));
console.log('inactive --', getStatusColor('inactive'));
console.log('new --', getStatusColor('new'));