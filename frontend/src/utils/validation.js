export function isValidUrl(url) {
  try {
    new URL(url);
    return true;
  } catch (e) {
    return false;
  }
}

export function isValidValidity(value) {
  if (!value) return true;
  const num = parseInt(value, 10);
  return !isNaN(num) && num > 0;
}

export function isValidShortcode(code) {
  if (!code) return true;
  return /^[a-zA-Z0-9]+$/.test(code);
}
