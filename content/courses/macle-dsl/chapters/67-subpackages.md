# Chapter 67: Subpackages (`subPackages`)

> Subpackages (`subPackages` in `app.json`) split your mini-program into smaller bundles so users only download the main package at first launch.

## In This Chapter
* Code Splitting & Main Bundle Size Reduction

```json
// app.json
{
  "pages": ["pages/index/index"],
  "subPackages": [
    { "root": "packageShop", "pages": ["pages/cart/cart"] }
  ]
}
```
