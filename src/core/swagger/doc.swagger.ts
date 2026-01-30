import { Environment } from '@app/core/enums/app-enums';
import { INestApplication } from '@nestjs/common';
import { DocumentBuilder, SwaggerCustomOptions, SwaggerModule } from '@nestjs/swagger';
import { writeFileSync } from 'fs';

export const setUpSwagger = (app: INestApplication, environment: string) => {
  const config = new DocumentBuilder().setTitle('NODES DOCUMENTATION').setVersion('1.0').addBearerAuth().build(),
    swaggerDoc = SwaggerModule.createDocument(app, config),
    customOptions: SwaggerCustomOptions = {
      customSiteTitle: 'NODES',
      customCss: `.swagger-ui .topbar { background-color: #ffffff; border-bottom: 5px solid #3f51b5; }`
    };

  SwaggerModule.setup('api/docs/swagger', app, swaggerDoc, customOptions);
  if (environment && environment.toLowerCase() === Environment.DEV) writeFileSync('./nodes-swagger-spec.json', JSON.stringify(swaggerDoc));
};
