# Chapter 36: `<picker>` Selector

> `<picker>` opens a native bottom-sheet wheel selector for choosing from custom lists, dates, times, or regions.

## In This Chapter
* Standard Selectors: `selector`, `date`, `time`, `region`

## `<picker>` Example
```maml
<picker mode="selector" range="{{cities}}" value="{{idx}}" bindchange="onCityChange">
  <view class="picker">Selected: {{cities[idx]}}</view>
</picker>
```

:::tryit
title: Picker Display
maml: |
  <view class="card">
    <text class="lbl">Selected City:</text>
    <text class="val">{{city}}</text>
  </view>
mass: |
  .card { padding: 16px; background: #fff; border-radius: 8px; display: flex; justify-content: space-between; }
  .lbl { color: #555; }
  .val { font-weight: bold; color: #04AA6D; }
data: |
  { "city": "Addis Ababa" }
:::
