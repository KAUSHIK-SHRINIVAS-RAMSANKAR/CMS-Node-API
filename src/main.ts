import { AppConfig, AppConfigService } from '@app/config/app-config.service';
import coreBootstrap from '@app/core/bootstrap';
import { EnvironmentGroup } from '@app/core/enums/app-enums';
import AppLogger from '@app/core/loggers/app-logger';
import { AppModule } from '@app/modules/app/app.module';
import { messageFactory, messages } from '@app/shared/messages.shared';
import { HttpStatus } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';

async function bootstrap() {
  const app = await NestFactory.create(AppModule),
    configObj = app.get(AppConfigService),
    logger = app.get(AppLogger),
    { port, environment } = configObj.get(AppConfig.APP);

  if (!EnvironmentGroup.ALL_ENV.includes(environment)) {
    logger.error(__filename, bootstrap.name, HttpStatus.INTERNAL_SERVER_ERROR, messageFactory(messages.E1, ['environment is part of enum list!']));
    throw new Error(messageFactory(messages.E1, ['environment is part of enum list!']));
  }

  try {
    coreBootstrap(app, configObj);

    await app.listen(port, () => {
      logger.info(__filename, bootstrap.name, HttpStatus.OK, messageFactory(messages.S1, [`${port} (${environment})`]));
    });
  } catch (err) {
    logger.error(__filename, bootstrap.name, HttpStatus.INTERNAL_SERVER_ERROR, messageFactory(messages.E1, [err.message]));
  }
}

bootstrap();
