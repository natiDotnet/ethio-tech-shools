# Chapter 21: `<swiper>` Carousels

> `<swiper>` is a built-in touch carousel container for hero banners and onboarding slides, with support for autoplay, indicator dots, and looping.

## In This Chapter
* Banners & Autoplay
* `indicator-dots` & `interval`

## `<swiper>` Attributes
| Attribute | Default | Description |
| :--- | :--- | :--- |
| `indicator-dots` | `false` | Show pagination dots |
| `autoplay` | `false` | Auto-advance slides |
| `interval` | `5000` | Delay between slides (ms) |
| `circular` | `false` | Loop seamlessly |

:::tryit
title: Swiper Banner Preview
maml: |
  <swiper indicator-dots="true" autoplay="true" class="banner-box">
    <swiper-item class="slide s1"><text>Promo Banner 1</text></swiper-item>
  </swiper>
mass: |
  .banner-box { border-radius: 10px; overflow: hidden; }
  .slide { padding: 36px 16px; text-align: center; color: #fff; font-weight: bold; font-size: 18px; }
  .s1 { background: linear-gradient(135deg, #04AA6D, #059862); }
data: |
  {}
:::
