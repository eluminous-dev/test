import { Controller, Get } from '@nestjs/common';
import { AppService } from './app.service';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get("/e1")
  endpoint1(): string {
    return this.appService.e1();
  }

  @Get("/e2")
  endpoint2(): string {
    return this.appService.e2();
  }
}
