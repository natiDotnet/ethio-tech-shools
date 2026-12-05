# Chapter 68: Preload Rules (`preloadRule`)

> `preloadRule` in `app.json` downloads subpackages silently in the background when a user visits a specific page, making navigation feel instant.

## In This Chapter
* Background Downloading of Subpackages

```json
// app.json
{
  "preloadRule": {
    "pages/index/index": { "network": "all", "packages": ["packageShop"] }
  }
}
```
