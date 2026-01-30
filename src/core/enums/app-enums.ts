const enum Environment {
  DEV = 'dev',
  DEVELOPMENT = 'development',
  TEST = 'test',
  UAT = 'uat',
  PRODUCTION = 'production'
}

class EnvironmentGroup {
  static readonly ALL_ENV: string[] = [Environment.DEV, Environment.DEVELOPMENT, Environment.TEST, Environment.UAT, Environment.PRODUCTION];
}

export { Environment, EnvironmentGroup };
