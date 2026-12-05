# Chapter 11: MAML Data Binding

> Data binding connects your JavaScript `Page.data` to your `.maml` template using double curly braces `{{ }}` so the UI updates automatically when data changes.

## In This Chapter
* Mustache Syntax `{{ }}` on Text
* Binding Component Attributes

## Text & Attribute Binding
```maml
<view id="card-{{id}}" class="box">
  <text>{{message}}</text>
</view>
```

:::note
**NOTE:** Always wrap expressions inside quotes when binding attributes: `hidden="{{isHidden}}"`.
:::

:::tryit
title: Mustache Text & Attribute Binding
maml: |
  <view id="user-{{id}}" class="card">
    <text class="name">{{name}}</text>
    <text class="role">{{role}}</text>
  </view>
mass: |
  .card { padding: 16px; background: #fff; border-radius: 8px; }
  .name { display: block; font-size: 18px; font-weight: bold; color: #04AA6D; }
  .role { font-size: 14px; color: #555; }
data: |
  { "id": 101, "name": "Dawit", "role": "Macle Developer" }
:::
