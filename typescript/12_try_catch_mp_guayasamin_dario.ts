console.log("Iniciando la plataforma de matriculas de IDIOMIA...");
try {
    const registro = '{"Estudiante: "}';
    const datos = JSON.parse(registro);
    console.log("Datos del estudiante leidos correctamente:", datos);
} catch (error) {
    console.error("Error al leer los datos del estudiante:", error);
} finally {
    console.log("Cerrando la lectura de registros...");
}
console.log("Plataforma de matriculas finalizada.");

function calcularCuposRestantes(cupos: number, inscritos: number, reservados: number): number {
    if (inscritos > cupos) {
        throw new Error("Los estudiantes inscritos no pueden ser mas que los cupos disponibles.");
    }
    return cupos - inscritos - reservados;
}
try {
    const cuposRestantes = calcularCuposRestantes(25, 30, 2);
    console.log("Cupos restantes:", cuposRestantes);
} catch (error) {
    console.error("Error al calcular los cupos restantes:", error);
}
