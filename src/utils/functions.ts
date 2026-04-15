export function setCookie(name: string, value: string) {
  // document.cookie = `${name}=${value}; path=/`;
  let cookieString = `${name}=${value}; path=/`;
  const expires = new Date();
  expires.setTime(expires.getTime() + 1 * 24 * 60 * 60 * 1000);
  cookieString += `; expires=${expires.toUTCString()}`;
  document.cookie = cookieString;
}

export function deleteCookie(name: string) {
  document.cookie = `${name}=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT`;
}
