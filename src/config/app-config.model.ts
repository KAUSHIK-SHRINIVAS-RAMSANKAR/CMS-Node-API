const enum AppConfig {
  APP = 'app',
  DB = 'db',
  LOGGER = 'logger',
  BLOB_STORAGE = 'blobStorage'
}

interface AppSettings {
  port: number;
  environment: string;
  corsUrl: string;
  referrerUrl: string;
  uiUrl: string;
  apiUrl: string;
  funcUrl: string;
  wsHost: string;
  wsPath: string;
}

interface DbSettings {
  mssql: {
    dialect: 'mssql';
    database: string;
    username: string;
    password: string;
    host: string;
    port: number;
    trustServerCertificate: boolean;
  };
}

interface LoggerSettings {
  logLevel: string;
}

interface BlobStorageSettings {
  blobAccountName: string;
  blobAccountKey: string;
  blobAccountConnectionString: string;
  blobContainerAppLog: string;
}

interface RateThrottleRule {
  global: [
    {
      ttl: number;
      limit: number;
    }
  ];
}

type EnvConfig = {
  [AppConfig.APP]: AppSettings;
  [AppConfig.BLOB_STORAGE]: BlobStorageSettings;
  [AppConfig.DB]: DbSettings;
  [AppConfig.LOGGER]: LoggerSettings;
};

export { AppConfig, EnvConfig };
