const fs = require('fs');
const path = require('path');

const DIR = path.join(__dirname, 'content', 'chapters');

const explanations = {
  '01-macle-introduction.md': 'Macle is a mini-program framework that lets you build fast, lightweight mobile apps that run inside a host Super App (like Telebirr) using MAML, MASS, and JavaScript.',
  '02-project-structure.md': 'Every Macle mini-program follows a strict folder layout: global config files sit at the root, and each page is a matching 4-file unit (.maml, .mass, .js, .json).',
  '03-app-json-pages.md': 'The `pages` array in `app.json` registers every screen in your mini-program; the first path in the list automatically becomes your app’s home page.',
  '04-app-json-window.md': 'The `window` object in `app.json` controls the default top navigation bar color, title text, and background appearance across all pages.',
  '05-app-json-tabbar.md': 'The `tabBar` section in `app.json` creates a persistent bottom navigation bar with 2 to 5 tabs, custom icons, and active highlight colors.',
  '06-app-lifecycle.md': '`app.js` is the entry point of your mini-program. It registers global lifecycle hooks (`onLaunch`, `onShow`, `onHide`, `onError`) that run for the entire app.',
  '07-global-data.md': '`globalData` in `app.js` lets you store shared state (like user info or theme settings) and read or update it from any page using `getApp()`.',
  '08-page-json.md': 'A page’s `.json` file overrides the global `window` settings from `app.json` for that single page—such as changing the title bar color or enabling pull-down refresh.',
  '09-page-lifecycle.md': 'Every page `.js` file uses `Page()` to register lifecycle hooks (`onLoad`, `onShow`, `onReady`, `onHide`, `onUnload`) that run as the user opens, views, or leaves the page.',
  '10-pull-down-refresh.md': 'Macle provides built-in page hooks for `onPullDownRefresh()` (swipe down to reload) and `onReachBottom()` (infinite scroll when reaching the bottom).',
  '11-maml-data-binding.md': 'Data binding connects your JavaScript `Page.data` to your `.maml` template using double curly braces `{{ }}` so the UI updates automatically when data changes.',
  '12-maml-expressions.md': 'Inside `{{ }}` bindings, MAML supports simple JavaScript-like expressions—including math, string concatenation, and ternary (`? :`) conditions.',
  '13-maml-if.md': 'Conditional rendering (`ma:if`, `ma:elif`, `ma:else`) lets you show or remove sections of MAML markup based on your page data.',
  '14-maml-block.md': '`<block>` is a non-rendering logical wrapper tag. Use it to group multiple sibling components under a single `ma:if` or `ma:for` without adding extra `<view>` nodes.',
  '15-maml-for.md': '`ma:for` repeats a component for every item in an array, giving you `item` (current element) and `index` (current position) inside the loop.',
  '16-maml-key.md': '`ma:key` gives each item in a `ma:for` list a unique identifier so Macle can re-order or update list items efficiently without losing input or toggle state.',
  '17-maml-templates.md': 'MAML `<template>` blocks let you define reusable UI snippets and import them across pages using `<import>` or `<include>`.',
  '18-view.md': '`<view>` is the fundamental block container in Macle (just like `<div>` in HTML). You use it to group elements, build cards, and create Flexbox layouts.',
  '19-scroll-view-vertical.md': 'Vertical `<scroll-view>` creates an independently scrollable column inside your page. It requires a fixed `height` in MASS to know when to scroll.',
  '20-scroll-view-horizontal.md': 'Horizontal `<scroll-view>` (`scroll-x="true"`) lets users swipe left and right through category chips, product cards, or image strips.',
  '21-swiper.md': '`<swiper>` is a built-in touch carousel container for hero banners and onboarding slides, with support for autoplay, indicator dots, and looping.',
  '22-swiper-item.md': '`<swiper-item>` represents a single slide inside a `<swiper>` carousel. Its width and height automatically stretch to 100% of the parent `<swiper>`.',
  '23-cover-view.md': '`<cover-view>` and `<cover-image>` allow you to float text, badges, and buttons on top of native components like `<video>` and `<map>`.',
  '24-text.md': '`<text>` displays inline text in MAML. Unlike plain text inside `<view>`, `<text>` supports long-press selection, preserved spaces, and HTML entity decoding.',
  '25-icon.md': '`<icon>` renders crisp built-in system status icons (such as `success`, `info`, `warn`, `waiting`, and `search`) without needing external image files.',
  '26-rich-text.md': '`<rich-text>` renders formatted HTML strings or structured node arrays (headings, bold text, links, lists) safely inside a mini-program page.',
  '27-progress.md': '`<progress>` displays a horizontal progress bar for file uploads, downloads, or multi-step workflows, with customizable colors and percentage labels.',
  '28-button.md': '`<button>` triggers user actions in Macle and comes with built-in visual styles (`primary`, `default`, `warn`), sizes, disabled states, and loading spinners.',
  '29-input.md': '`<input>` captures single-line user input and automatically adapts the mobile keyboard for text, numbers, decimals, ID cards, or masked passwords.',
  '30-textarea.md': '`<textarea>` provides a multi-line text box for comments, addresses, or feedback, with support for `auto-height` and character limits (`maxlength`).',
  '31-form.md': '`<form>` wraps multiple input controls and collects all named field values together when the user taps a submit or reset button.',
  '32-checkbox.md': '`<checkbox-group>` and `<checkbox>` let users select multiple options from a list and notify your page JS via `bindchange` with the selected values.',
  '33-radio.md': '`<radio-group>` and `<radio>` let users pick exactly one option from a mutually exclusive list.',
  '34-switch.md': '`<switch>` renders a native-feeling boolean on/off toggle (or checkbox style) for settings like notifications or dark mode.',
  '35-slider.md': '`<slider>` lets users pick a numeric value by dragging a thumb along a track with configurable `min`, `max`, and `step` intervals.',
  '36-picker.md': '`<picker>` opens a native bottom-sheet wheel selector for choosing from custom lists, dates, times, or regions.',
  '37-picker-view.md': '`<picker-view>` embeds an inline scrolling wheel selector directly inside your page layout rather than popping up from the bottom.',
  '38-label.md': '`<label>` improves form usability and accessibility by linking a text label to a `<checkbox>`, `<radio>`, or `<switch>` so tapping the text toggles the control.',
  '39-navigator.md': '`<navigator>` creates declarative page links in MAML (like HTML’s `<a>` tag), supporting push navigation, redirects, tab switching, and URL query parameters.'
};

let updated = 0;
for (const [file, exp] of Object.entries(explanations)) {
  const p = path.join(DIR, file);
  let text = fs.readFileSync(p, 'utf8');
  const lines = text.split('\n');
  if (lines[2] && lines[2].startsWith('> ')) {
    lines[2] = `> ${exp}`;
  } else {
    lines.splice(1, 0, '', `> ${exp}`);
  }
  fs.writeFileSync(p, lines.join('\n'), 'utf8');
  updated++;
}
console.log('Updated explanations for chapters 1-39:', updated);

