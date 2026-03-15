import { useEffect, useState, useCallback } from 'react';
import { useSpacetime } from './provider';
import { DbConnection, tables, reducers } from './bindings/index';

export interface TableRow {
  [key: string]: unknown;
}

export interface UseTableResult<T extends TableRow> {
  rows: T[];
  isLoading: boolean;
  error: Error | null;
  refetch: () => void;
}

type TableName = 'player' | 'tournament' | 'm';

function getTableRows<T extends TableRow>(conn: DbConnection, tableName: TableName): T[] {
  try {
    const table = (conn.db as Record<string, () => { iter: () => T[] }>)[tableName];
    if (table) {
      return table().iter();
    }
  } catch (e) {
    console.error(`Error fetching ${tableName}:`, e);
  }
  return [];
}

export function useTable<T extends TableRow>(
  tableName: string,
  _query?: string
): UseTableResult<T> {
  const { connection, isConnected } = useSpacetime();
  const [rows, setRows] = useState<T[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  const fetchRows = useCallback(() => {
    if (!connection || !isConnected) {
      setRows([]);
      setIsLoading(false);
      return;
    }

    try {
      const tableRows = getTableRows<T>(connection, tableName as TableName);
      setRows(tableRows);
      setError(null);
    } catch (err) {
      setError(err instanceof Error ? err : new Error('Failed to fetch rows'));
    } finally {
      setIsLoading(false);
    }
  }, [connection, isConnected, tableName]);

  useEffect(() => {
    fetchRows();
  }, [fetchRows]);

  useEffect(() => {
    if (!connection || !isConnected) return;

    try {
      const table = (connection.db as Record<string, unknown>)[tableName];
      if (!table) return;

      const onInsert = (_ctx: unknown, row: T) => {
        setRows((prev) => [...prev, row]);
      };

      const onDelete = (_ctx: unknown, row: T) => {
        setRows((prev) => prev.filter((r) => (r as Record<string, unknown>).id !== (row as Record<string, unknown>).id));
      };

      const onUpdate = (_ctx: unknown, _oldRow: T, newRow: T) => {
        setRows((prev) =>
          prev.map((r) => (r as Record<string, unknown>).id === (newRow as Record<string, unknown>).id ? newRow : r)
        );
      };

      (table as { onInsert?: (cb: (ctx: unknown, row: T) => void) => void }).onInsert?.(onInsert);
      (table as { onDelete?: (cb: (ctx: unknown, row: T) => void) => void }).onDelete?.(onDelete);
      (table as { onUpdate?: (cb: (ctx: unknown, oldRow: T, newRow: T) => void) => void }).onUpdate?.(onUpdate);
    } catch {
      // Table might not exist yet
    }
  }, [connection, isConnected, tableName]);

  return { rows, isLoading, error, refetch: fetchRows };
}

export function useSubscription(query: string, callback: () => void) {
  const { connection, isConnected } = useSpacetime();

  useEffect(() => {
    if (!connection || !isConnected || !query) return;

    try {
      const builder = connection.subscriptionBuilder();
      builder.subscribe([query]);
      builder.onApplied(callback);
    } catch (err) {
      console.error('Subscription error:', err);
    }
  }, [connection, isConnected, query, callback]);
}
