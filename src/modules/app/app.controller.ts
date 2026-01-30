import { AppService } from '@app/modules/app/app.service';
import { AppResponse } from '@app/shared/app-response.shared';
import { messageFactory, messages } from '@app/shared/messages.shared';
import { Controller, Get, Query } from '@nestjs/common';
import { ApiProperty } from '@nestjs/swagger';
import { IsEnum, IsOptional } from 'class-validator';

class HealthzQueryDto {
  @ApiProperty({ required: false, name: 'checkDatabase', readOnly: true, type: 'boolean' })
  @IsOptional()
  @IsEnum(['true', 'false'], { each: true, always: true, message: messageFactory(messages.W1, ['check database']) })
  readonly checkDatabase?: string;
}

@Controller()
export class AppController {
  constructor(private readonly _appService: AppService) {}

  @Get('healthz')
  async Healthz(@Query() query?: HealthzQueryDto): Promise<AppResponse> {
    return await this._appService.healthz(query.checkDatabase === 'true');
  }
}
