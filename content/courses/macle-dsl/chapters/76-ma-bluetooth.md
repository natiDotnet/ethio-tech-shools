# Chapter 76: `ma.*` Bluetooth (BLE) APIs

> Bluetooth Low Energy (BLE) APIs (`ma.openBluetoothAdapter`, `ma.createBLEConnection`) let your mini-program discover, connect to, and communicate with nearby BLE hardware.

## In This Chapter

* Initializing & Scanning BLE Devices
* Connecting & Writing Characteristics

---

## Standard BLE Connection Flow

```javascript
ma.openBluetoothAdapter({
  success() {
    ma.startBluetoothDevicesDiscovery({
      success() {
        ma.onBluetoothDeviceFound((res) => {
          console.log("Found BLE device:", res.devices);
        });
      }
    });
  }
});
```

| API | Purpose |
| :--- | :--- |
| `ma.openBluetoothAdapter` / `closeBluetoothAdapter` | Initialize / close Bluetooth module |
| `ma.startBluetoothDevicesDiscovery` / `stopBluetoothDevicesDiscovery` | Start / stop scanning |
| `ma.createBLEConnection` / `closeBLEConnection` | Connect / disconnect a BLE device |
| `ma.getBLEDeviceServices` / `getBLEDeviceCharacteristics` | Discover GATT services & characteristics |
| `ma.writeBLECharacteristicValue` | Write binary data to a BLE characteristic |
