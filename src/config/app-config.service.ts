import { AppConfig, EnvConfig } from '@app/config/app-config.model';

class AppConfigService {
  private readonly envConfig: { [key: string]: any } = {} as EnvConfig;

  constructor() {
    /*app configurations*/
    this.envConfig[AppConfig.APP] = {
      port: parseInt(process.env.APP_PORT, 10) || 8000,
      environment: process.env.ENVIRONMENT,
      corsUrl: process.env.CORS_VALUE,
      referrerUrl: process.env.REFERRER_VALUE,
      uiUrl: process.env.UI_URL,
      apiUrl: process.env.API_URL,
      funcUrl: process.env.FUNC_URL,
      wsHost: process.env.WEBSOCKET_HOST,
      wsPath: process.env.WEBSOCKET_PATH
    };

    /*database*/
    this.envConfig[AppConfig.DB] = {
      mssql: {
        dialect: 'mssql',
        database: process.env.MSSQL_DATABASE,
        username: process.env.MSSQL_USERNAME,
        password: process.env.MSSQL_PASSWORD,
        host: process.env.MSSQL_SERVER,
        port: Number(process.env.MSSQL_PORT),
        trustServerCertificate: Boolean(process.env.MSSQL_TRUST_SERVER_CERTIFICATE)
      }
    };

    /*logger*/
    this.envConfig[AppConfig.LOGGER] = {
      logLevel: process.env.LOG_LEVEL
    };

    /*blob configurations*/
    this.envConfig[AppConfig.BLOB_STORAGE] = {
      blobAccountName: process.env.BLOB_AC_NAME,
      blobAccountKey: process.env.BLOB_AC_KEY,
      blobAccountConnectionString: process.env.BLOB_CONNECTION_STRING,
      blobContainerAppLog: process.env.BLOB_CONTAINER_APP_LOG
    };
  }

  get<T extends keyof EnvConfig>(key: T): EnvConfig[T] {
    return this.envConfig[key];
  }
}

export { AppConfig, AppConfigService };
