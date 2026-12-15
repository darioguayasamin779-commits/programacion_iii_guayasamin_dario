class Docente {
    constructor(
        public nombre: string,
        protected horasDisponibles: number
    ) {

    }
    obtenerHoras(): number {
        return this.horasDisponibles;
    }
    asignarHoras(cantidad: number = 4): void {
        if (!Number.isFinite(cantidad) || cantidad <= 0) {
            throw new Error("Asignacion de horas invalida");
        }
        this.horasDisponibles += cantidad;
    }
    dictarHoras(cantidad: number = 4): void {
        if (!Number.isFinite(cantidad) || cantidad <= 0) {
            throw new Error("Horas de clase invalidas");
        }
        this.horasDisponibles -= cantidad;
    }
    ensenar(): number {
        this.dictarHoras(1);
        return 10;
    }
}

class DocenteIngles extends Docente {
    constructor(horasDisponibles: number) {
        super("Dario", horasDisponibles);
    }
    tallerGramatica(): number {
        this.dictarHoras(2);
        return 15;
    }
    override ensenar(): number {
        this.dictarHoras(4);
        return 30;
    }
}

class DocenteFrances extends Docente {
    constructor(horasDisponibles: number) {
        super("Tyron", horasDisponibles);
    }
    tallerPronunciacion(): number {
        this.dictarHoras(2);
        return 18;
    }
    override ensenar(): number {
        this.dictarHoras(3);
        return 20;
    }
}

class DocenteAleman extends Docente {
    constructor(horasDisponibles: number) {
        super("Christian", horasDisponibles);
    }
}

const docentes: Docente[] = [
    new DocenteIngles(40),
    new DocenteFrances(30),
    new DocenteAleman(35)
];
for (const docente of docentes) {
    console.log(`${docente.nombre} atendio a ${docente.ensenar()} estudiantes, horas restantes: ${docente.obtenerHoras()}`);
}
