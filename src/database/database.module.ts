import { DatabaseService } from '@app/database/database.service';
import { sequelizeProvider } from '@app/database/mssql/connection/connection.mssql';
import { msSqlDBModelsProvider } from '@app/database/mssql/connection/models.connection.mssql';
import { Module } from '@nestjs/common';
import { AbstractNodesDao } from './mssql/abstract/nodes.abstract';
import { NodesSqlDao } from './mssql/dao/nodes.dao';

@Module({
  providers: [
    ...sequelizeProvider,
    ...msSqlDBModelsProvider,
    DatabaseService,
    {
      provide: AbstractNodesDao,
      useClass: NodesSqlDao
    }
  ],
  exports: [
    ...sequelizeProvider,
    ...msSqlDBModelsProvider,
    DatabaseService,
    {
      provide: AbstractNodesDao,
      useClass: NodesSqlDao
    }
  ]
})
export class DatabaseModule {}
