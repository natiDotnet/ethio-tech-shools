# Chapter 14: MAML `<block>` Tag

> `<block>` is a non-rendering logical wrapper tag. Use it to group multiple sibling components under a single `ma:if` or `ma:for` without adding extra `<view>` nodes.

## In This Chapter
* Logical Wrapper Without DOM Nodes

## Using `<block>`
`<block>` is not a visual component — it never renders an element in the page tree. It exists purely to group multiple tags under `ma:if` or `ma:for`:

```maml
<block ma:if="{{showDetails}}">
  <view>Line 1</view>
  <view>Line 2</view>
</block>
```

:::tryit
title: Grouping with <block>
maml: |
  <view class="card">
    <block ma:if="{{visible}}">
      <text class="h">Grouped Header</text>
      <text class="p">Grouped Paragraph (no extra wrapper view)</text>
    </block>
  </view>
mass: |
  .card { padding: 16px; background: #fff; border-radius: 8px; }
  .h { display: block; font-weight: bold; color: #04AA6D; margin-bottom: 4px; }
  .p { font-size: 14px; color: #444; }
data: |
  { "visible": true }
:::
