console.log("Academia IDIOMIA: Enumeraciones en TypeScript");
enum Idioma {
    Ingles = 'Ingles',
    Frances = 'Frances',
    Aleman = 'Aleman'
}

const idiomaFavorito: Idioma = Idioma.Frances;
console.log(`Mi idioma favorito es: ${idiomaFavorito}`);

enum EstadoMatricula {
    Activa = 1,
    Inactiva,
    Pendiente,
}

const estadoActual: EstadoMatricula = EstadoMatricula.Activa;
console.log(`El estado actual de la matricula es: ${estadoActual}`);

console.log("Uniones en TypeScript");
type CodigoEstudiante = number | string;

const codigo1: CodigoEstudiante = 2024;
console.log("Codigo 1: ", codigo1);

const codigo2: CodigoEstudiante = "IDI-2024";
console.log("Codigo 2: ", codigo2);

type ResultadoExamen = "aprobado" | "reprobado";
const resultado1: ResultadoExamen = "aprobado";
console.log("Resultado del examen: ", resultado1);

console.log("Uniones de literal Types en TypeScript");
type NivelMCER = "A1" | "A2" | "B1" | "B2" | "C1" | "C2";

const nivel1: NivelMCER = "A2";
console.log("Nivel 1: ", nivel1);

const nivel2: NivelMCER = "B2";
console.log("Nivel 2: ", nivel2);

type Calificacion = 1 | 2 | 3 | 4 | 5;
const calificacion: Calificacion = 4;
console.log("Calificacion de la clase: ", calificacion);
