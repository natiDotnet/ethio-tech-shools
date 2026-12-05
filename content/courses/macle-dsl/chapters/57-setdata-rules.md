# Chapter 57: `this.setData()` Rules

> `this.setData()` is the bridge that updates your UI from Page JS. Batch updates together and keep payloads under 1024 KB to avoid lag.

## In This Chapter
* Batch Updates, Payload Limits & Avoiding Lag

## Best Practices
1. Always call `this.setData({ key: value })` — never mutate `this.data` directly.
2. Batch multiple updates into one `setData` call.
3. Keep each `setData` payload under **1024 KB**; avoid sending huge arrays unnecessarily.

:::tryit
title: Live setData Counter
maml: |
  <view class="box">
    <text class="num">{{count}}</text>
    <button class="btn" bindtap="increment">+1 setData()</button>
  </view>
mass: |
  .box { padding: 20px; background: #fff; border-radius: 8px; text-align: center; }
  .num { display: block; font-size: 36px; font-weight: bold; color: #04AA6D; margin-bottom: 12px; }
  .btn { background: #04AA6D; color: #fff; border: none; padding: 10px 18px; border-radius: 6px; }
data: |
  { "count": 0 }
:::
