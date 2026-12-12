import {NativeModules} from 'react-native';

const Native = NativeModules.PythonService;

export const PythonService = {
  probe: (): Promise<string> => Native.probe(),
  start: (host: string, port: number, token: string): Promise<string> => Native.start(host, port, token),
  stop: (): Promise<string> => Native.stop(),
  status: (): Promise<string> => Native.status(),
};

/** Parse a user-entered local address into host/port and the base URL to use. */
export function parseAddress(input: string): {host: string; port: number; base: string} | null {
  let s = (input || '').trim();
  if (!s) return null;
  s = s.replace(/^https?:\/\//i, '').replace(/\/.*$/, '');
  let host = s;
  let port = 8790;
  const m = s.match(/^(.*?):(\d{1,5})$/);
  if (m) {
    host = m[1];
    port = Number(m[2]);
  }
  if (!host || port < 1 || port > 65535) return null;
  return {host, port, base: `http://${host}:${port}`};
}
