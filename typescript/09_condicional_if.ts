const potenciaOfensiva: number= 80;
const potenciaBlindaje: number= 60;
const proximidad: number= 70;

const nivelAmenaza: number = potenciaOfensiva+potenciaBlindaje+proximidad;

let clasificacion:"Baja"| "Media"| "Alta"| "Critica";

if (nivelAmenaza < 100){
    clasificacion = "Baja";
} else if (nivelAmenaza >= 100 && nivelAmenaza < 200 ){
    clasificacion = "Media";
} else if (nivelAmenaza >= 200 && nivelAmenaza < 300 ){
    clasificacion = "Alta";
} else {
    clasificacion = "Critica"
}   

console.log (`Nivel amenaza: ${nivelAmenaza}, Clasificacion: ${clasificacion}`);

const energia: number = 7000;
const consumoVuelo: number = 3000;
const reservaEnergia: number = 1000;

const estadoVuelo: string = energia - consumoVuelo >= reservaEnergia
    ? "Vuelo seguro"
    : "Alerta de energia";
console.log(`estado del vuelo: ${estadoVuelo}`);

const produccionSensor: number | null = null;

const produccionEmergencia: number = 1500;

const produccionEstimada: number = produccionSensor ?? produccionEmergencia;
console.log(`Produccion estimada: ${produccionEstimada}`);