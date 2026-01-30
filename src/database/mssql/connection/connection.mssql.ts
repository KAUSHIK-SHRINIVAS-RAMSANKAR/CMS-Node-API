import { AppConfig, AppConfigService } from '@app/config/app-config.service';
import AppLogger from '@app/core/loggers/app-logger';
import { MsSqlConstants } from '@app/database/mssql/connection/constants.mssql';
import { models } from '@app/database/mssql/connection/models.connection.mssql';
import { messageFactory, messages } from '@app/shared/messages.shared';
import { HttpStatus } from '@nestjs/common';
import { Sequelize } from 'sequelize-typescript';

export const sequelizeProvider = [
  {
    provide: MsSqlConstants.SEQUELIZE_PROVIDER,
    useFactory: async (_appConfigSvc: AppConfigService, _logger: AppLogger) => {
      let sequelize: Sequelize = null;

      try {
        const dbConfig = _appConfigSvc.get(AppConfig.DB).mssql;
        sequelize = new Sequelize({ ...dbConfig, logging: console.log });

        sequelize.addModels([...models]);

        _logger.info(__filename, 'sequelizeProvider', HttpStatus.OK, messages.S4);
        return sequelize;
      } catch (err) {
        _logger.info(__filename, 'sequelizeProvider', HttpStatus.INTERNAL_SERVER_ERROR, messageFactory(messages.E4, [err.stack]));
      } finally {
        /* If the Node process ends, dispose the sequelize connection */
        process.on('SIGINT', async () => {
          if (sequelize) {
            try {
              await sequelize.close();
              _logger.info(__filename, 'sequelizeProvider', HttpStatus.OK, messages.E5);
            } catch (err) {
              _logger.info(__filename, 'sequelizeProvider', HttpStatus.INTERNAL_SERVER_ERROR, messageFactory(messages.E6, [err.stack]));
            } finally {
              process.exit(0);
            }
          }
        });
      }
    },
    inject: [AppConfigService, AppLogger]
  }
];
