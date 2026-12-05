# Chapter 24: `<text>` Element

> `<text>` displays inline text in MAML. Unlike plain text inside `<view>`, `<text>` supports long-press selection, preserved spaces, and HTML entity decoding.

## In This Chapter
* Inline Text, `selectable`, `space`, and `decode`

## `<text>` Attributes
| Attribute | Default | Description |
| :--- | :--- | :--- |
| `selectable` | `false` | Allow user to select/copy text |
| `space` | — | Preserve spaces (`ensp`, `emsp`, `nbsp`) |
| `decode` | `false` | Decode HTML entities (`&lt;`, `&amp;`, etc.) |

:::tryit
title: Selectable Text
maml: |
  <view class="card">
    <text selectable="true">Long-press to copy: MACLE-2026</text>
  </view>
mass: |
  .card { padding: 16px; background: #fff; border-radius: 8px; font-size: 15px; }
data: |
  {}
:::
