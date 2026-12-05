import { getStore } from '@netlify/blobs';

export function getUsersStore() {
  return getStore('adammaxx_users');
}
