// Tipos basicos:
let age: number = 5;
const firstName: String ='Felipe'
const isValid: boolean = true
let idk: any = 5

idk = "12";
idk = true;

const ids: number[] = [1, 2, 3, 4, 5]
const booleans: boolean[] = [true, false, false, true, true, true, false]
const names: string[] = ['', 'José', 'da Silva Sauro']

// Tupla Tupple
const person: [number, string] = [1, '1,']

// Lista de Tupla
const people: [number, string] [] = [
    [1, ''], person,
]


// Intersections
const productId: string | number | boolean = false

// Enum
enum Direction {
    Up = 1,
    Down = 2,
    Left = 'Esquerda'
}

const direction = Direction.Left;

// Type Assertions
const productName: any = 'Boné';

// let itemId = productName as string;
let itemId = <string>productName;

console.log(direction)

