# Chapter 54: SJS to Logic Communication

> When an SJS gesture finishes on the rendering layer, `ownerInstance.callMethod()` bridges back to call a method on your `Page()` in the Logic Layer.

## In This Chapter
* Calling Page Methods via `ownerInstance.callMethod()`

## Crossing Back to Logic
```javascript
// Inside .sjs event handler
ownerInstance.callMethod("onGestureComplete", { offset: 120 });
```
