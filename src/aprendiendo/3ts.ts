let usuario: [string, number, boolean];
usuario = ["Juan", 25, true];

let usuario2: [string, number, boolean?];
usuario2 = ["Juan", 25];

let usuario3: [string, boolean, ...number[]];
usuario3 = ["Juan", true, 25, 23, 15, 18, 26, 36, 152];

type user = [string, boolean, ...number[]];
let usuario4: user = ["pedrito", false, 25];

type user2 = [string, ...boolean[], number];
let usuario5: user2 = ["Hola", true, false, true, 21];

let nombre:readonly string[] = ["juan","predro"]
console.log(nombre);

type array = Readonly<string[]>;
type array2 = Readonly<[string,number]>;

let array3 : array2 = ["Hola", 25]

type valores = "alto"|"medio"|"bajo";

enum valores1{
    Alto,
    Medio,
    Bajo
}

enum valores2{
    Alto=2,
    Medio,
    Bajo
}

export enum valores3{
    Alto="Administrador",
    Medio="Almacenero",
    Bajo="Empleado"
}

type Empleado={
    name:string
    apellido:string
    cargo:valores3
}

const empleado1: Empleado ={
    name:"Juan",
    apellido:"Fernandez",
    cargo:valores3.Alto
}
console.log(empleado1)

