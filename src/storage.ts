// localStorage can be blocked or full: the app keeps working, it just forgets.
export function read(key: string): unknown {
  try {
    return JSON.parse(localStorage.getItem(key) ?? 'null')
  } catch {
    return null
  }
}

export function write(key: string, value: unknown) {
  try {
    localStorage.setItem(key, JSON.stringify(value))
  } catch {
    // nothing to do
  }
}

export function readText(key: string) {
  try {
    return localStorage.getItem(key)
  } catch {
    return null
  }
}

export function writeText(key: string, value: string) {
  try {
    localStorage.setItem(key, value)
  } catch {
    // nothing to do
  }
}
