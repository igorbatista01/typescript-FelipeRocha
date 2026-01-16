//Type

type Order = {
    productId: string;
    price: number;
}

type User = {
    firstName: string 
    age: number
    email: string
    password?: string;
    orders: Order[]
    register(): string;
};

const user: User = {
    firstName: 'Igor',
    age: 49,
    email: 'alo@alo.com',
    password: 'aosdppodsa',
    orders: [{productId: '1', price: 200 }],
    register() {
        return '2';
    },
}

user.password

const printLog = (message: string) => {}
printLog(user.password!)

// Unions

type Author = {
    books: string []
}

const author: Author & User = {
    age: 2,
    books: ['2'],
    email: 'aoo',
    firstName: 'Igor',
    orders: [],
    register() {
        return 'b'
    },
};

// Interfaces

interface UserInterface {
    readonly firstName: string;
    email: string;
    login(): string
}

const emailUser: UserInterface = {
    email: 'felipe@gmail',
    firstName: 'Felipe',
    login() {
        return "a";
    }
};

interface AuthorInterface {
    books: string[]
}

const newAuthor: UserInterface & AuthorInterface = {
    email: 'author@gmail.com',
    firstName: 'Igor',
    books: [],
    login() {
        return "a";
    }
}
// emailUser.firstName = '12'

type Grade = number | string;
const grade: number | string  = 1