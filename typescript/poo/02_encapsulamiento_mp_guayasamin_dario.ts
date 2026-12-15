class BolsaHorasDocente {
    private horas: number;
    private cargaMaxima: number;
    constructor(
        horas: number,
        cargaMaxima: number
    ) {
        if (!Number.isFinite(cargaMaxima) || cargaMaxima <= 0 || !Number.isFinite(horas) || horas > cargaMaxima) {
            throw new Error("Configuracion de horas invalida");
        }
        this.cargaMaxima = cargaMaxima;
        this.horas = horas;
    }
    obtenerHoras(): number {
        return this.horas;
    }
    asignarHoras(cantidad: number): void {
        if (this.horas + cantidad > this.cargaMaxima) {
            throw new Error("Carga horaria maxima superada");
        }
        this.horas += cantidad;
    }
    dictarHoras(cantidad: number): void {
        if (cantidad > this.horas) {
            throw new Error("Horas insuficientes");
        }
        this.horas -= cantidad;
    }
}

const horasDario = new BolsaHorasDocente(20, 40);
try {
    horasDario.asignarHoras(10);
    horasDario.dictarHoras(12);
    console.log(horasDario.obtenerHoras());
} catch (error) {
    if (error instanceof Error) {
        console.log(error.message);
    }
}
