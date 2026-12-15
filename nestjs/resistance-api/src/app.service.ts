import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  getHello(): string {
    return 'Hello Dario Guayasamin!';
  }

  getHealth(): any {
    return {
      service: 'resistance-api',
      autor: 'Dario Guayasamin',
      version: '0.0.1'
    };
  }
  createRegistroAlumnos(): any {
    return {
      nombre: 'Dalio',
      apellido: 'Guayasamin',
      carrera: 'Desarrollo de software'
    };
  }
  getUsuario(id: string): any {
    return {
      id: id,
      nombre: 'Dalio con ID',
      apellido: 'Guayasamin',
      carrera: 'Desarrollo de software'
    };
  }
  getOrdenes(estado: string, pagado: string): any {
    return {
      estado: estado,
      pagado: pagado
    };
  }
  crearPerfil(data: any): any {
    return {
      mensaje: "Registro Incluido",
      nombre: data.nombre,
      apellido: data.apellido,
      edad: data.edad,
    };
  }
  modificarPerfil(data: any, id: string): any {
    return {
      mensaje: "Registro Modificado",
      id: id,
      nombre: data.nombre,
      apellido: data.apellido,
      edad: data.edad,
    };
  }
  modificarEdadPerfil(data: any, id: string): any {
    return {
      mensaje: "Registro Modificado",
      id: id,
      nombre: 'Saul',
      apellido: 'Defas',
      edad: data.edad,
    };
  }
  borrarPerfil(id: string): any {
    return {
      mensaje: "Registro Eliminado Satisfactoriamente",
      id: id,
      nombre: 'Saul',
      apellido: 'Defas',
      edad: 70,
    };
  }
}