# Chapter 12: MAML Expressions

> Inside `{{ }}` bindings, MAML supports simple JavaScript-like expressions—including math, string concatenation, and ternary (`? :`) conditions.

## In This Chapter
* Arithmetic Operations
* String Concatenation & Ternary Logic

## Expressions in `{{ }}`
```maml
<text>Subtotal: {{price * qty}}</text>
<text>{{"Hello, " + user}}</text>
<text>{{paid ? "Paid" : "Pending"}}</text>
```

:::tryit
title: Expressions in MAML
maml: |
  <view class="card">
    <text class="row">Price: ${{price}} &times; {{qty}} = ${{price * qty}}</text>
    <text class="badge">{{paid ? "PAID" : "UNPAID"}}</text>
  </view>
mass: |
  .card { padding: 16px; background: #fff; border-radius: 8px; }
  .row { display: block; font-size: 15px; margin-bottom: 8px; }
  .badge { display: inline-block; padding: 4px 10px; background: #04AA6D; color: #fff; border-radius: 4px; font-size: 12px; }
data: |
  { "price": 12, "qty": 3, "paid": true }
:::
