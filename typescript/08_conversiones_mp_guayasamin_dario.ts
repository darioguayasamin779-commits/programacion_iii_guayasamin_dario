const notaRecibida = "85";
const puntosExtra: number = 10;

const notaTotal = parseInt(notaRecibida) + puntosExtra;
console.log(`Nota total: ${notaTotal}`);

const notaTotalNumero = Number(notaRecibida) + puntosExtra;
console.log(`Nota total: ${notaTotalNumero}`);

const notaTotal2 = +notaRecibida + puntosExtra;
console.log(`Nota total (usando operador +): ${notaTotal2}`);

const notaTotalString = notaTotal.toString();
console.log(`Nota total como string: ${notaTotalString}`);

const promedioString = "8.75";
const promedioFloat = parseFloat(promedioString) + 0.5;
console.log(`Promedio final (usando flotante): ${promedioFloat}`);
