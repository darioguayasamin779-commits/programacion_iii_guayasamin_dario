type Horario = [number, number];
const claseIngles: Horario = [8, 10];
console.log(`Horario de Ingles: `, claseIngles);

const claseFrances: Horario = [14, 16];
console.log(`Horario de Frances: `, claseFrances);

// Accediendo a los elementos de la tupla
console.log(`Hora de inicio: `, claseIngles[0]);
console.log(`Hora de fin: `, claseIngles[1]);

// Modificando los elementos de la tupla
claseIngles[0] = 9;
claseIngles[1] = 11;
console.log(`Horario de Ingles modificado: `, claseIngles);

// Longitud de la tupla
console.log(`Longitud de la tupla: `, claseIngles.length);

type Habilidades = [number, number, number];
const evaluacion: Habilidades = [90, 75, 80];
console.log(`Evaluacion: `, evaluacion);

// accediendo a los elementos de la tupla
console.log(`Lectura: `, evaluacion[0]);
console.log(`Escritura: `, evaluacion[1]);
console.log(`Conversacion: `, evaluacion[2]);

const a: [string, number] = ["Dario", 5];
console.log("Tupla a: ", a);

// Accediendo a los elementos de la tupla
console.log("Etiqueta: ", a[0]);
console.log("Valor: ", a[1]);

// Modificando los elementos de la tupla
a[0] = "Tyron";
a[1] = 3;
console.log("Tupla a modificada: ", a);

const palabrasAprendidas: number = 120;
const semanas: number = 4;
const promedioResultado: [number, string] = semanas === 0
? [0, "Error: Division por cero"]
: [palabrasAprendidas / semanas, "exitoso"];
const [resultado, estado] = promedioResultado;
if (estado === "exitoso") {
    console.log("Palabras aprendidas por semana: ", resultado);
}
console.log("Resultado del promedio: ", resultado, "estado", estado);
