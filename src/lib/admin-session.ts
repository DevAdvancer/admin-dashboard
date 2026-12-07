const encoder = new TextEncoder()
export const sessionSeconds = 12 * 60 * 60

async function signingKey(password: string) {
  return crypto.subtle.importKey(
    'raw', encoder.encode(password), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign', 'verify'],
  )
}

export async function createAdminSession(password: string) {
  const expires = Math.floor(Date.now() / 1000) + sessionSeconds
  const payload = `admin-v1.${expires}.${crypto.randomUUID()}`
  const signature = await crypto.subtle.sign('HMAC', await signingKey(password), encoder.encode(payload))
  return `${payload}.${Array.from(new Uint8Array(signature), byte => byte.toString(16).padStart(2, '0')).join('')}`
}

export async function hasAdminSession(token: string | undefined, password: string | undefined) {
  if (!token || !password) return false
  const match = /^(admin-v1\.(\d{10})\.[a-f0-9-]{36})\.([a-f0-9]{64})$/.exec(token)
  if (!match || Number(match[2]) <= Math.floor(Date.now() / 1000)) return false
  const signature = Uint8Array.from(match[3].match(/../g)!, byte => Number.parseInt(byte, 16))
  return crypto.subtle.verify('HMAC', await signingKey(password), signature, encoder.encode(match[1]))
}
