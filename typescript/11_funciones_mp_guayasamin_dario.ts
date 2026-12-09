function calcularHorasEstudio(horasPorDia: number, dias: number): number {
    return horasPorDia * dias;
}

const horasDiarias: number = 2; // en horas
const diasSemana: number = 5; // en dias
const horasTotales: number = calcularHorasEstudio(horasDiarias, diasSemana);
console.log(`Las horas totales de estudio a la semana son: ${horasTotales} horas`);

function calcularNotaFinal(
notaBase: number, ponderacion: number, penalizacion: number): number {
return notaBase * ponderacion - penalizacion;
}

const notaBase: number = 10; // sobre 10
const ponderacion: number = 0.85; // 85% de la nota
const penalizacion: number = 0.5; // por atrasos
const notaFinal: number = calcularNotaFinal(notaBase, ponderacion, penalizacion);
console.log(`La nota final es: ${notaFinal} puntos`);

function puedeRendirExamen(
clasesTotales: number, faltas: number, asistenciaMinima: number, nota: number, puntosExtra: number): boolean {
    const clasesAsistidas: number = clasesTotales - faltas;
    return clasesAsistidas >= asistenciaMinima && nota + puntosExtra >= 7;
}

const autorizado: boolean = puedeRendirExamen(40, 6, 32, 6.5, 1);
console.log(`El estudiante puede rendir el examen? ${autorizado ? "Si" : "No"}`);

function calcularBalanceEstudiantes(inscripciones: number, retiros: number, semanas: number):
{
    balancePorSemana: number,
    balanceTotal: number
    crecimiento: boolean
} {
    const balancePorSemana: number = inscripciones - retiros;
    const balanceTotal: number = balancePorSemana * semanas;
    const crecimiento: boolean = inscripciones > retiros;
    return { balancePorSemana, balanceTotal, crecimiento };
}

const balance = calcularBalanceEstudiantes(12, 4, 8); // en estudiantes
console.log(`Balance por semana: ${balance.balancePorSemana} estudiantes, Balance total: ${balance.balanceTotal} estudiantes, Crecimiento: ${balance.crecimiento ? "Si" : "No"}`);

interface EstadoEstudiante {
    clasesTotales: number;
    faltas: number;
    asistenciaMinima: number;
    nota: number;
    puntosExtra: number;
}

function evaluarEstadoEstudiante(estado: EstadoEstudiante): string {
    const {clasesTotales, faltas, asistenciaMinima, nota, puntosExtra} = estado;
    const puedeRendir = clasesTotales - faltas >= asistenciaMinima && nota + puntosExtra >= 7;
    if (puedeRendir) {
        return "Estudiante habilitado para el examen de certificacion";
    } else {
        return "Alerta de asistencia o nota, no puede rendir el examen";
    }
}

const estadoActual: EstadoEstudiante = {
    clasesTotales: 40,
    faltas: 6,
    asistenciaMinima: 32,
    nota: 6.5,
    puntosExtra: 1
};

const mensajeEstado = evaluarEstadoEstudiante(estadoActual);
console.log(`Estado del estudiante: ${mensajeEstado}`);

let horasDocenteDario: number = 20;
let horasAcademia: number = 60;
const cargaMaxima: number = 40;
const reservaAcademia: number = 10;

function asignarHorasDario(horasSolicitadas: number): void {
    if (!Number.isInteger(horasSolicitadas) || horasSolicitadas <= 0) {
        console.log("Cantidad de horas invalida. Debe ser un numero entero positivo.");
        return;
    } else {
        const cargaDisponible: number = cargaMaxima - horasDocenteDario;
        if (horasSolicitadas > cargaDisponible) {
            console.log(`No se pueden asignar ${horasSolicitadas} horas. Solo hay espacio para ${cargaDisponible} horas.`);
            return;
        } else if (horasAcademia - horasSolicitadas < reservaAcademia) {
            console.log(`No se pueden asignar ${horasSolicitadas} horas. La Academia necesita mantener una reserva de ${reservaAcademia} horas.`);
            return;
        } else {
            horasDocenteDario += horasSolicitadas;
            horasAcademia -= horasSolicitadas;
            console.log(`Asignacion exitosa. Horas de Dario: ${horasDocenteDario}, Horas de la Academia: ${horasAcademia}.`);
        }
        console.log(`Horas de Dario: ${horasDocenteDario}`);
    }
}
asignarHorasDario(10);
asignarHorasDario(15);

console.table({ horasDocenteDario, horasAcademia });

function calcularPrecioMatricula(precioBase: number, descuento: number, recargoMaterial?: number): number {
    let precioFinal: number = precioBase * descuento;
    if (recargoMaterial) {
        precioFinal *= recargoMaterial;
    }
    return precioFinal;
}
const precioBase: number = 200;
const descuentoBeca: number = 0.85;
const precioConMaterial: number = calcularPrecioMatricula(precioBase, descuentoBeca, 1.2);
console.log(`Precio con material didactico: ${precioConMaterial} dolares`);
const precioSinMaterial: number = calcularPrecioMatricula(precioBase, descuentoBeca);
console.log(`Precio sin material didactico: ${precioSinMaterial} dolares`);

function calcularLeccionesCompletadas(minutosDisponibles: number, palabrasPorLeccion: number, minutosPorLeccion: number = 30, minutosRepaso: number = 60): number {
    const minutosUtiles: number = Math.max(0, minutosDisponibles - minutosRepaso);
    const lecciones: number = minutosUtiles / minutosPorLeccion;
    return palabrasPorLeccion * lecciones;
}
const minutosSemana: number = 600;
const palabrasPorLeccion: number = 15;
const palabrasAprendidas: number = calcularLeccionesCompletadas(minutosSemana, palabrasPorLeccion);
console.log(`Palabras aprendidas en la semana: ${palabrasAprendidas.toFixed(2)} palabras`);
const palabrasConParametros: number = calcularLeccionesCompletadas(minutosSemana, palabrasPorLeccion, 45, 30);
console.log(`Palabras aprendidas con parametros personalizados: ${palabrasConParametros.toFixed(2)} palabras`);
