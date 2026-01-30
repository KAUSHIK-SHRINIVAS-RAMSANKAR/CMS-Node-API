import { AppConfigService } from '@app/config/app-config.service';
import AppLogger from '@app/core/loggers/app-logger';
import { DatabaseModule } from '@app/database/database.module';
import { ConfigModule } from '@nestjs/config';

const getProviders = (): any[] => {
    return [AppConfigService, AppLogger];
  },
  importProviders = (): any[] => {
    return [ConfigModule.forRoot({ envFilePath: '.env.prod' }), DatabaseModule];
  },
  exportProviders = (): any[] => {
    return [AppConfigService, AppLogger, DatabaseModule];
  };

export { exportProviders, getProviders, importProviders };
