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
}

class DocenteIngles extends Docente {
    constructor(horasDisponibles: number) {
        super("Dario", horasDisponibles);
    }
    clubConversacion(): number {
        const horasClub = 3;
        this.dictarHoras(horasClub);
        return 25;
    }
    tallerGramatica(): number {
        this.dictarHoras(2);
        return 15;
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
}

const dario = new DocenteIngles(40);
const tyron = new DocenteFrances(30);
console.log(`Estudiantes en el club de conversacion de ${dario.nombre}:`, dario.clubConversacion());
console.log(`Estudiantes en el taller de pronunciacion de ${tyron.nombre}:`, tyron.tallerPronunciacion());
console.log(`Horas restantes de ${dario.nombre}:`, dario.obtenerHoras());
