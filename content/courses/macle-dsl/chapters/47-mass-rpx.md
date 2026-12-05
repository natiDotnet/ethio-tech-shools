# Chapter 47: MASS Introduction & `rpx`

> MASS (Macle Style Sheets) styles MAML components using CSS syntax plus `rpx` (responsive pixels), where every phone screen width equals `750rpx`.

## In This Chapter
* 750rpx Screen-Width Standard

## Responsive Pixels (`rpx`)
Macle defines every device screen width as **`750rpx`**. On a 375px screen, `2rpx = 1px`.

:::tryit
title: 750rpx Card
maml: |
  <view class="banner"><text>32rpx Padding &bull; 34rpx Text</text></view>
mass: |
  .banner { background: #04AA6D; color: #fff; padding: 32rpx; border-radius: 16rpx; font-size: 34rpx; text-align: center; }
data: |
  {}
:::
