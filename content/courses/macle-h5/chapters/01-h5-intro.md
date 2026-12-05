# Chapter 1: H5 Mini-Program Intro

> An H5 Mini-Program lets you run an existing web SPA (HTML/CSS/JS, Vue, or React) inside Macle's WebView container while calling native `ma.*` capabilities through the Macle JSSDK.

## In This Chapter
* When to Choose H5 vs. Native DSL
* H5 Mini-Program Architecture
* Required Dependencies (Macle JSSDK & vConsole)

---

## H5 vs. Native DSL

| Feature | Native DSL | H5 + JSSDK |
| :--- | :--- | :--- |
| **UI Language** | MAML + MASS | Standard HTML + CSS |
| **Startup Speed** | Fastest (native dual-thread) | WebView load time |
| **Best For** | New high-performance mini-apps | Migrating existing web SPAs |

---

## Including the Macle JSSDK

Load the Macle JSSDK in your `index.html` to bridge web JavaScript to native `ma.*` APIs:

```html
<script src="https://macle-sdk-path/macle-jssdk.js"></script>
```
