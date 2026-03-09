console.log('1 Задание');

interface User{
    id: number;
    name: string;
    email: string;
    isActive: boolean;
}

function createUser(id: number, name: string, email: string, isActive: boolean): User{
    return{ id, name, email, isActive};
}

const user1 = createUser(1, "Богдан", "inkin.b@inbox.ru", false);
const user2 = createUser(2, "Леонид", "LeonidChopp@gmail.com", true);
const user3 = createUser(3, "Илья", "IlyaPechersky.mail.ru", true);
const user4 = createUser(4, "Владислав", "Vlad785.P@mail.en", false);

console.log('Вот пользователь', user1);
console.log('Вот пользователь', user2);
console.log('Вот пользователь', user3);
console.log('Вот пользователь', user4);