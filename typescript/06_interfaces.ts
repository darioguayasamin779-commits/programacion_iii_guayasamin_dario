type Perfil ={
    nombre: string;
    edad: number;
    correo: string;
    activo: boolean;
}

const Perfil1: Perfil = {
    nombre: "Juan",
    edad: 30,
    correo: "juan.perez@example.com",
    activo: true
};
console.log(`Perfil 1: ${Perfil1.nombre}, ${Perfil1.edad}, ${Perfil1.correo}, ${Perfil1.activo}`);

interface Producto {
    id: number;
    nombre: string;
    precio: number;
    disponible: boolean;
}

const producto1: Producto = {
    id: 1,
    nombre: "Monitor",
    precio: 500,
    disponible: true
};
console.log(`Producto 1: ${producto1.nombre}, ${producto1.precio}, ${producto1.disponible}`);

const producto2: Producto = {
    id: 2,
    nombre: "Teclado",
    precio: 50,
    disponible: false
};
console.log(`Producto 2: ${producto2.nombre}, ${producto2.precio}, ${producto2.disponible}`);

const productos: Array<Producto> = [producto1, producto2];
console.log("lista de productos:");
productos.forEach((producto) => {
    console.log(`- ${producto.nombre}, Precio: $${producto.precio}, Disponible: ${producto.disponible}`);
});
