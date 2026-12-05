# Chapter 28: `<button>` Element

> `<button>` triggers user actions in Macle and comes with built-in visual styles (`primary`, `default`, `warn`), sizes, disabled states, and loading spinners.

## In This Chapter
* `type`, `size`, `plain`, `loading`, `disabled`

## Button Variants
```maml
<button type="primary" size="default">Primary</button>
<button type="default" size="mini">Mini</button>
<button type="warn" loading="true">Deleting...</button>
```

:::tryit
title: Macle Buttons
maml: |
  <view class="card">
    <button class="btn-primary">Primary Button</button>
    <button class="btn-warn">Warn Button</button>
  </view>
mass: |
  .card { padding: 16px; background: #fff; border-radius: 8px; display: flex; flex-direction: column; gap: 10px; }
  .btn-primary { background: #04AA6D; color: #fff; border: none; padding: 10px; border-radius: 6px; font-size: 15px; }
  .btn-warn { background: #e64340; color: #fff; border: none; padding: 10px; border-radius: 6px; font-size: 15px; }
data: |
  {}
:::
