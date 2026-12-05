# Chapter 39: `<navigator>` Element

> `<navigator>` creates declarative page links in MAML (like HTML’s `<a>` tag), supporting push navigation, redirects, tab switching, and URL query parameters.

## In This Chapter
* Declarative Routing, `open-type`, URL Query Params

## `open-type` Modes
| Mode | Behavior |
| :--- | :--- |
| `navigate` | Push new page onto stack |
| `redirect` | Replace current page |
| `switchTab` | Switch to a `tabBar` page |
| `navigateBack` | Go back `delta` pages |

:::tryit
title: Navigator Link
maml: |
  <view class="card">
    <navigator url="/pages/detail/detail?id=42" open-type="navigate">
      <button class="btn">Go to Detail (id=42)</button>
    </navigator>
  </view>
mass: |
  .card { padding: 16px; background: #fff; border-radius: 8px; }
  .btn { width: 100%; background: #04AA6D; color: #fff; border: none; padding: 10px; border-radius: 6px; }
data: |
  {}
:::
