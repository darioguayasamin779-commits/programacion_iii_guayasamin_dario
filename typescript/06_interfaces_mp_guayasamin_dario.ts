type Estudiante = {
    nombre: string;
    edad: number;
    correo: string;
    activo: boolean;
}

const estudiante1: Estudiante = {
    nombre: "Dario",
    edad: 21,
    correo: "dario@idiomia.edu",
    activo: true
};
console.log(`Estudiante 1: ${estudiante1.nombre}, ${estudiante1.edad}, ${estudiante1.correo}, ${estudiante1.activo}`);

interface Curso {
    id: number;
    idioma: string;
    precio: number;
    disponible: boolean;
}

const curso1: Curso = {
    id: 1,
    idioma: "Ingles",
    precio: 120,
    disponible: true
};
console.log(`Curso 1: ${curso1.idioma}, ${curso1.precio}, ${curso1.disponible}`);

const curso2: Curso = {
    id: 2,
    idioma: "Aleman",
    precio: 180,
    disponible: false
};
console.log(`Curso 2: ${curso2.idioma}, ${curso2.precio}, ${curso2.disponible}`);

const cursos: Array<Curso> = [curso1, curso2];
console.log("Lista de cursos:");
cursos.forEach((curso) => {
    console.log(`- ${curso.idioma}, Precio: $${curso.precio}, Disponible: ${curso.disponible}`);
});
