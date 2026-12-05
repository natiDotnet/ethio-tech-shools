# Chapter 25: `<icon>` Element

> `<icon>` renders crisp built-in system status icons (such as `success`, `info`, `warn`, `waiting`, and `search`) without needing external image files.

## In This Chapter
* Built-in Icon `type`, `size`, and `color`

## Supported Icon Types
`success`, `success_no_circle`, `info`, `warn`, `waiting`, `cancel`, `download`, `search`, `clear`.

:::tryit
title: System Icons
maml: |
  <view class="row">
    <icon type="success" size="28" />
    <icon type="info" size="28" />
    <icon type="warn" size="28" />
  </view>
mass: |
  .row { display: flex; gap: 16px; padding: 20px; background: #fff; border-radius: 8px; justify-content: center; }
data: |
  {}
:::
