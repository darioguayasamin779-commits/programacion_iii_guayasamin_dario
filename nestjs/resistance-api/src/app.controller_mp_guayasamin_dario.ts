import { Controller, Get } from '@nestjs/common';
import { AppServiceMp } from './app.service_mp_guayasamin_dario';

@Controller('idiomia')
export class AppControllerMp {
  constructor(private readonly appServiceMp: AppServiceMp) {}

  @Get()
  getHello(): string {
    return this.appServiceMp.getHello();
  }

  @Get('health')
  getHealth(): any {
    return this.appServiceMp.getHealth();
  }
}
