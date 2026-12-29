async function request(path, options) {
  const res = await fetch(`/api/${path}`, options)
  const body = await res.json().catch(() => ({}))
  if (!res.ok) throw new Error(body.error ?? 'Something went wrong. Please try again.')
  return body
}

export const get = (path) => request(path)
export const post = (path, data = {}) =>
  request(path, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) })
