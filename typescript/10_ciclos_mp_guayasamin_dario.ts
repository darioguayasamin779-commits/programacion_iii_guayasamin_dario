const puntajesExamen: number[] = [45, -1, 78, 0, 92, 100, 120, -5, 65];

let estudiantesDestacados: number = 0;
let estudiantesAprobados: number = 0;
let puntajesInvalidos: number = 0;

for (const puntaje of puntajesExamen) {
    if (puntaje < 0 || puntaje > 100) {
        puntajesInvalidos++;
        console.log(`Puntaje invalido: ${puntaje}`);
    } else if (puntaje < 90) {
        estudiantesAprobados++;
        console.log(`Puntaje registrado ${puntaje}`);
    } else {
        estudiantesDestacados++;
        console.log(`Estudiante destacado ${puntaje}`);
    }
}
console.log(`Total de estudiantes destacados ${estudiantesDestacados}`);
console.log(`Total de puntajes registrados ${estudiantesAprobados}`);
console.log(`Total de puntajes invalidos ${puntajesInvalidos}`);
