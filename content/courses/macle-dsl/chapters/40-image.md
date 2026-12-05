# Chapter 40: `<image>` Element

> `<image>` displays JPG, PNG, SVG, and GIF images in MAML, with `mode` options (`aspectFit`, `aspectFill`, `widthFix`) to control cropping and scaling.

## In This Chapter
* Image Loading, `mode` Cropping, `lazy-load`

## Common `mode` Values
`scaleToFill`, `aspectFit`, `aspectFill`, `widthFix`.

:::tryit
title: Image Component
maml: |
  <view class="card">
    <image class="img" mode="aspectFit" src="data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='200' height='90'><rect width='200' height='90' rx='10' fill='%2304AA6D'/><text x='100' y='52' font-size='20' font-family='sans-serif' fill='white' text-anchor='middle'>Macle Image</text></svg>" />
  </view>
mass: |
  .card { padding: 16px; background: #fff; border-radius: 8px; text-align: center; }
  .img { width: 200px; height: 90px; }
data: |
  {}
:::
