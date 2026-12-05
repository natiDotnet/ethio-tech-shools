# Chapter 30: `<textarea>` Element

> `<textarea>` provides a multi-line text box for comments, addresses, or feedback, with support for `auto-height` and character limits (`maxlength`).

## In This Chapter
* Multi-line Input, `auto-height`, `maxlength`

## `<textarea>` Example
```maml
<textarea placeholder="Write your comment..." auto-height="true" maxlength="200" />
```

:::tryit
title: Multi-Line Textarea
maml: |
  <view class="card">
    <text class="lbl">Delivery Notes</text>
    <textarea class="ta" placeholder="Gate code or landmarks..."></textarea>
  </view>
mass: |
  .card { padding: 16px; background: #fff; border-radius: 8px; }
  .lbl { display: block; font-size: 13px; margin-bottom: 6px; font-weight: bold; }
  .ta { width: 100%; height: 80px; box-sizing: border-box; padding: 8px; border: 1px solid #ccc; border-radius: 6px; }
data: |
  {}
:::
