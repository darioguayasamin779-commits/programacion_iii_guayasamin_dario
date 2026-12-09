let lecturaSensor: any ="8500";
lecturaSensor = 8500;
lecturaSensor = true;
lecturaSensor = null;

let lecturaSensor2: any = "8500";
let recargaEnergia: number = 1500;
const energiaTotal = lecturaSensor2 + recargaEnergia;
console.log(`Energia total: ${energiaTotal}`);
lecturaSensor2 = 8500;
const energiaTotal2 = lecturaSensor2 + recargaEnergia;
console.log(`Energia total: ${energiaTotal2}`);

const lecturaSensor3: unknown ="8500";
if(typeof lecturaSensor3 === "string"){
    const energiaTotal3 = parseInt(lecturaSensor3) + recargaEnergia;
    console.log(`Energia Total ${energiaTotal3}`);
} else {
    console.log(`lectura del sensor no es un string valido`);
}

function emergenciaReactor(mensaje: string): never {
    throw new Error(mensaje);
}

const temperatura: number = 1200;
const limiteCritico: number = 1000;
if(temperatura>limiteCritico){
    emergenciaReactor("la temperatura del reactor ha superado el limite critico");
}

console.log("el sistema de monitoreo del reactor esta funcionando correctamente");

