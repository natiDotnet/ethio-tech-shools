# Chapter 15: MAML `ma:for` Loops

> `ma:for` repeats a component for every item in an array, giving you `item` (current element) and `index` (current position) inside the loop.

## In This Chapter
* Iterating Arrays
* Default `item` and `index` vs. Custom Names

## Looping with `ma:for`
```maml
<view ma:for="{{fruits}}" ma:for-index="idx" ma:for-item="fruit" ma:key="*this">
  {{idx + 1}}. {{fruit}}
</view>
```

:::tryit
title: Iterating an Array with ma:for
maml: |
  <view class="list">
    <view ma:for="{{fruits}}" ma:key="*this" class="row">
      <text>{{index + 1}}. {{item}}</text>
    </view>
  </view>
mass: |
  .list { padding: 12px; background: #fff; border-radius: 8px; }
  .row { padding: 8px; border-bottom: 1px solid #eee; font-size: 14px; }
data: |
  { "fruits": ["Mango", "Avocado", "Papaya"] }
:::
