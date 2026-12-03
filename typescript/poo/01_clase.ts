class robot {
    nombre : string;
    energia : number;
    constructor(nombre:string, energia:number){
        this.nombre=nombre;
        this.energia=energia;
    }
    atacar(consumo:number, reserva:number):void{
        if(consumo >this.energia){
           throw new Error(`el consumo no puede ser mayor a la energia disponible`);
        }else{
            this.energia-=consumo+ reserva;
            console.log(`${this.nombre} ha atacado, energía restante: ${this.energia}`);
        }
    }
}
const mazinger = new robot("Mazinger", 7000);
const afrodita = new robot("afrodita", 5000);
const geatMazinger = new robot("Great Mazinger", 6000);

console.log('nombre del robot:', mazinger.nombre);
console.log('energia del robot:', mazinger.energia);

mazinger.atacar(3000, 1000);