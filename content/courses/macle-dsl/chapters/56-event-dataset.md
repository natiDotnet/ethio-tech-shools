# Chapter 56: Event Object & `dataset`

> HTML-style `data-*` attributes let you attach custom values (like item IDs or names) to MAML elements and read them in `event.currentTarget.dataset`.

## In This Chapter
* Passing Parameters with `data-*`

:::tryit
title: Event Dataset Tap
maml: |
  <view class="card">
    <button class="btn" data-name="Espresso" bindtap="pick">Order Espresso</button>
    <button class="btn" data-name="Macchiato" bindtap="pick">Order Macchiato</button>
  </view>
mass: |
  .card { padding: 16px; background: #fff; border-radius: 8px; display: flex; flex-direction: column; gap: 8px; }
  .btn { padding: 10px; background: #f3f4f6; border: 1px solid #ccc; border-radius: 6px; }
data: |
  {}
:::
