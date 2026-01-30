import AppLogger from '@app/core/loggers/app-logger';
import { MsSqlConstants } from '@app/database/mssql/connection/constants.mssql';
import { AppResponse, createResponse } from '@app/shared/app-response.shared';
import { messages } from '@app/shared/messages.shared';
import { HttpStatus, Inject, Injectable } from '@nestjs/common';
import { Sequelize } from 'sequelize-typescript';

@Injectable()
export class AppService {
  constructor(
    private readonly _logger: AppLogger,
    @Inject(MsSqlConstants.SEQUELIZE_PROVIDER) private readonly _sequelize: Sequelize
  ) {}

  async healthz(checkDatabase?: boolean): Promise<AppResponse> {
    try {
      if (checkDatabase) await this._sequelize.authenticate();

      return createResponse(HttpStatus.OK, checkDatabase ? messages.S3 : messages.S2);
    } catch (error) {
      this._logger.info(__filename, this.healthz.name, HttpStatus.INTERNAL_SERVER_ERROR, error);
      return createResponse(HttpStatus.INTERNAL_SERVER_ERROR, messages.E2);
    }
  }
}
