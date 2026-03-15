import React, { createContext, useContext, useEffect, useState, useCallback, useRef } from 'react';
import { DbConnection } from './bindings/index';
import { connect, disconnect, ConnectionStatus } from './connection';

interface SpacetimeContextType {
  connection: DbConnection | null;
  status: ConnectionStatus;
  error: Error | null;
  isConnected: boolean;
  isConnecting: boolean;
  isSubscribed: boolean;
  reconnect: () => Promise<void>;
}

const SpacetimeContext = createContext<SpacetimeContextType | null>(null);

export function SpacetimeProvider({ children }: { children: React.ReactNode }) {
  const [connection, setConnection] = useState<DbConnection | null>(null);
  const [status, setStatus] = useState<ConnectionStatus>('disconnected');
  const [error, setError] = useState<Error | null>(null);
  const [isSubscribed, setIsSubscribed] = useState(false);
  const retryCountRef = useRef(0);

  // Subscribe to tables once connected
  useEffect(() => {
    if (!connection || status !== 'connected') {
      setIsSubscribed(false);
      return;
    }

    try {
      console.log('Subscribing to SpacetimeDB tables...');
      connection.subscriptionBuilder()
        .onApplied(() => {
          console.log('✓ Subscription applied — tables are now cached locally');
          setIsSubscribed(true);
        })
        .onError((err: any) => {
          console.error('Subscription error:', err);
        })
        .subscribe(["SELECT * FROM player", "SELECT * FROM tournament", "SELECT * FROM m"]);
    } catch (err) {
      console.error('Failed to subscribe:', err);
    }
  }, [connection, status]);

  const reconnect = useCallback(async () => {
    setStatus('connecting');
    setError(null);
    setIsSubscribed(false);
    
    try {
      const conn = await connect();
      setConnection(conn);
      setStatus('connected');
      retryCountRef.current = 0;
    } catch (err) {
      console.warn('SpacetimeDB connection failed:', err);
      setError(err instanceof Error ? err : new Error('Connection failed'));
      setStatus('disconnected');
      setConnection(null);
      
      // Auto-retry up to 3 times with increasing delay
      if (retryCountRef.current < 3) {
        retryCountRef.current += 1;
        const delay = retryCountRef.current * 3000;
        console.log(`Retrying SpacetimeDB connection in ${delay/1000}s...`);
        setTimeout(() => {
          reconnect();
        }, delay);
      } else {
        console.log('SpacetimeDB unreachable (network/firewall issue).');
      }
    }
  }, []);

  useEffect(() => {
    const initialDelay = setTimeout(() => {
      reconnect();
    }, 1000);

    return () => {
      clearTimeout(initialDelay);
      disconnect();
    };
  }, [reconnect]);

  return (
    <SpacetimeContext.Provider
      value={{
        connection,
        status,
        error,
        isConnected: status === 'connected',
        isConnecting: status === 'connecting',
        isSubscribed,
        reconnect,
      }}
    >
      {children}
    </SpacetimeContext.Provider>
  );
}

export function useSpacetime() {
  const ctx = useContext(SpacetimeContext);
  if (!ctx) {
    throw new Error('useSpacetime must be used within SpacetimeProvider');
  }
  return ctx;
}
