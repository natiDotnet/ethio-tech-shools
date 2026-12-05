# Chapter 64: Component `properties` & `data`

> Inside `Component()`, `properties` defines the public inputs passed from a parent page, while `data` holds the component’s private internal state.

## In This Chapter
* Defining Inputs, Types, and Observers

```javascript
Component({
  properties: {
    title: { type: String, value: "Untitled" }
  },
  data: { internalCount: 0 }
});
```
