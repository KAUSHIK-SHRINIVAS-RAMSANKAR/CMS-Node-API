import { AppConfigService } from '@app/config/app-config.service';
import AppLogger from '@app/core/loggers/app-logger';
import { MsSqlConstants } from '@app/database/mssql/connection/constants.mssql';
import { HttpStatus, Inject } from '@nestjs/common';
import { Sequelize } from 'sequelize-typescript';
import { AppResponse, createResponse } from '../../../shared/app-response.shared';
import { messages } from '../../../shared/messages.shared';
import { AbstractNodesDao } from '../abstract/nodes.abstract';
import { ConnectionLogs, ConnectionLogsColumns } from '../models';

export class NodesSqlDao implements AbstractNodesDao {
  constructor(
    private readonly _loggerSvc: AppLogger,
    private readonly _appConfigSvc: AppConfigService,
    @Inject(MsSqlConstants.SEQUELIZE_PROVIDER) private readonly _sequelize: Sequelize,
    @Inject(MsSqlConstants.USERS_CONNECTION_LOGS) private readonly _connectionLogs: typeof ConnectionLogs
  ) {}

  //#region Work Status
  async updateWorkStatus(nodeId: string, port: string, status: boolean): Promise<AppResponse> {
    try {
       await this._connectionLogs.update(
        { [ConnectionLogsColumns.inProcess]: status },
        { where: { [ConnectionLogsColumns.nodeId]: nodeId,[ConnectionLogsColumns.port]:port } }
      );
      return createResponse(HttpStatus.OK,messages.S5)
    } catch (error) {
      this._loggerSvc.error(__filename, this.updateWorkStatus.name, HttpStatus.INTERNAL_SERVER_ERROR, error);
      return createResponse(HttpStatus.INTERNAL_SERVER_ERROR, messages.E2);
    }
  }
  //#region Work Status
}
