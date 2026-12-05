# Chapter 35: `<slider>` Element

> `<slider>` lets users pick a numeric value by dragging a thumb along a track with configurable `min`, `max`, and `step` intervals.

## In This Chapter
* `min`, `max`, `step`, `show-value`

## Example
```maml
<slider min="0" max="100" step="5" value="50" show-value="true" bindchange="onSlide" />
```

:::tryit
title: Slider Progress
maml: |
  <view class="card">
    <text class="lbl">Volume: 60%</text>
    <progress percent="60" show-info="true" />
  </view>
mass: |
  .card { padding: 16px; background: #fff; border-radius: 8px; }
  .lbl { display: block; margin-bottom: 8px; font-weight: bold; }
data: |
  {}
:::
