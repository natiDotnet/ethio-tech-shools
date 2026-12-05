# Chapter 17: MAML Templates

> MAML `<template>` blocks let you define reusable UI snippets and import them across pages using `<import>` or `<include>`.

## In This Chapter
* `<template>` Definition & Usage
* `<import>` vs. `<include>`

## Defining & Calling Templates
```maml
<template name="badge">
  <view class="badge">{{label}}</view>
</template>
<template is="badge" data="{{label: 'New'}}" />
```

* **`<import src="a.maml" />`**: Imports only `<template>` blocks.
* **`<include src="header.maml" />`**: Copies all non-`<template>` markup inline.

:::tryit
title: Reusable Badge Pattern
maml: |
  <view class="wrap">
    <text class="badge">{{label}}</text>
  </view>
mass: |
  .wrap { padding: 20px; background: #fff; border-radius: 8px; text-align: center; }
  .badge { background: #04AA6D; color: #fff; padding: 6px 14px; border-radius: 16px; font-weight: bold; }
data: |
  { "label": "Featured Template" }
:::
