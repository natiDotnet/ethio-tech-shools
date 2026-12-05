# Chapter 60: Local Storage APIs

> Local storage APIs (`ma.setStorage`, `ma.getStorage`, `ma.removeStorage`) persist small key-value data on the user’s device across sessions.

## In This Chapter
* `ma.setStorage`, `ma.getStorage`, `ma.removeStorage`

```javascript
ma.setStorageSync("userToken", "xyz");
const token = ma.getStorageSync("userToken");
ma.removeStorageSync("userToken");
```
