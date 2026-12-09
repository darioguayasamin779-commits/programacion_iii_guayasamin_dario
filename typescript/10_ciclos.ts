const lecturaRadar: number []= [450, -1, 788, 0, 1200, 1500, 2000, -50, 650];

let objetivosValidos: number=0;
let objetivosEnAlcance: number=0;
let LecturasInvalidas: number=0;

for (const distancia of lecturaRadar){
    if(distancia < 0){
        LecturasInvalidas++;
        console.log(`lectura invalida: ${distancia}`);
    } else if (distancia <= 1000){
        objetivosEnAlcance++;
        console.log(`Objetivos en alcence ${distancia}`);
    } else{
        objetivosValidos++;
        console.log(`Objetivo Valido ${distancia}`);
    }
}
console.log(`Total de objetivos validos ${objetivosValidos}`);