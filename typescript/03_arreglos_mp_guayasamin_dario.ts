const horasEstudio: number[] = [1, 2, 3, 4, 5];
console.log(`Arreglo de horas de estudio: `, horasEstudio);
const idiomas: string[] = ["Ingles", "Frances", "Aleman"];
console.log(`Arreglo de idiomas: `, idiomas);
const asistencias: boolean[] = [true, false, true];
console.log(`Arreglo de asistencias: `, asistencias);

// accediendo a los elementos de un arreglo
console.log("Primera hora de estudio", horasEstudio[0]);
console.log("Segundo idioma", idiomas[1]);
console.log("Tercera asistencia", asistencias[2]);

// modificacion de elementos del arreglo
horasEstudio[2] = 10;
console.log("Arreglo de horas de estudio modificado: ", horasEstudio);

// incluir un nuevo elemento
idiomas.push("Italiano");
console.log("Arreglo de idiomas modificado: ", idiomas);

// eliminar un elemento del arreglo
asistencias.pop();
console.log("Arreglo de asistencias modificado: ", asistencias);

// longitud de un arreglo
console.log("Longitud del arreglo de horas de estudio: ", horasEstudio.length);
console.log("Longitud del arreglo de idiomas: ", idiomas.length);
console.log("Longitud del arreglo de asistencias: ", asistencias.length);

type Curso = {
    id: number;
    idioma: string;
    precio: number;
    disponible: boolean;
}
const curso1: Curso = {id: 1, idioma: "Ingles", precio: 120, disponible: true};
console.log("Curso 1: ", curso1);

const curso2: Curso = {id: 2, idioma: "Frances", precio: 150, disponible: false};
console.log("Curso 2: ", curso2);

const curso3: Curso = {id: 3, idioma: "Aleman", precio: 180, disponible: true};
console.log("Curso 3: ", curso3);

const cursos: Curso[] = [curso1, curso2, curso3];
console.log("Arreglo de cursos: ", cursos);

const catalogo: Array<Curso> = [
    {id: 1, idioma: "Italiano", precio: 99.99, disponible: true},
    {id: 2, idioma: "Portugues", precio: 89.99, disponible: false},
    {id: 3, idioma: "Japones", precio: 199.99, disponible: true},
];

console.log("Catalogo de cursos: ", catalogo);

// accediendo a los elementos del arreglo de objetos
if (catalogo.length > 0) {
    console.log("Primer curso: ", catalogo[0]);
    console.log("Segundo curso: ", catalogo[1]);
    console.log("Tercer curso: ", catalogo[2]);
} else {
    console.log("El catalogo de cursos esta vacio");
}

// filtrando los cursos disponibles
const cursosDisponibles: Curso[] = catalogo.filter(curso => curso.disponible);
console.log("Cursos disponibles: ", cursosDisponibles);

// mapeando los idiomas de los cursos
const idiomasCursos: string[] = catalogo.map(curso => curso.idioma);
console.log("Idiomas de los cursos: ", idiomasCursos);
