import { Column, Model, PrimaryKey, Table } from 'sequelize-typescript';
import { DataType } from '../../../core/enums/db-blob.enum';
import { Schemas } from '../connection/schemas';
import { Tables } from '../connection/tables.mssql';

const enum ConnectionLogsColumns {
  conId = 'conId',
  nodeId = 'nodeId',
  ipAddress = 'ipAddress',
  port = 'port',
  isOnline = 'isOnline',
  inProcess = 'inProcess',
  lastUpdatedOn = 'lastUpdatedOn'
}

@Table({ tableName: Tables.Tbl_Connections, schema: Schemas.USERS, timestamps: false })
class ConnectionLogs extends Model<ConnectionLogs> {
  @PrimaryKey
  @Column({ type: DataType.UNIQUEIDENTIFIER, allowNull: false })
  [ConnectionLogsColumns.conId]: string;

  @Column({ type: `${DataType.VARCHAR}(100)`, allowNull: false })
  [ConnectionLogsColumns.nodeId]: string;

  @Column({ type: `${DataType.VARCHAR}(45)`, allowNull: false })
  [ConnectionLogsColumns.ipAddress]: string;

  @Column({ type: `${DataType.VARCHAR}(10)`, allowNull: false })
  [ConnectionLogsColumns.port]: string;

  @Column({ type: DataType.BIT, allowNull: false })
  [ConnectionLogsColumns.isOnline]: boolean;

  @Column({ type: DataType.BIT, allowNull: false })
  [ConnectionLogsColumns.inProcess]: boolean;

  @Column({ type: DataType.DATETIME, allowNull: true })
  [ConnectionLogsColumns.lastUpdatedOn]: Date;
}

export { ConnectionLogs, ConnectionLogsColumns };
