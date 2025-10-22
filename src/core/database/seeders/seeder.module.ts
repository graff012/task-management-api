import {
  Injectable,
  Logger,
  OnModuleDestroy,
  OnModuleInit,
} from '@nestjs/common';
import { PrismaService } from '../prisma.service';
import { ConfigService } from '@nestjs/config';

@Injectable()
export class SeederService implements OnModuleInit {
  private logger: Logger;
  constructor(
    private readonly prismaService: PrismaService,
    private readonly configService: ConfigService
  ) {
    this.logger = new Logger(SeederService.name);
  }

  async sendAll(){
    await this.sendUser
  }

  async sendUser {}
}
