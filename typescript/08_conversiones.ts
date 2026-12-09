const energiaRecibida ="8500";
const recargaEnergia: number = 1500;

const energiaTotal = parseInt (energiaRecibida) + recargaEnergia;
console.log(`Energia total: ${energiaTotal}`);

const energiaTotalNumero = Number (energiaRecibida) + recargaEnergia;
console.log(`Energia total: ${energiaTotalNumero}`);

const energiaTotal2 = +energiaRecibida + recargaEnergia;
console.log(`Energia total (usando operador +): ${energiaTotal2}`);

const energiaTotalString = energiaTotal.toString;
console.log(`Energia total como string: ${energiaTotalString}`);

const energiaTotalString2 = "255.7";
const energiaTotalFloat = parseFloat(energiaTotalString2) + recargaEnergia;
console.log(`Energia total (usando flotante): ${energiaTotalFloat}`);

