const BASE_URL = '/api/v1'

export function getTokens() {
  return {
    accessToken: localStorage.getItem('accessToken'),
    refreshToken: localStorage.getItem('refreshToken'),
  }
}

export function setTokens({ accessToken, refreshToken }) {
  localStorage.setItem('accessToken', accessToken)
  localStorage.setItem('refreshToken', refreshToken)
}

export function clearTokens() {
  localStorage.removeItem('accessToken')
  localStorage.removeItem('refreshToken')
}

async function rawRequest(path, options) {
  const { accessToken } = getTokens()
  const res = await fetch(`${BASE_URL}${path}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...(accessToken ? { Authorization: `Bearer ${accessToken}` } : {}),
      ...options.headers,
    },
  })
  const body = await res.json().catch(() => null)
  return { res, body }
}

// 동시에 여러 요청이 401을 맞아도 재발급은 한 번만 하도록 공유한다.
let refreshPromise = null

function refreshAccessToken() {
  const { refreshToken } = getTokens()
  if (!refreshToken) return Promise.resolve(false)

  if (!refreshPromise) {
    refreshPromise = rawRequest('/auth/reissue', {
      method: 'POST',
      body: JSON.stringify({ refreshToken }),
    })
      .then(({ res, body }) => {
        if (res.ok && body?.data) {
          setTokens(body.data)
          return true
        }
        clearTokens()
        return false
      })
      .catch(() => {
        clearTokens()
        return false
      })
      .finally(() => {
        refreshPromise = null
      })
  }
  return refreshPromise
}

// 응답 전체({status, message, data})를 그대로 반환한다.
async function requestRaw(path, options = {}) {
  let { res, body } = await rawRequest(path, options)

  if (!res.ok && body?.error === 'TOKEN_EXPIRED') {
    const refreshed = await refreshAccessToken()
    if (refreshed) {
      ;({ res, body } = await rawRequest(path, options))
    }
  }

  if (!res.ok) {
    const error = new Error(body?.message ?? `요청에 실패했습니다. (${res.status})`)
    error.code = body?.error
    error.status = res.status
    throw error
  }

  return body
}

function body(method) {
  return (path, payload) =>
    requestRaw(path, {
      method,
      body: payload !== undefined ? JSON.stringify(payload) : undefined,
    }).then((b) => b?.data)
}

export const api = {
  get: (path) => requestRaw(path).then((b) => b?.data),
  getFull: (path) => requestRaw(path).then((b) => ({ message: b?.message, data: b?.data })),
  post: body('POST'),
  patch: body('PATCH'),
  put: body('PUT'),
  delete: body('DELETE'),
}
