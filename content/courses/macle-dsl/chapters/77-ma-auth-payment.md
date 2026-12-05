# Chapter 77: `ma.*` Auth, User & Payment APIs

> Auth & Payment APIs (`ma.getAuthCode`, `ma.getOpenUserInfo`, `ma.tradePay`) connect your mini-program to Super App user login and checkout.

## In This Chapter

* `ma.getAuthCode` & `ma.getOpenUserInfo`
* `ma.authorize`, `ma.getSetting`, `ma.cancelAuthorize`
* `ma.tradePay` Super App Payments

---

## Password-Free Login (`ma.getAuthCode`)

```javascript
ma.getAuthCode({
  scopes: ["auth_user"],
  success(res) {
    // Send res.authCode to your backend server to verify login
    console.log("Auth code:", res.authCode);
  }
});
```

## Super App Payment (`ma.tradePay`)

```javascript
ma.tradePay({
  orderStr: "...", // Signed order string from your backend
  success(res) {
    console.log("Payment result:", res);
  }
});
```

:::note
**NOTE:** Always generate and sign payment order strings on your **backend server**, never inside the mini-program frontend.
:::
