# Chapter 49: MASS `@import`

> `@import` lets you split shared colors, typography, and spacing into reusable `.mass` files and import them into `app.mass` or any page.

## In This Chapter
* Modular Stylesheet Imports

## Importing Shared Styles
```css
/* pages/home/home.mass */
@import "../../common/theme.mass";
.title { color: #04AA6D; }
```
