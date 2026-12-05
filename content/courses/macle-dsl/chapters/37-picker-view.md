# Chapter 37: `<picker-view>` & `<picker-view-column>`

> `<picker-view>` embeds an inline scrolling wheel selector directly inside your page layout rather than popping up from the bottom.

## In This Chapter
* Inline Embedded Scroll Wheels

## Rules
Only `<picker-view-column>` components may be placed inside `<picker-view>`. Each column renders a scrollable wheel directly inside the page.

```maml
<picker-view indicator-style="height: 50px;" style="width: 100%; height: 200px;">
  <picker-view-column>
    <view ma:for="{{years}}" ma:key="*this">{{item}}</view>
  </picker-view-column>
</picker-view>
```
