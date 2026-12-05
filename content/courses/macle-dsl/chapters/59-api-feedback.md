# Chapter 59: Interactive Feedback APIs

> Interactive feedback APIs (`ma.showToast`, `ma.showModal`, `ma.showLoading`) display native alerts, loading spinners, and confirmation dialogs.

## In This Chapter
* `ma.showToast`, `ma.showModal`, `ma.showLoading`

:::tryit
title: ma.showToast() Demo
maml: |
  <view class="card">
    <button class="btn" bindtap="showDemoToast">Trigger ma.showToast()</button>
  </view>
mass: |
  .card { padding: 20px; background: #fff; border-radius: 8px; text-align: center; }
  .btn { background: #04AA6D; color: #fff; border: none; padding: 10px 18px; border-radius: 6px; }
data: |
  {}
:::
