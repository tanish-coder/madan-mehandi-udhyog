/**
 * Adapts a Vercel-style (req, res) handler into a Netlify Function v1 handler.
 */
export function toNetlifyHandler(apiHandler) {
  return async function handler(event) {
    const headers = {};
    let statusCode = 200;
    let responseBody = '';

    const rawBody =
      event.body && event.isBase64Encoded
        ? Buffer.from(event.body, 'base64').toString('utf8')
        : event.body || '';

    const req = {
      method: event.httpMethod,
      headers: event.headers || {},
      body: rawBody,
      query: event.queryStringParameters || {},
    };

    const res = {
      setHeader(key, value) {
        headers[key] = value;
        return this;
      },
      status(code) {
        statusCode = code;
        return this;
      },
      json(data) {
        headers['Content-Type'] = 'application/json';
        responseBody = JSON.stringify(data);
        return this;
      },
      end(data = '') {
        if (data) responseBody = String(data);
        return this;
      },
    };

    await apiHandler(req, res);

    return {
      statusCode,
      headers,
      body: responseBody,
    };
  };
}
