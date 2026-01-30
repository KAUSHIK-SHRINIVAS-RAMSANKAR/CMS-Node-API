import { AppConfig, AppConfigService } from '@app/config/app-config.service';
import { shouldCompress } from '@app/core/compressions/compression';
import { Environment } from '@app/core/enums/app-enums';
import AppLogger from '@app/core/loggers/app-logger';
import { ErrorHandler } from '@app/core/middleware/error-handler';
import { RequestHandler } from '@app/core/middleware/request-handler';
import { ResponseHandler } from '@app/core/middleware/response-handler';
import { setUpSwagger } from '@app/core/swagger/doc.swagger';
import { INestApplication, ValidationPipe } from '@nestjs/common';
import * as compression from 'compression';
import { json, urlencoded } from 'express';
import helmet from 'helmet';

/**
 * Core bootstrap module should be loaded here.
 * @param app
 *
 */

export default async function bootstrap(app: INestApplication, appConfigSvcObj: AppConfigService) {
  /*global prefix*/
  app.setGlobalPrefix('api');

  /*middlewares, express specific*/
  app.use(json({ limit: '50mb' }));
  app.use(urlencoded({ limit: '50mb', extended: true }));
  app.use(
    helmet({
      frameguard: {
        action: 'deny'
      },
      crossOriginEmbedderPolicy: false,
      contentSecurityPolicy: {
        directives: {
          defaultSrc: ["'self'"]
        },
        reportOnly: true,
        useDefaults: false
      },
      strictTransportSecurity: {
        maxAge: 31536000,
        includeSubDomains: false
      },
      noSniff: true,
      dnsPrefetchControl: { allow: false },
      hidePoweredBy: true,
      ieNoOpen: true,
      permittedCrossDomainPolicies: { permittedPolicies: 'none' },
      referrerPolicy: { policy: 'no-referrer' }
    })
  );

  /*header setup*/
  app.use((req: any, res: any, next: any) => {
    res.setHeader('X-XSS-Protection', '1; mode=block');
    res.setHeader('Cache-Control', 'no-cache no-store');
    res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
    next();
  });
  app.getHttpAdapter().getInstance().set('etag', false);
  app.getHttpAdapter().getInstance().set('server', false);
  app.getHttpAdapter().getInstance().set('trust proxy', 1);

  app.use(
    compression({
      filter: shouldCompress,
      threshold: 0
    })
  );

  /*CORS configuration*/
  app.enableCors({    origin: '*'  });

  /*auto-validation
    We'll start by binding ValidationPipe at the application level, thus ensuring all endpoints are protected from receiving incorrect data.
    global validation filters*/
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true
    })
  );

  /*bind interceptors*/
  app.useGlobalInterceptors(new ResponseHandler());
  app.useGlobalInterceptors(new RequestHandler(app.get(AppLogger)));

  /*error handler*/
  app.useGlobalFilters(new ErrorHandler(app.get(AppLogger)));

  /*swagger document*/
  const { environment } = appConfigSvcObj.get(AppConfig.APP);
  if (environment && environment.toLowerCase() !== Environment.PRODUCTION) {
    setUpSwagger(app, environment);
  }
}
