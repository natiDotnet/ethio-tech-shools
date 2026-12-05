# Chapter 53: SJS Response Events

> SJS response events let you handle `touchstart` and `touchmove` gestures directly on the rendering thread using `instance.setStyle()` for smooth 60fps UI.

## In This Chapter
* Smooth Drag Gestures with `ownerInstance.setStyle`

## Rendering-Layer Event Response
SJS can intercept touch events (`touchstart`, `touchmove`) and call `instance.setStyle({ transform: ... })` at 60fps without crossing to the Logic Layer.
