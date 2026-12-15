const matriculas = [
    {
        codigo: "IDI-1001",
        estudiante: "Ana",
        modalidad: "regular",
        horas: 30,
        materiales: 45
    },
    {
        codigo: "IDI-1002",
        estudiante: "Luis",
        modalidad: "intensivo",
        horas: 20,
        materiales: 120
    },
    {
        codigo: "IDI-1003",
        estudiante: "Sofia",
        modalidad: "regular",
        horas: 6,
        materiales: 30
    },
    {
        codigo: "IDI-1004",
        estudiante: "Mateo",
        modalidad: "intensivo",
        horas: 15,
        materiales: 250
    },
    {
        codigo: "IDI-1005",
        estudiante: "Valeria",
        modalidad: "conversacion",
        horas: 4,
        materiales: 0
    }
];

class MatriculaIdioma {
    public codigo: string;
    public estudiante: string;
    public modalidad: string;
    public horas: number;
    public materiales: number;
    constructor(
        codigo: string,
        estudiante: string,
        modalidad: string,
        horas: number,
        materiales: number
    ) {
        this.codigo = codigo;
        this.estudiante = estudiante;
        this.modalidad = modalidad;
        this.horas = horas;
        this.materiales = materiales;
    }
    calcularCostoClases(): number {
        let tarifa: number = 0;
        switch (this.modalidad) {
            case "regular":
                tarifa = 8;
                break;
            case "intensivo":
                tarifa = 12;
                break;
            case "conversacion":
                tarifa = 10;
                break;
            default:
                throw new Error("Modalidad no valida");
        }
        return tarifa * this.horas;
    }
    calcularSubtotal(): number {
        return this.materiales + this.calcularCostoClases();
    }
    calcularDescuento(): number {
        const subtotal = this.calcularSubtotal();
        if (subtotal >= 400) {
            return subtotal * 0.15;
        } else if (subtotal >= 200) {
            return subtotal * 0.10;
        } else {
            return 0;
        }
    }
    calcularIVA(): number {
        const baseImponible = this.calcularSubtotal() - this.calcularDescuento();
        return baseImponible * 0.15;
    }
    calcularTotal(): number {
        return this.calcularSubtotal() - this.calcularDescuento() + this.calcularIVA();
    }
}

const inscripciones: MatriculaIdioma[] = matriculas.map(
    matricula => new MatriculaIdioma(
        matricula.codigo,
        matricula.estudiante,
        matricula.modalidad,
        matricula.horas,
        matricula.materiales
    )
);
const facturas = inscripciones.map(inscripcion => ({
    codigo: inscripcion.codigo,
    estudiante: inscripcion.estudiante,
    materiales: inscripcion.materiales,
    costoClases: inscripcion.calcularCostoClases(),
    subTotal: inscripcion.calcularSubtotal(),
    descuento: inscripcion.calcularDescuento(),
    iva: inscripcion.calcularIVA(),
    total: inscripcion.calcularTotal()
}));
console.table(facturas);

type Factura = typeof facturas[number];
let totalFacturasFor: number = 0;
let facturaMayorFor: Factura | undefined;

for (const factura of facturas) {
    console.log("codigo: ", factura.codigo);
    console.log("estudiante: ", factura.estudiante);
    console.log("materiales: ", factura.materiales);
    console.log("costo de clases: ", factura.costoClases);
    console.log("subtotal: ", factura.subTotal);
    console.log("descuento: ", factura.descuento);
    console.log("iva: ", factura.iva);
    console.log("total: ", factura.total);
    totalFacturasFor += factura.total;
    if (!facturaMayorFor || factura.total > facturaMayorFor.total) {
        facturaMayorFor = factura;
    }
}
const totalFacturas = facturas.reduce((acumulador, factura) => acumulador + factura.total, 0);
console.log("Total facturado:", totalFacturas.toFixed(2));
console.log("Total facturado con for:", totalFacturasFor.toFixed(2));
const promedioFacturacion: number = totalFacturas / facturas.length;
console.log("Promedio de facturacion:", promedioFacturacion.toFixed(2));

const mayorFactura = facturas.reduce((mayor, actual) => {
    if (actual.total > mayor.total) {
        return actual;
    } else {
        return mayor;
    }
});
console.log("Matricula con mayor monto: Codigo:", mayorFactura.codigo, "Estudiante:", mayorFactura.estudiante);
if (facturaMayorFor) {
    console.log("Matricula con mayor monto con for: Codigo:", facturaMayorFor.codigo, "Estudiante:", facturaMayorFor.estudiante);
}

let contadorRegular: number = 0;
let contadorIntensivo: number = 0;
let contadorConversacion: number = 0;
for (const matricula of matriculas) {
    if (matricula.modalidad === "regular") {
        contadorRegular++;
    } else if (matricula.modalidad === "intensivo") {
        contadorIntensivo++;
    } else if (matricula.modalidad === "conversacion") {
        contadorConversacion++;
    }
}
console.log("Total de matriculas modalidad regular: ", contadorRegular);
console.log("Total de matriculas modalidad intensivo: ", contadorIntensivo);
console.log("Total de matriculas modalidad conversacion: ", contadorConversacion);

const estudiantesConDescuento: Factura[] = facturas.filter(factura => factura.descuento > 0);
const reporteDescuento = estudiantesConDescuento.map(
    factura => ({
        codigo: factura.codigo,
        estudiante: factura.estudiante,
        descuento: factura.descuento
    })
);
console.table(reporteDescuento);
