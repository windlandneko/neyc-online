// 只有 Pages 对公网开放。把入口看到的地址传给服务绑定，覆盖访客自带的同名字段。
export default {
  fetch(request, env) {
    const url = new URL(request.url)
    const origin = request.headers.get('Origin')
    if ((origin && origin !== url.origin) || request.headers.get('Sec-Fetch-Site') === 'cross-site')
      return new Response(null, { status: 403 })
    if (url.pathname === '/room' && !origin) return new Response(null, { status: 403 })
    const upstream = new Request(request)
    upstream.headers.set('X-Campus-Client', request.headers.get('CF-Connecting-IP') ?? 'local')
    return env.CAMPUS.fetch(upstream)
  },
}
