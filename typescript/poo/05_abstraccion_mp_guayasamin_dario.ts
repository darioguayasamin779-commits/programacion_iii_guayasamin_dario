abstract class ModalidadCurso {
    constructor(
        public nombre: string,
        protected cupo: number,
        protected aprovechamiento: number
    ) {

    }
    abstract calcularHorasPractica(semanas: number): number;
    abstract calcularCosto(semanas: number): number;

    mostrarInformacion(): void {
        console.log(`Modalidad del curso: ${this.nombre}`);
        console.log(`Cupo: ${this.cupo}`);
        console.log(`Aprovechamiento: ${this.aprovechamiento}%`);
    }
}

class cursoPresencial extends ModalidadCurso {
    override calcularHorasPractica(semanas: number): number {
        return semanas * 6;
    }
    override calcularCosto(semanas: number): number {
        return semanas * 40;
    }
}
class cursoVirtual extends ModalidadCurso {
    override calcularHorasPractica(semanas: number): number {
        return semanas * 4;
    }
    override calcularCosto(semanas: number): number {
        return semanas * 25;
    }
}
const presencial = new cursoPresencial("Ingles presencial", 25, 90);
const virtual = new cursoVirtual("Frances virtual", 40, 75);
presencial.mostrarInformacion();
console.log(`Horas de practica en 12 semanas: ${presencial.calcularHorasPractica(12)}`);
console.log(`Costo de 12 semanas: $${presencial.calcularCosto(12)}`);
virtual.mostrarInformacion();
console.log(`Horas de practica en 12 semanas: ${virtual.calcularHorasPractica(12)}`);
console.log(`Costo de 12 semanas: $${virtual.calcularCosto(12)}`);

const virtualAleman = new cursoVirtual("Aleman virtual", 30, 80);
virtualAleman.mostrarInformacion();
console.log(`Horas de practica en 8 semanas: ${virtualAleman.calcularHorasPractica(8)}`);
console.log(`Costo de 8 semanas: $${virtualAleman.calcularCosto(8)}`);
