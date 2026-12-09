const notaLectura: number = 80;
const notaEscritura: number = 60;
const notaConversacion: number = 70;

const puntajeTotal: number = notaLectura + notaEscritura + notaConversacion;

let nivel: "Basico" | "Intermedio" | "Avanzado" | "Experto";

if (puntajeTotal < 100) {
    nivel = "Basico";
} else if (puntajeTotal >= 100 && puntajeTotal < 200) {
    nivel = "Intermedio";
} else if (puntajeTotal >= 200 && puntajeTotal < 250) {
    nivel = "Avanzado";
} else {
    nivel = "Experto";
}

console.log(`Puntaje total: ${puntajeTotal}, Nivel asignado: ${nivel}`);

const clasesTotales: number = 40;
const clasesFaltadas: number = 6;
const asistenciaMinima: number = 32;

const estadoAsistencia: string = clasesTotales - clasesFaltadas >= asistenciaMinima
    ? "Asistencia suficiente"
    : "Alerta de inasistencia";
console.log(`Estado de asistencia: ${estadoAsistencia}`);

const notaExamenFinal: number | null = null;

const notaSupletorio: number = 7;

const notaEstimada: number = notaExamenFinal ?? notaSupletorio;
console.log(`Nota estimada: ${notaEstimada}`);
