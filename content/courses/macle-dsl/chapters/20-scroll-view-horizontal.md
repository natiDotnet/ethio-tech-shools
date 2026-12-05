# Chapter 20: `<scroll-view>` Horizontal

> Horizontal `<scroll-view>` (`scroll-x="true"`) lets users swipe left and right through category chips, product cards, or image strips.

## In This Chapter
* Horizontal Scrolling (`scroll-x`)
* `enable-flex` & `white-space: nowrap`

## Horizontal `<scroll-view>`
Set `scroll-x="true"` and `enable-flex="true"` (or `white-space: nowrap`) to create horizontal category strips:

:::tryit
title: Horizontal Scroll-View
maml: |
  <scroll-view scroll-x="true" class="h-scroll">
    <view class="chip">All</view>
    <view class="chip">Food</view>
    <view class="chip">Travel</view>
    <view class="chip">Bills</view>
    <view class="chip">Top-Up</view>
    <view class="chip">Movies</view>
  </scroll-view>
mass: |
  .h-scroll { display: flex; gap: 8px; overflow-x: auto; padding: 10px; background: #fff; border-radius: 8px; }
  .chip { flex-shrink: 0; padding: 6px 14px; background: #D9EEE1; color: #04AA6D; border-radius: 16px; font-size: 13px; font-weight: bold; }
data: |
  {}
:::
