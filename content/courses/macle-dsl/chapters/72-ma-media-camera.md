# Chapter 72: `ma.*` Media & Camera APIs

> Media & Camera APIs (`ma.chooseImage`, `ma.previewImage`, `ma.createCameraContext`) give your mini-program access to photos, video, audio, and the camera.

## In This Chapter

* `ma.chooseImage`, `ma.previewImage`, `ma.compressImage`
* `ma.chooseVideo` & `ma.createAudioContext`
* `ma.createCameraContext()` & `ma.getRecorderManager()`

---

## Choosing & Previewing Images

```javascript
ma.chooseImage({
  count: 3,
  sizeType: ["compressed"],
  sourceType: ["album", "camera"],
  success(res) {
    ma.previewImage({ urls: res.tempFilePaths });
  }
});
```

| API | Purpose |
| :--- | :--- |
| `ma.chooseImage` | Pick photos from album or take a new photo |
| `ma.previewImage` | Full-screen zoomable image viewer |
| `ma.compressImage` | Compress image quality before upload |
| `ma.saveImageToPhotosAlbum` | Save an image to the phone gallery |
| `ma.createCameraContext` | `takePhoto()`, `startRecord()`, `stopRecord()`, `setZoom()` |
| `ma.getRecorderManager` | Global audio recording manager |
