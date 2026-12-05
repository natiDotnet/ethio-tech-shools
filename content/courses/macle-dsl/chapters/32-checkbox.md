# Chapter 32: `<checkbox>` & `<checkbox-group>`

> `<checkbox-group>` and `<checkbox>` let users select multiple options from a list and notify your page JS via `bindchange` with the selected values.

## In This Chapter
* Multi-Select Checkboxes & `bindchange`

## Example
```maml
<checkbox-group bindchange="onCheck">
  <label><checkbox value="maml" checked="true" /> MAML</label>
  <label><checkbox value="mass" /> MASS</label>
</checkbox-group>
```

:::tryit
title: Checkbox Group
maml: |
  <view class="card">
    <view class="opt"><switch checked="true" /><text>MAML</text></view>
    <view class="opt"><switch /><text>MASS</text></view>
  </view>
mass: |
  .card { padding: 16px; background: #fff; border-radius: 8px; }
  .opt { display: flex; align-items: center; gap: 10px; margin-bottom: 8px; font-size: 14px; }
data: |
  {}
:::
