# Chapter 13: MAML `ma:if` Conditionals

> Conditional rendering (`ma:if`, `ma:elif`, `ma:else`) lets you show or remove sections of MAML markup based on your page data.

## In This Chapter
* `ma:if`, `ma:elif`, `ma:else`
* `ma:if` vs. `hidden`

## Conditional Branches
```maml
<view ma:if="{{score >= 90}}">Grade: A</view>
<view ma:elif="{{score >= 60}}">Grade: Pass</view>
<view ma:else>Grade: Try Again</view>
```

:::note
**NOTE:** `ma:if` is lazy and destroys/recreates nodes; `hidden` keeps nodes rendered and toggles visibility.
:::

:::tryit
title: ma:if / ma:elif / ma:else
maml: |
  <view class="card">
    <text class="title">Score: {{score}}</text>
    <view ma:if="{{score >= 90}}" class="ok">Excellent (A)</view>
    <view ma:elif="{{score >= 60}}" class="pass">Passed</view>
    <view ma:else class="fail">Needs Review</view>
  </view>
mass: |
  .card { padding: 16px; background: #fff; border-radius: 8px; }
  .title { display: block; font-weight: bold; margin-bottom: 8px; }
  .ok { color: #04AA6D; font-weight: bold; }
  .pass { color: #2196F3; font-weight: bold; }
  .fail { color: #e64340; font-weight: bold; }
data: |
  { "score": 92 }
:::
