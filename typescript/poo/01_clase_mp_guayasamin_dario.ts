class docente {
    nombre: string;
    horasDisponibles: number;
    constructor(nombre: string, horasDisponibles: number) {
        this.nombre = nombre;
        this.horasDisponibles = horasDisponibles;
    }
    dictarClase(horasClase: number, horasPreparacion: number): void {
        if (horasClase > this.horasDisponibles) {
            throw new Error(`las horas de clase no pueden ser mayores a las horas disponibles`);
        } else {
            this.horasDisponibles -= horasClase + horasPreparacion;
            console.log(`${this.nombre} ha dictado su clase, horas disponibles: ${this.horasDisponibles}`);
        }
    }
}
const dario = new docente("Dario", 40);
const tyron = new docente("Tyron", 30);
const christian = new docente("Christian", 35);

console.log('nombre del docente:', dario.nombre);
console.log('horas disponibles del docente:', dario.horasDisponibles);

dario.dictarClase(4, 1);
