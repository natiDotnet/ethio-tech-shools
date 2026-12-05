# Chapter 1: Macle Introduction

> Macle is a mini-program framework that lets you build fast, lightweight mobile apps that run inside a host Super App (like Telebirr) using MAML, MASS, and JavaScript.

## In This Chapter
* Overview of Macle Mini-Programs
* Dual-Thread Model (Rendering Layer vs. Logic Layer)
* Telebirr Super App Context

## What is Macle?
Macle is a Mini-Program platform for building lightweight mobile applications that run inside host Super Apps (such as **Telebirr**) without separate app-store downloads.

| Web Concept | Macle Equivalent | Extension |
| :--- | :--- | :--- |
| HTML | MAML | `.maml` |
| CSS | MASS | `.mass` |
| JS | Page/App JS + SJS | `.js`, `.sjs` |
| Config | JSON | `.json` |

## Dual-Thread Model
1. **Rendering Layer**: Displays MAML + MASS and executes SJS.
2. **Logic Layer**: Runs JavaScript (`App()`, `Page()`, `ma.*` APIs).

:::note
**NOTE:** The Logic Layer has no browser DOM (`document`). Always update the UI with `this.setData()`.
:::

:::tryit
title: Hello Macle
maml: |
  <view class="card">
    <text class="title">Welcome to Macle!</text>
    <text class="sub">Dual-thread mini-program architecture.</text>
  </view>
mass: |
  .card { padding: 18px; background: #fff; border-left: 5px solid #04AA6D; border-radius: 6px; }
  .title { display: block; font-size: 18px; font-weight: bold; color: #04AA6D; margin-bottom: 6px; }
  .sub { font-size: 14px; color: #555; }
data: |
  {}
:::
