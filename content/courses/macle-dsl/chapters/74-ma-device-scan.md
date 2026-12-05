# Chapter 74: `ma.*` Device, Scan & Clipboard APIs

> Device APIs (`ma.scanCode`, `ma.getClipboardData`, `ma.getBatteryInfo`, `ma.makePhoneCall`) integrate QR scanning, clipboard, battery, and phone calls.

## In This Chapter

* `ma.scanCode` QR/Barcode Scanner
* `ma.getClipboardData` & `ma.setClipboardData`
* `ma.getBatteryInfo`, `ma.getNetworkType`, `ma.makePhoneCall`

---

## Scanning QR Codes (`ma.scanCode`)

```javascript
ma.scanCode({
  onlyFromCamera: true,
  success(res) {
    console.log("Scanned:", res.result);
  }
});
```

## Clipboard & Phone

```javascript
ma.setClipboardData({ data: "TXN-9981" });
ma.makePhoneCall({ phoneNumber: "+251900000000" });
```

| API | Purpose |
| :--- | :--- |
| `ma.scanCode` | Open QR/barcode scanner |
| `ma.getNetworkType` / `ma.isOnline` | Check Wi-Fi / 4G / offline status |
| `ma.getBatteryInfo` | Read current device battery level |
| `ma.setClipboardData` / `ma.getClipboardData` | Read or write system clipboard |
