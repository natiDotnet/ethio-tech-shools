# Chapter 66: Component Custom Events

> Custom components communicate back to their parent page by calling `this.triggerEvent("eventName", detail)`, which the parent listens to with `bindeventName`.

## In This Chapter
* `this.triggerEvent` to Notify Parent Pages

```javascript
// Inside component method
this.triggerEvent("confirm", { id: 123 });
```

```maml
<!-- Parent page -->
<my-card bindconfirm="onCardConfirm" />
```
