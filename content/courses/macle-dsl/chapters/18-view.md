# Chapter 18: `<view>` Container

> `<view>` is the fundamental block container in Macle (just like `<div>` in HTML). You use it to group elements, build cards, and create Flexbox layouts.

## In This Chapter
* Core Box Layout
* Flexbox Wrapper

## The `<view>` Component
`<view>` is Macle's equivalent of HTML's `<div>`. Use it to structure cards, rows, columns, and modals.

:::tryit
title: <view> Card Layout
maml: |
  <view class="card">
    <view class="header"><text>Header View</text></view>
    <view class="body"><text>Body View</text></view>
  </view>
mass: |
  .card { background: #fff; border-radius: 8px; overflow: hidden; border: 1px solid #ddd; }
  .header { background: #04AA6D; color: #fff; padding: 10px 14px; font-weight: bold; }
  .body { padding: 14px; font-size: 14px; }
data: |
  {}
:::
