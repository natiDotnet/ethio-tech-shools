# Chapter 26: `<rich-text>` Element

> `<rich-text>` renders formatted HTML strings or structured node arrays (headings, bold text, links, lists) safely inside a mini-program page.

## In This Chapter
* Rendering HTML Strings and Node Trees

## Using `<rich-text>`
Pass an HTML string or a JSON node array to `nodes`:

```maml
<rich-text nodes="<p>Hello <b>Macle</b>!</p>" />
```

:::tryit
title: Rich Text Content
maml: |
  <view class="card">
    <text class="bold">Bold Title</text>
    <text> — rendered cleanly inside rich-text.</text>
  </view>
mass: |
  .card { padding: 16px; background: #fff; border-radius: 8px; font-size: 14px; }
  .bold { font-weight: bold; color: #04AA6D; }
data: |
  {}
:::
