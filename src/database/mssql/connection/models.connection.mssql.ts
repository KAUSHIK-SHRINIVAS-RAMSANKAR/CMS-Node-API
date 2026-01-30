import { ConnectionLogs } from '../models';
import { MsSqlConstants } from './constants.mssql';

const msSqlDBModelsProvider = [
    {
      provide: MsSqlConstants.USERS_CONNECTION_LOGS,
      useValue: ConnectionLogs
    }
  ],
  models: any = msSqlDBModelsProvider.map((providers) => providers.useValue);

export { models, msSqlDBModelsProvider };
