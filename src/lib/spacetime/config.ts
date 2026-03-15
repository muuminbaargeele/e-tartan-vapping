export const spacetimeConfig = {
  databaseName: 'e-tartan-z9j18',
  host: 'https://maincloud.spacetimedb.com',
  wsHost: 'wss://maincloud.spacetimedb.com',
};

export const getToken = () => localStorage.getItem('spacetimedb_token');
export const setToken = (token: string) => localStorage.setItem('spacetimedb_token', token);
export const clearToken = () => localStorage.removeItem('spacetimedb_token');
