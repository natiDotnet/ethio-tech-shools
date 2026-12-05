# Chapter 19: `<scroll-view>` Vertical

> Vertical `<scroll-view>` creates an independently scrollable column inside your page. It requires a fixed `height` in MASS to know when to scroll.

## In This Chapter
* Vertical Scrolling (`scroll-y`)
* Fixed Height Requirement & `scroll-top`

## Vertical `<scroll-view>`
```maml
<scroll-view scroll-y="true" style="height: 150px;" bindscrolltolower="loadMore">
  <view class="row" ma:for="{{rows}}" ma:key="*this">{{item}}</view>
</scroll-view>
```

:::note
**NOTE:** Vertical `<scroll-view>` requires an explicit fixed `height` in MASS.
:::

:::tryit
title: Vertical Scroll-View
maml: |
  <scroll-view scroll-y="true" class="v-scroll">
    <view ma:for="{{rows}}" ma:key="*this" class="row">{{item}}</view>
  </scroll-view>
mass: |
  .v-scroll { height: 140px; overflow-y: auto; background: #fff; border: 1px solid #ccc; border-radius: 6px; padding: 6px; }
  .row { padding: 10px; border-bottom: 1px solid #eee; font-size: 14px; }
data: |
  { "rows": ["Row 1", "Row 2", "Row 3", "Row 4", "Row 5", "Row 6"] }
:::
