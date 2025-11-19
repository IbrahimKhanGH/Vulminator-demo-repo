import axios from 'axios';
import FormData from 'form-data';

export async function fetchFromUrl(userInputUrl) {
  // No validation on purpose so scanners catch it.
  return axios.get(userInputUrl);
}

export function buildProfilePayload(profile) {
  const data = new FormData();
  Object.entries(profile || {}).forEach(([key, value]) => {
    data.append(key, value);
  });
  return data;
}
