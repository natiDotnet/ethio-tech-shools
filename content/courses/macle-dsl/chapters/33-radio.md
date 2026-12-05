# Chapter 33: `<radio>` & `<radio-group>`

> `<radio-group>` and `<radio>` let users pick exactly one option from a mutually exclusive list.

## In This Chapter
* Single-Select Radio Buttons & `bindchange`

## Example
```maml
<radio-group bindchange="onSelect">
  <label><radio value="etb" checked="true" /> ETB</label>
  <label><radio value="usd" /> USD</label>
</radio-group>
```

:::tryit
title: Radio Selection
maml: |
  <view class="card">
    <text class="h">Select Currency</text>
    <view class="opt"><text>&#9673; ETB (Ethiopian Birr)</text></view>
    <view class="opt"><text>&#9675; USD (US Dollar)</text></view>
  </view>
mass: |
  .card { padding: 16px; background: #fff; border-radius: 8px; }
  .h { display: block; font-weight: bold; margin-bottom: 8px; }
  .opt { padding: 6px 0; font-size: 14px; }
data: |
  {}
:::
