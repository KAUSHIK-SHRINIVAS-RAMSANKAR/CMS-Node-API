import AppLogger from '@app/core/loggers/app-logger';
import { HttpStatus, Injectable } from '@nestjs/common';
import axios from 'axios';
import { v4 as uuidv4 } from 'uuid';
import { AppConfig, AppConfigService } from '../../config/app-config.service';
import { DatabaseService } from '../../database/database.service';
import { AbstractNodesDao } from '../../database/mssql/abstract/nodes.abstract';
import { AppResponse, createResponse } from '../../shared/app-response.shared';
import { messages } from '../../shared/messages.shared';
import { AbstractNodes } from './nodes.abstract';


@Injectable()
export class NodesService implements AbstractNodes {
  private readonly _nodesTxn: AbstractNodesDao;
  private readonly _nodeId:string
  constructor(
    private readonly _loggerSvc: AppLogger,
    private readonly _dbSvc: DatabaseService,
    private readonly _appConfig:AppConfigService
  ) {
    this._nodesTxn = _dbSvc.nodesSqlTxn;
    this._nodeId=uuidv4();
  }

//#region Get File
async getFile(file: Express.Multer.File): Promise<AppResponse> {
  try {
    const {port} =  this._appConfig.get(AppConfig.APP)
    return await this._nodesTxn.updateWorkStatus(this._nodeId,`${port}`, false)
  } catch (error) {
     this._loggerSvc.error(__filename, this.getFile.name, HttpStatus.INTERNAL_SERVER_ERROR, error);
      return createResponse(HttpStatus.INTERNAL_SERVER_ERROR, messages.E2);
  }
}
//#endregion Get File

//#region Register Node
async registerNode(): Promise<AppResponse> {
  try {
     const {port} =  this._appConfig.get(AppConfig.APP)
return  await   axios.post(
        `http://localhost:8080/api/nodes/register-node`,
        {nodeId:this._nodeId,port:port }
      );
  } catch (error) {
     this._loggerSvc.error(__filename, this.getFile.name, HttpStatus.INTERNAL_SERVER_ERROR, error);
      return createResponse(HttpStatus.INTERNAL_SERVER_ERROR, messages.E2);
  }
}
//#endregion Register Node

//#region Un Register Node
async unRegisterNode(): Promise<AppResponse> {
  try {
     const {port} =  this._appConfig.get(AppConfig.APP)
return  await   axios.post(
        `http://localhost:8080/api/nodes/logout-node`,
        {nodeId:this._nodeId,port:port }
      );
  } catch (error) {
     this._loggerSvc.error(__filename, this.getFile.name, HttpStatus.INTERNAL_SERVER_ERROR, error);
      return createResponse(HttpStatus.INTERNAL_SERVER_ERROR, messages.E2);
  }
}
//#endregion Un Register Node
}
