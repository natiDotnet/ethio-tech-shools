# Chapter 27: `<progress>` Bar

> `<progress>` displays a horizontal progress bar for file uploads, downloads, or multi-step workflows, with customizable colors and percentage labels.

## In This Chapter
* `percent`, `show-info`, `stroke-width`, and `activeColor`

## `<progress>` Example
```maml
<progress percent="65" show-info="true" stroke-width="6" activeColor="#04AA6D" />
```

:::tryit
title: Progress Bar
maml: |
  <view class="card">
    <text class="lbl">Download Progress</text>
    <progress percent="75" show-info="true" />
  </view>
mass: |
  .card { padding: 16px; background: #fff; border-radius: 8px; }
  .lbl { display: block; font-size: 14px; margin-bottom: 8px; font-weight: bold; }
data: |
  {}
:::
