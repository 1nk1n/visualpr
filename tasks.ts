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