const enum Schemas {
  USERS='Users'
}

class SchemaGrp {
  static readonly ALL_SCHEMAS: Schemas[] = [Schemas.USERS];
}

export { SchemaGrp, Schemas };
