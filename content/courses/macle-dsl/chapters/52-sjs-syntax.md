# Chapter 52: SJS Syntax & Limitations

> SJS uses an ES5-compatible subset (`var`, `function`, `module.exports`) and is isolated from `ma.*` APIs so it remains fast and safe on the view thread.

## In This Chapter
* ES5 Subset & `module.exports`

## Example
```javascript
// helper.sjs
var format = function(v) { return "ETB " + v; };
module.exports = { format: format };
```

:::note
**NOTE:** SJS uses ES5 (`var`, `function`) and cannot call `ma.*` APIs.
:::
