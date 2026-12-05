# Chapter 16: MAML `ma:key`

> `ma:key` gives each item in a `ma:for` list a unique identifier so Macle can re-order or update list items efficiently without losing input or toggle state.

## In This Chapter
* Why `ma:key` Matters
* Property Name vs. `*this`

## Preserving Component State
When items are added, removed, or re-ordered in a list, `ma:key` tells Macle how to track each item's identity:

1. **Property string**: `ma:key="id"` (when items are objects with a unique `id`).
2. **`*this`**: `ma:key="*this"` (when items are unique strings or numbers).

:::tryit
title: Keyed List Items
maml: |
  <view class="box">
    <view ma:for="{{users}}" ma:key="id" class="row">
      <text>#{{item.id}} — {{item.name}}</text>
    </view>
  </view>
mass: |
  .box { padding: 12px; background: #fff; border-radius: 8px; }
  .row { padding: 8px; border-bottom: 1px solid #eee; font-size: 14px; }
data: |
  { "users": [{"id": 10, "name": "Sara"}, {"id": 20, "name": "Abel"}] }
:::
