# Chapter 65: Component `<slot>`

> `<slot>` lets a parent page inject custom MAML markup inside a custom component, supporting both single default slots and multiple named slots.

## In This Chapter
* Single Slot & Multiple Named Slots

```maml
<!-- Component template -->
<view class="card">
  <slot name="header"></slot>
  <slot></slot>
</view>
```
