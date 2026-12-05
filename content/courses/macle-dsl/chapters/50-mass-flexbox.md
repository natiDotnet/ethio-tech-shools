# Chapter 50: MASS Flexbox

> Flexbox (`display: flex`) is the primary layout system in MASS for aligning rows, columns, cards, and responsive grids.

## In This Chapter
* Building Responsive Mini-App Card Layouts

:::tryit
title: Flexbox Row & Alignment
maml: |
  <view class="flex">
    <view class="box">A</view>
    <view class="box">B</view>
    <view class="box">C</view>
  </view>
mass: |
  .flex { display: flex; justify-content: space-between; gap: 16rpx; }
  .box { flex: 1; background: #04AA6D; color: #fff; padding: 28rpx; text-align: center; border-radius: 12rpx; font-weight: bold; }
data: |
  {}
:::
