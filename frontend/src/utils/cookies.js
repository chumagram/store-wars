export const getCookie = (name) => {
  const cookie = document.cookie
    .split('; ')
    .find((row) => row.startsWith(`${name}=`))
  return cookie ? cookie.split('=')[1] : null
}

export const clearCookie = (name) => {
  document.cookie = `${name}=; path=/; max-age=0`
}

export const readEmailFromCookie = () => {
  const raw = getCookie('email')
  if (!raw) return null
  try {
    return decodeURIComponent(raw)
  } catch (error) {
    return raw
  }
}

export const readAliasFromCookie = () => {
  const raw = getCookie('alias')
  if (!raw) return null
  try {
    return decodeURIComponent(raw)
  } catch (error) {
    return raw
  }
}

export const forceLogout = () => {
  clearCookie('alias')
  clearCookie('email')
  clearCookie('connect.sid')
  setTimeout(() => {
    window.location.replace('/')
  }, 500)
}
