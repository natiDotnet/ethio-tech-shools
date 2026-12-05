# Chapter 73: `ma.*` File System APIs

> File System APIs (`ma.getFileSystemManager()`, `ma.downloadFile`, `ma.uploadFile`) let your app read, write, download, upload, and open documents locally.

## In This Chapter

* `ma.getFileSystemManager()`
* `ma.downloadFile` & `ma.uploadFile`
* `ma.openDocument`

---

## Using `FileSystemManager`

```javascript
const fs = ma.getFileSystemManager();
const filePath = `${ma.env.USER_DATA_PATH}/notes.txt`;

fs.writeFile({
  filePath,
  data: "Hello Macle File!",
  encoding: "utf8",
  success() {
    fs.readFile({
      filePath,
      encoding: "utf8",
      success(res) { console.log(res.data); }
    });
  }
});
```

| API | Purpose |
| :--- | :--- |
| `ma.downloadFile` | Download a remote file over HTTPS to a temp path |
| `ma.uploadFile` | Upload a local file via `multipart/form-data` |
| `ma.openDocument` | Open PDF/Office documents natively |
| `FileSystemManager.mkdir` / `readdir` / `unlink` | Create dirs, list files, delete files |
