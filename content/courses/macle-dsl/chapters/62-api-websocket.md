# Chapter 62: WebSockets

> Macle WebSocket APIs (`ma.connectSocket`, `ma.sendSocketMessage`, `ma.onSocketMessage`) enable real-time, two-way communication for chat or live updates.

## In This Chapter
* `ma.connectSocket`, Sending & Receiving Real-Time Data

```javascript
ma.connectSocket({ url: "wss://ws.example.com" });
ma.onSocketOpen(() => ma.sendSocketMessage({ data: "ping" }));
ma.onSocketMessage((res) => console.log("Received:", res.data));
```
