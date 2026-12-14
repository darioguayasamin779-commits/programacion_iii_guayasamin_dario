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
}