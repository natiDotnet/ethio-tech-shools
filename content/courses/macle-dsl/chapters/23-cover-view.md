# Chapter 23: `<cover-view>` & `<cover-image>`

> `<cover-view>` and `<cover-image>` allow you to float text, badges, and buttons on top of native components like `<video>` and `<map>`.

## In This Chapter
* Overlaying Native Components (`<video>`, `<map>`)

## Native Overlays
`<cover-view>` and `<cover-image>` render above native components like `<video>` and `<map>`. Only `<cover-view>`, `<cover-image>`, and `<button>` can be nested inside `<cover-view>`.

:::tryit
title: Overlay Badge Pattern
maml: |
  <view class="stage">
    <text class="bg-label">Native Video / Map Area</text>
    <view class="overlay"><text>LIVE</text></view>
  </view>
mass: |
  .stage { position: relative; height: 140px; background: #282A35; color: #ccc; border-radius: 8px; display: flex; align-items: center; justify-content: center; }
  .overlay { position: absolute; top: 10px; left: 10px; background: #e64340; color: #fff; padding: 2px 8px; border-radius: 4px; font-size: 11px; font-weight: bold; }
data: |
  {}
:::
