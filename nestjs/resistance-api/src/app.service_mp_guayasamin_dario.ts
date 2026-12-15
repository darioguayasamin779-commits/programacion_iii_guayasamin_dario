import { Injectable } from '@nestjs/common';

@Injectable()
export class AppServiceMp {
  getHello(): string {
    return 'Hello Academia IDIOMIA!';
  }

  getHealth(): any {
    return {
      service: 'idiomia-api',
      autor: 'Dario Guayasamin',
      docentes: ['Dario', 'Tyron', 'Christian'],
      idiomas: ['Ingles', 'Frances', 'Aleman'],
      version: '0.0.1'
    };
  }
}
