# Chapter 31: `<form>` Container

> `<form>` wraps multiple input controls and collects all named field values together when the user taps a submit or reset button.

## In This Chapter
* Aggregating Values via `bindsubmit` & `bindreset`

## Form Submission
Give every input a `name` attribute inside `<form>`:

```maml
<form bindsubmit="onSubmit" bindreset="onReset">
  <input name="email" placeholder="Email" />
  <button form-type="submit" type="primary">Submit</button>
</form>
```

:::tryit
title: Form Container
maml: |
  <view class="card">
    <input class="inp" placeholder="Your Email" />
    <button class="btn" bindtap="showDemoToast">Submit Form</button>
  </view>
mass: |
  .card { padding: 16px; background: #fff; border-radius: 8px; }
  .inp { width: 100%; box-sizing: border-box; padding: 8px; border: 1px solid #ccc; border-radius: 6px; margin-bottom: 10px; }
  .btn { width: 100%; background: #04AA6D; color: #fff; border: none; padding: 10px; border-radius: 6px; }
data: |
  {}
:::
