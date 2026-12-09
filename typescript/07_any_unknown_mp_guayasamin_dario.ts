let respuestaFormulario: any = "85";
respuestaFormulario = 85;
respuestaFormulario = true;
respuestaFormulario = null;

let notaFormulario: any = "85";
let puntosExtra: number = 10;
const notaTotal = notaFormulario + puntosExtra;
console.log(`Nota total: ${notaTotal}`);
notaFormulario = 85;
const notaTotal2 = notaFormulario + puntosExtra;
console.log(`Nota total: ${notaTotal2}`);

const notaPlataforma: unknown = "85";
if (typeof notaPlataforma === "string") {
    const notaTotal3 = parseInt(notaPlataforma) + puntosExtra;
    console.log(`Nota total ${notaTotal3}`);
} else {
    console.log(`La nota recibida de la plataforma no es un string valido`);
}

function errorPlataforma(mensaje: string): never {
    throw new Error(mensaje);
}

const estudiantesInscritos: number = 35;
const cupoMaximo: number = 30;
if (estudiantesInscritos > cupoMaximo) {
    errorPlataforma("El numero de estudiantes inscritos supera el cupo maximo del curso");
}

console.log("La plataforma de matriculas de IDIOMIA esta funcionando correctamente");
