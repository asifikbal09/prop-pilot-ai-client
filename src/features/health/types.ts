export interface AppHealth {
  status: string;
  app: string;
}

export interface DatabaseHealth {
  database: string;
  version: string;
  has_vector: boolean;
}
