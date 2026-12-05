# Chapter 2: H5 Config & JSSDK

> Every H5 Mini-Program requires `project.config.json`, `app-config.json`, `.macle.config.json`, and `index.html` to configure routing, permissions, and native JSSDK bridges.

## In This Chapter
* Required H5 Root Files
* Calling `ma.miniProgram` & Native APIs

---

## Required Root Files

```text
/
├── project.config.json   # Project metadata & AppID
├── app-config.json       # Window & page configuration
├── .macle.config.json    # H5 build & entry URL config
└── index.html            # Web SPA entry loading Macle JSSDK
```

## Calling JSSDK APIs

```javascript
ma.miniProgram.getEnv((res) => {
  console.log("Running in Macle:", res.miniprogram);
});
```
