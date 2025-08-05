const carreras:string[]=['Contabilidad','Ing de software','Administracion']

interface Estudiante{
    name:String;
    apellido:String;
    carrera:String[];
    edad?:number
}

type estudiante={
    name:String;
    apellido:String;
    carrera:String[];
    edad?:number
}
const estudiante1:Estudiante={
    name:"Juan",
    apellido:"Pedro",
    direcciones:["Jr manco capac","Asamblea"],
    edad:25,
    carrera:"Administracion",
}
estudiante1.name = "Isabel"
estudiante1.apellido = "Avellaneda"

console.table(estudiante1)

type autor={
    name:string;
    age:number;
    email:string;
    readonly type:"extranjero"|"nacional"
}
type capitulos={
    name:string;
    date:Date;
}
type volumenes={
    [keyof:string]:capitulos
}
type libro ={
    titulo:string;
    contenido:string;
    date:Date;
    autor:autor;
    volumenes:volumenes;
    categoria?:string
}

//Ejercicio

let estudiante2:datos_principales = {
    nombre: "Juan",
    apellido: "Suarez",
    edad:25,
    carrera:"Ing de Software",
    lenguajes: ["java","Python","Javasript"],
    Semestre:{
        VI:{
            cursos:{
                nombre:"Lenguaje de programacion",
                tipo:"Programacion"
            }
        },
        V:{
            cursos:{
                nombre:"Desarrollo Humano",
            }
        }
    },
    fecha_inicio: new Date,
    direcciones:["Direccion1","Direccion2"],
    trabajos:{
    trabajo1:"libreria",
    trabajo2:"repartir",
    trabajo3:"trasladar",
    trabajo4:"programar",
    trabajo5:"hotel",
    trabajo6:"colegio"
    }
}
type trabajos={
    [keyof:string]:string
}

type datos_principales = {
    nombre:String;
    apellido:String;
    edad:number,
    carrera:"Ing de Software"|"Contabilidad",
    lenguajes:string[],
    Semestre: sem
    fecha_inicio:Date,
    direcciones:string[]
    trabajos:trabajos
}
type cursos={
    nombre:string;
    tipo?:"Programacion"|"Basico";
}
type semestres={
    cursos:cursos
}
type sem={
    [keyof:string]:semestres
}
console.table(estudiante2)