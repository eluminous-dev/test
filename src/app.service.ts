import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  e1(): string {
    return 'Hello e1!';
  }

  e2(): string {
    return 'Hello e2 !!';
  }
}
