# Chapter 29: `<input>` Element

> `<input>` captures single-line user input and automatically adapts the mobile keyboard for text, numbers, decimals, ID cards, or masked passwords.

## In This Chapter
* `type` (`text`, `number`, `digit`, `idcard`)
* `password`, `placeholder`, `bindinput`

## Input Example
```maml
<input type="number" placeholder="Enter phone number" maxlength="10" bindinput="onPhone" />
```

:::tryit
title: Text & Number Inputs
maml: |
  <view class="card">
    <text class="lbl">Username</text>
    <input class="inp" placeholder="e.g. abebe" />
    <text class="lbl">PIN</text>
    <input class="inp" type="password" placeholder="Enter PIN" />
  </view>
mass: |
  .card { padding: 16px; background: #fff; border-radius: 8px; }
  .lbl { display: block; font-size: 13px; margin-bottom: 4px; color: #555; }
  .inp { width: 100%; box-sizing: border-box; padding: 8px 10px; border: 1px solid #ccc; border-radius: 6px; margin-bottom: 12px; }
data: |
  {}
:::
