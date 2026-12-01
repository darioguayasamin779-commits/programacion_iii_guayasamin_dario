const numeros : number [] = [1, 2, 3, 4, 5];
console.log(`Arreglos de numeros: `, numeros);
const nombres : string [] = ["Juan", "Pedro", "Maria"];
console.log(`Arreglos de nombres: `, nombres);
const booleanos : boolean [] = [true, false, true];
console.log(`Arreglos de booleanos: `, booleanos);

// accediendo a los elementos de un arreglo
console.log("Primer numero", numeros[0]);
console.log("Segundo nombre", nombres[1]);
console.log("Tercer booleano", booleanos[2]);

//modificacion elemntos del arreglo
numeros[2]= 10;
console.log("Arreglo de numeros modificado: ", numeros);

// incluir un nuevo elemto
nombres.push("Luis");
console.log("Arreglo de nombres modificado: ", nombres);

// eliminar un elemento del arreglo
booleanos.pop();
console.log("Arreglo de booleanos modificado: ", booleanos);

// longitud de un arreglo
console.log("Longitud del arreglo de numeros: ", numeros.length);
console.log("Longitud del arreglo de nombres: ", nombres.length);
console.log("Longitud del arreglo de booleanos: ", booleanos.length);

type Producto={
    id: number;
    nombre: string;
    precio: number;
    disponible: boolean;
}
const producto1: Producto = {id: 1, nombre: "Monitor", precio: 500, disponible: true};
console.log("Producto 1: ", producto1);

const producto2: Producto = {id: 2, nombre: "Impresora", precio: 300, disponible: false};
console.log("Producto 2: ", producto2);

const producto3: Producto = {id: 3, nombre: "Teclado", precio: 50, disponible: true};
console.log("Producto 3: ", producto3);

const productos: Producto[] = [producto1, producto2, producto3];
console.log("Arreglo de productos: ", productos);

const catalogo: Array<Producto> = [
    {id: 1, nombre: "Camisetas", precio: 10.99, disponible: true},
    {id: 2, nombre: "Pantalones", precio: 20.99, disponible: false},
    {id: 3, nombre: "Zapatos", precio: 30.99, disponible: true},
];

console.log("Catalogo de productos: ", catalogo);

// accediendo a los elementos del arreglo de objetos
console.log("Catalogo de productos: ", catalogo);
if (catalogo.length > 0) {
    console.log("Primer producto: ", catalogo[0]);
    console.log("Segundo producto: ", catalogo[1]);
    console.log("Tercer producto: ", catalogo[2]);
} else {
    console.log("El catalogo de productos esta vacio");
}

// filtrando los productos disponibles
const productosDisponibles: Producto[] = catalogo.filter(producto => producto.disponible);
console.log("Productos disponibles: ", productosDisponibles);

// mapeando los nombres de los productos
const nombresProductos: string[] = catalogo.map(producto => producto.nombre);
console.log("Nombres de los productos: ", nombresProductos);