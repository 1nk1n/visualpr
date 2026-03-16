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


console.log("=======================================================================");
console.log("5 задание");
type StringFormatter = (input: string, uppercase?: boolean) => string;
const First: StringFormatter = (input, uppercase= false)=> {
    if(!input) return input;

    let result = input[0].toUpperCase() + input.slice(1)
    return uppercase ? result.toUpperCase() : result;
};

const Second: StringFormatter = (input, uppercase = false) =>{
    let result= input.trim()
    return uppercase ? result.toUpperCase(): result;

}

console.log('First("мир"):', First('мир'));
console.log('First("мир", true):', First('мир', true));
console.log('Second("  мир  "):', Second('  мир  '));
console.log('Second("  мир  ", true):', Second('  мир  ', true));

console.log("=======================================================================");
console.log("6 задание");
function getFirstElement<T>(arr: T[]): T | undefined{
    return arr[0];
}

const number = [1,2,3,4,5];
const animal = ['fox', 'dog', 'cat'];
const emp = [];
console.log('Первый элемент среди чисел', getFirstElement(number));
console.log('Первый элемент среди строк', getFirstElement(animal));
console.log('Пустой массив', getFirstElement(emp));


console.log("=======================================================================");
console.log("7 задание");

interface HasId{
    id: number;
}

function findById<T extends HasId>(item: T[], id: number): T | undefined{
    for (let i = 0; i < item.length; i++) {
        if (item[i].id === id) {
            return item[i];
        }
    }
    return undefined;
}

interface Users extends HasId{
    name: string;
}

interface Books extends HasId{
    author: string;
}

const User: Users[] = [
    {id: 1 ,name:'Алексей'},
    {id: 2 ,name:'Сергей'},
    {id: 3 ,name:'Станислав'},
    {id: 4 ,name:'Мария'}
];

const Book: Books[] = [
    {id: 103 ,author:'Алексей'},
    {id: 102 ,author:'Сергей'},
    {id: 12 ,author:'Станислав'},
    {id: 23 ,author:'Мария'}
];

console.log('Поиск юзера с id=2', findById(User, 2))
console.log('Поиск книги с id=102', findById(Book, 102))



