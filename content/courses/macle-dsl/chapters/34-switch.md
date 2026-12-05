# Chapter 34: `<switch>` Element

> `<switch>` renders a native-feeling boolean on/off toggle (or checkbox style) for settings like notifications or dark mode.

## In This Chapter
* Boolean Toggles & `bindchange`

## Example
```maml
<switch checked="{{enabled}}" color="#04AA6D" bindchange="onToggle" />
```

:::tryit
title: Switch Toggle
maml: |
  <view class="row">
    <text>Dark Theme</text>
    <switch checked="true" />
  </view>
mass: |
  .row { display: flex; justify-content: space-between; align-items: center; padding: 16px; background: #fff; border-radius: 8px; font-size: 15px; }
data: |
  {}
:::
