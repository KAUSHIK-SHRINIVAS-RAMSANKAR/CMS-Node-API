import { Injectable } from '@nestjs/common';
import { AbstractNodesDao } from './mssql/abstract/nodes.abstract';

@Injectable()
export class DatabaseService {
  constructor(public nodesSqlTxn: AbstractNodesDao) {}
}
