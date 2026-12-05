# Chapter 61: Network Requests

> `ma.request()` sends HTTPS network requests to your backend APIs with custom headers, HTTP methods, and success/fail callbacks.

## In This Chapter
* `ma.request` Headers, Methods & Callbacks

```javascript
ma.request({
  url: "https://api.example.com/orders",
  method: "GET",
  header: { "content-type": "application/json" },
  success(res) { console.log(res.data); },
  fail(err) { console.error(err); }
});
```
