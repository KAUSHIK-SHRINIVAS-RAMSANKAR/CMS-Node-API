import { AppConfig, AppConfigService } from '@app/config/app-config.service';
import { HttpStatus, Injectable, LoggerService, LogLevel } from '@nestjs/common';
import { createLogger, format, Logger, transports } from 'winston';
import { extensions, winstonAzureBlob } from 'winston-azure-blob';

const enum WinstonLogLevel {
  INFO = 'info',
  LOG = 'log',
  ERROR = 'error',
  WARN = 'warn',
  VERBOSE = 'verbose',
  DEBUG = 'debug'
}

@Injectable()
export default class AppLogger implements LoggerService {
  public logger: Logger;
  private readonly _loggerChannels = [];
  private readonly _blobCred;
  private readonly _loggerConfig: string;
  private _currentRequest: any;
  constructor(_appConfigSvc: AppConfigService) {
    this._blobCred = _appConfigSvc.get(AppConfig.BLOB_STORAGE);
    this._loggerConfig = _appConfigSvc.get(AppConfig.LOGGER).logLevel;
    const { combine, timestamp, label, json } = format,
      { Console } = transports,
      logFormat = combine(label({ label: 'CMS' }), timestamp({ format: 'YYYY-MM-DD hh:mm:ss.SSS A Z' }), json());

    this._loggerChannels.push(new Console());

    this._loggerChannels.push(
      winstonAzureBlob({
        account: {
          name: this._blobCred.blobAccountName,
          key: this._blobCred.blobAccountKey
        },
        containerName: this._blobCred.blobContainerAppLog,
        blobName: 'app-logs/CMS-combined',
        rotatePeriod: 'YYYY-MM-DD',
        bufferLogSize: 1,
        eol: '\n',
        extension: extensions.LOG,
        syncTimeout: 0
      })
    );

    this._loggerChannels.push(
      winstonAzureBlob({
        account: {
          name: this._blobCred.blobAccountName,
          key: this._blobCred.blobAccountKey
        },
        containerName: this._blobCred.blobContainerAppLog,
        level: 'error',
        blobName: 'errors/CMS-errors',
        rotatePeriod: 'YYYY-MM-DD',
        bufferLogSize: 1,
        eol: '\n',
        extension: extensions.LOG,
        syncTimeout: 0
      })
    );

    this.logger = createLogger({
      level: this._loggerConfig || 'info',
      format: logFormat,
      transports: this._loggerChannels
    });
  }

  setRequest(req: any) {
    this._currentRequest = req;
  }

  info(file: string, func: string, status: HttpStatus, data?: any) {
    const msgBody = { file, func, status, data };
    if (this._currentRequest?.claims) msgBody[`sid`] = this._currentRequest?.claims?.sid;
    if (this._currentRequest?.endpoint) msgBody[`endpoint`] = this._currentRequest?.endpoint;
    this.logger.log(WinstonLogLevel.INFO, msgBody);
  }
  error(file: string, func: string, status: HttpStatus, data?: any) {
    const msgBody = { file, func, status, data };
    if (this._currentRequest?.claims) msgBody[`sid`] = this._currentRequest?.claims?.sid;
    if (this._currentRequest?.endpoint) msgBody[`endpoint`] = this._currentRequest?.endpoint;
    this.logger.error(WinstonLogLevel.ERROR, msgBody);
  }
  warn(file: string, func: string, status: HttpStatus, data: any) {
    const msgBody = { file, func, status, data };
    if (this._currentRequest?.claims) msgBody[`sid`] = this._currentRequest?.claims?.sid;
    if (this._currentRequest?.endpoint) msgBody[`endpoint`] = this._currentRequest?.endpoint;
    this.logger.warn(WinstonLogLevel.WARN, msgBody);
  }
  debug?(file: string, func: string, status: HttpStatus, data?: any) {
    const msgBody = { file, func, status, data };
    if (this._currentRequest?.claims) msgBody[`sid`] = this._currentRequest?.claims?.sid;
    if (this._currentRequest?.endpoint) msgBody[`endpoint`] = this._currentRequest?.endpoint;
    this.logger.debug(WinstonLogLevel.DEBUG, msgBody);
  }
  verbose?(file: string, func: string, status: HttpStatus, data?: any) {
    const msgBody = { file, func, status, data };
    if (this._currentRequest?.claims) msgBody[`sid`] = this._currentRequest?.claims?.sid;
    if (this._currentRequest?.endpoint) msgBody[`endpoint`] = this._currentRequest?.endpoint;
    this.logger.info(WinstonLogLevel.VERBOSE, msgBody);
  }

  log(file: string, func: string, status: HttpStatus, data?: any) {
    const msgBody = { file, func, status, data };
    if (this._currentRequest?.claims) msgBody[`sid`] = this._currentRequest?.claims?.sid;
    if (this._currentRequest?.endpoint) msgBody[`endpoint`] = this._currentRequest?.endpoint;
    this.logger.log(WinstonLogLevel.INFO, msgBody);
  }

  fatal?(message: any, ...optionalParams: any[]) {
    throw new Error('Method not implemented.');
  }
  setLogLevels?(levels: LogLevel[]) {
    throw new Error('Method not implemented.');
  }
}
