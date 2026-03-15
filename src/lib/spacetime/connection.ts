import { DbConnection } from './bindings/index';
import { spacetimeConfig, getToken, setToken } from './config';

let dbConnection: DbConnection | null = null;

export type ConnectionStatus = 'disconnected' | 'connecting' | 'connected' | 'error';

export interface SpacetimeConnection {
  connection: DbConnection | null;
  status: ConnectionStatus;
  error: Error | null;
}

export function getDbConnection(): DbConnection | null {
  return dbConnection;
}

export function createConnectionBuilder() {
  const token = getToken();
  
  console.log('INFO Connecting to SpacetimeDB WS...');
  console.log('  Host:', spacetimeConfig.wsHost);
  console.log('  Database:', spacetimeConfig.databaseName);
  console.log('  Has token:', !!token);
  
  const builder = DbConnection.builder()
    .withUri(spacetimeConfig.wsHost)
    .withDatabaseName(spacetimeConfig.databaseName);
  
  if (token) {
    builder.withToken(token);
  }
  
  return builder
    .onConnect((conn, identity, token) => {
      console.log('✓ Connected to SpacetimeDB:', identity.toHexString());
      if (token) {
        setToken(token);
      }
      dbConnection = conn;
    })
    .onDisconnect(() => {
      console.log('✗ Disconnected from SpacetimeDB');
      dbConnection = null;
    })
    .onConnectError((error) => {
      console.error('✗ Connection error:', error);
    });
}

export async function connect(): Promise<DbConnection> {
  return new Promise((resolve, reject) => {
    const builder = createConnectionBuilder();
    
    builder.build();
    
    const timeout = setTimeout(() => {
      reject(new Error('Connection timeout after 15s'));
    }, 15000);

    builder.onConnect((conn, _identity, _token) => {
      clearTimeout(timeout);
      resolve(conn);
    });

    builder.onConnectError((error) => {
      clearTimeout(timeout);
      reject(error);
    });
  });
}

export function disconnect() {
  if (dbConnection) {
    dbConnection.disconnect();
    dbConnection = null;
  }
}
