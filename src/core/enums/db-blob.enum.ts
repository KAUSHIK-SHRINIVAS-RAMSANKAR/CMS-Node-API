const enum DataType {
  UNIQUEIDENTIFIER = 'UNIQUEIDENTIFIER',
  BIGINT = 'BIGINT',
  VARCHAR = 'VARCHAR',
  INT = 'INT',
  TINYINT = 'TINYINT',
  BIT = 'BIT',
  DATE = 'DATE',
  DECIMAL = 'DECIMAL',
  DATETIME = 'DATETIME',
  CHAR = 'CHAR',
  SMALLINT = 'SMALLINT',
  NCHAR = 'NCHAR',
  NVARCHAR = 'NVARCHAR'
}

const enum FetchType {
  MINIMAL = 'MINIMAL',
  ALL = 'ALL'
}

const enum OrderType {
  ASC = 'ASC',
  DESC = 'DESC'
}

export { DataType, FetchType, OrderType };
