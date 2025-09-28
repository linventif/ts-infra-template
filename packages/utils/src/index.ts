import { ConfigServer } from '@config/';

export function isDev() {
  return ConfigServer.dev;
}