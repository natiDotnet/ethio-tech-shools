# Chapter 75: `ma.*` Location & Map APIs

> Location APIs (`ma.getLocation`, `ma.createMapContext`) retrieve GPS coordinates and control interactive maps inside your mini-program.

## In This Chapter

* `ma.getLocation()` Coordinates & Speed
* `ma.createMapContext()`
* `locationPrePull` Pre-Fetching

---

## Getting Current Location

```javascript
ma.getLocation({
  type: "gcj02",
  success(res) {
    console.log("Lat:", res.latitude, "Lon:", res.longitude);
  }
});
```

:::note
**NOTE:** `ma.getLocation` requires `scope.location` user authorization. Avoid calling it in a tight loop to conserve battery.
:::
