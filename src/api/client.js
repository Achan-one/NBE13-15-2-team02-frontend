const BASE_URL = '/api/v1'

// 로그인 구현 전까지는 토큰이 없을 수 있다. 있으면 Authorization 헤더에 붙여 보낸다.
function authHeader() {
  const token = localStorage.getItem('accessToken')
  return token ? { Authorization: `Bearer ${token}` } : {}
}

// 백엔드 응답은 항상 { status, message, data } 형태(ApiResponse)로 온다.
async function request(path, options = {}) {
  const res = await fetch(`${BASE_URL}${path}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...authHeader(),
      ...options.headers,
    },
  })

  const body = await res.json().catch(() => null)

  if (!res.ok) {
    const message = body?.message ?? `요청에 실패했습니다. (${res.status})`
    throw new Error(message)
  }

  return body?.data
}

export const api = {
  get: (path) => request(path),
  post: (path, body) => request(path, { method: 'POST', body: JSON.stringify(body) }),
  patch: (path, body) => request(path, { method: 'PATCH', body: JSON.stringify(body) }),
  delete: (path) => request(path, { method: 'DELETE' }),
}
