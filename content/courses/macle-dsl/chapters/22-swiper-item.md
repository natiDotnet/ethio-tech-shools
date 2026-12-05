# Chapter 22: `<swiper-item>`

> `<swiper-item>` represents a single slide inside a `<swiper>` carousel. Its width and height automatically stretch to 100% of the parent `<swiper>`.

## In This Chapter
* Carousel Slides & Sizing Rules

## Using `<swiper-item>`
Only `<swiper-item>` components may be placed directly inside `<swiper>`. Their width and height are automatically set to `100%`.

:::tryit
title: Swiper Item Slide
maml: |
  <view class="slide"><text>Slide 1 (100% width &amp; height inside swiper)</text></view>
mass: |
  .slide { background: #2196F3; color: #fff; padding: 32px 16px; border-radius: 8px; text-align: center; font-weight: bold; }
data: |
  {}
:::
