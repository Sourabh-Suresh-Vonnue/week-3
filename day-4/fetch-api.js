fetch;
fetch('https://jsonplaceholder.typicode.com/posts')
  .then((response) => {
    console.log(response.status); // 200
    console.log(response.headers);
    /*
    Headers {
        date: 'Thu, 02 Jul 2026 04:46:36 GMT',
        'content-type': 'application/json; charset=utf-8',
        'transfer-encoding': 'chunked',
        connection: 'keep-alive',
        'access-control-allow-credentials': 'true',
        'cache-control': 'max-age=43200',
        'content-encoding': 'gzip',
        etag: 'W/"6b80-Ybsq/K6GwwqrYkAsFxqDXGC7DoM"',
        expires: '-1',
        nel: '{"report_to":"heroku-nel","response_headers":["Via"],"max_age":3600,"success_fraction":0.01,"failure_fraction":0.1}',
        pragma: 'no-cache',
        'report-to': '{"group":"heroku-nel","endpoints":[{"url":"https://nel.heroku.com/reports?s=Zdcj1sDLlrAlLZ5hbaKYAydqcXLH1tZY09ho%2BMGQ9rU%3D\\u0026sid=e11707d5-02a7-43ef-b45e-2cf4d2036f7d\\u0026ts=1782622796"}],"max_age":3600}',
        'reporting-endpoints': 'heroku-nel="https://nel.heroku.com/reports?s=Zdcj1sDLlrAlLZ5hbaKYAydqcXLH1tZY09ho%2BMGQ9rU%3D&sid=e11707d5-02a7-43ef-b45e-2cf4d2036f7d&ts=1782622796"',
        server: 'cloudflare',
        vary: 'Origin, Accept-Encoding',
        via: '2.0 heroku-router',
        'x-content-type-options': 'nosniff',
        'x-powered-by': 'Express',
        'x-ratelimit-limit': '1000',
        'x-ratelimit-remaining': '999',
        'x-ratelimit-reset': '1782622805',
        age: '27963',
        'cf-cache-status': 'HIT',
        'cf-ray': 'a14b01f53dfd273f-SIN',
        'alt-svc': 'h3=":443"; ma=86400'
    }
    */
    return response.json();
  })
  .then((data) => console.log(data[0]))
  .catch((error) => console.log(error));

// HttpError class
class HttpError extends Error {
  constructor(message) {
    super(message);
  }
}

function fetchJSON(url, options) {
  return fetch(url).then((response) => {
    // response = { ...response, ok: false }; // to test HttpError. making response.ok to false
    if (!response.ok) {
      throw new HttpError('http error.');
    }

    return response.json();
  });
}
fetchJSON('https://jsonplaceholder.typicode.com/posts')
  .then((data) => console.log(data[1]))
  .catch((error) => console.log(error.message));

// POST a post
fetch('https://jsonplaceholder.typicode.com/posts', {
  method: 'POST',
  body: JSON.stringify({
    userId: 100,
    id: 1,
    title: 'This is Title',
    body: 'This is body content',
  }),
  headers: { 'Content-type': 'application/json; charset=UTF-8' },
})
  .then((response) => response.json())
  .then((json) => console.log(json));
/*
{
  userId: 100,
  id: 101,
  title: 'This is Title',
  body: 'This is body content'
}
*/

// timeout with AbortController
let constroller = new AbortController();
setTimeout(() => constroller.abort(), 5000);
fetch('https://jsonplaceholder.typicode.com/posts', { signal: constroller.signal })
  .then((response) => response.json())
  .then((data) => console.log(data[3]))
  .catch((error) => {
    if (error.name == 'AbortError') {
      console.log('😊 fetch aborted after 5s');
    } else {
      console.log(error.message);
    }
  });
