// variables y constantes

//var -> no se debe utilizar
let nombre = "Juan"
const apellido = "Suarez";

console.log(nombre, apellido)
//TS
let nombre1 : String = "Juan"
const apellido2 : String = "Suarez";

console.log(nombre1, apellido2)

let cantidad:number = 256;
let cantidad2:Number = 256;
let precio:String = "Hola";

let producto: String | 'defecto' = 'Sofa';
let name:String|Number = 25;

let carrera: "administracion"|"contabilidad";

carrera = "administracion"

let isFalse:boolean = true;

isFalse = false;

console.log({producto,precio,name})
console.log(producto,precio,name)


type Juanito = "alto"|"medio"|"bajo"

let dato : Juanito ="medio"

type fecha = Date;
type cadenas = String;

type pedrito = cadenas extends String ?
true:false

let juancito: pedrito = false;

type libro1={
    titulo:"PHP",
    contenido:"asjdasjdhsjakhdk"
    fecha:new Date(),
    autor:{
        nombre:"Garcia Marquez",
        apellido:"Marquez"
    }
}
