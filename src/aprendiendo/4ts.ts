function suma(){
    console.log("Hola mundo")
}

suma()
//funcion sin paraemtros
function suma2():string{
    return "Hola mundo"
}

console.log(suma2())

//funcion con parametros y tipo de retorno
function suma3(a:number):number{
    return a
}

console.log(suma3(5))

//manera clasica
function suma4(a:number,b:number):number{
    return a+b
}
console.log(suma4(5,20))

//manera mas rapida
const resultado = (a:number,b: number):number=>{
    return a+b
}

function funcion(a:number,b: number):number{
    return a+b
}

const resultado2 = funcion(4,5);
console.log(resultado2)

console.log(resultado(5,16))


interface Estudiante{
    nombre:string;
    apellido:string;
    edad:number;
    function: ()=>void; //void se pone cuando no se sabe que vas a retornar
}

const funcion1 = (estudiante:Estudiante, a:number)=>{
    estudiante.edad+=a
}


const estudiante25:Estudiante={
    nombre:"Juan",
    apellido:"Perales",
    edad:25,
    function(){
        console.log(`La nueva edad es ${this.edad}`)
    }
}

funcion1(estudiante25,25);

estudiante25.function()

//console.log(estudiante25.function())// no funciona por redundancia
