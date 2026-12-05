const fs = require('fs');
const path = require('path');

const CHAPTERS_DIR = path.join(__dirname, 'content', 'chapters');
fs.mkdirSync(CHAPTERS_DIR, { recursive: true });

const modules = [
  {
    title: 'Module 1: Introduction & Fundamentals',
    chapters: [
      { id: 'ch01', title: '1. Macle Introduction', file: '01-macle-introduction.md' },
      { id: 'ch02', title: '2. Project Structure', file: '02-project-structure.md' },
      { id: 'ch03', title: '3. app.json Pages', file: '03-app-json-pages.md' },
      { id: 'ch04', title: '4. app.json Window', file: '04-app-json-window.md' },
      { id: 'ch05', title: '5. app.json TabBar', file: '05-app-json-tabbar.md' },
      { id: 'ch06', title: '6. app.js App Lifecycle', file: '06-app-lifecycle.md' },
      { id: 'ch07', title: '7. Global Data', file: '07-global-data.md' }
    ]
  },
  {
    title: 'Module 2: Page Config & Lifecycle',
    chapters: [
      { id: 'ch08', title: '8. page.json Configuration', file: '08-page-json.md' },
      { id: 'ch09', title: '9. Page() Lifecycle Hooks', file: '09-page-lifecycle.md' },
      { id: 'ch10', title: '10. Pull-Down Refresh', file: '10-pull-down-refresh.md' }
    ]
  },
  {
    title: 'Module 3: MAML Template Syntax',
    chapters: [
      { id: 'ch11', title: '11. MAML Data Binding', file: '11-maml-data-binding.md' },
      { id: 'ch12', title: '12. MAML Expressions', file: '12-maml-expressions.md' },
      { id: 'ch13', title: '13. MAML ma:if Conditionals', file: '13-maml-if.md' },
      { id: 'ch14', title: '14. MAML <block> Tag', file: '14-maml-block.md' },
      { id: 'ch15', title: '15. MAML ma:for Loops', file: '15-maml-for.md' },
      { id: 'ch16', title: '16. MAML ma:key', file: '16-maml-key.md' },
      { id: 'ch17', title: '17. MAML Templates', file: '17-maml-templates.md' }
    ]
  },
  {
    title: 'Module 4: View Containers',
    chapters: [
      { id: 'ch18', title: '18. <view> Container', file: '18-view.md' },
      { id: 'ch19', title: '19. <scroll-view> Vertical', file: '19-scroll-view-vertical.md' },
      { id: 'ch20', title: '20. <scroll-view> Horizontal', file: '20-scroll-view-horizontal.md' },
      { id: 'ch21', title: '21. <swiper> Carousels', file: '21-swiper.md' },
      { id: 'ch22', title: '22. <swiper-item>', file: '22-swiper-item.md' },
      { id: 'ch23', title: '23. <cover-view> & <cover-image>', file: '23-cover-view.md' }
    ]
  },
  {
    title: 'Module 5: Basic Content Elements',
    chapters: [
      { id: 'ch24', title: '24. <text> Element', file: '24-text.md' },
      { id: 'ch25', title: '25. <icon> Element', file: '25-icon.md' },
      { id: 'ch26', title: '26. <rich-text> Element', file: '26-rich-text.md' },
      { id: 'ch27', title: '27. <progress> Bar', file: '27-progress.md' }
    ]
  },
  {
    title: 'Module 6: Form Controls & Inputs',
    chapters: [
      { id: 'ch28', title: '28. <button> Element', file: '28-button.md' },
      { id: 'ch29', title: '29. <input> Element', file: '29-input.md' },
      { id: 'ch30', title: '30. <textarea> Element', file: '30-textarea.md' },
      { id: 'ch31', title: '31. <form> Container', file: '31-form.md' },
      { id: 'ch32', title: '32. <checkbox> & Group', file: '32-checkbox.md' },
      { id: 'ch33', title: '33. <radio> & Group', file: '33-radio.md' },
      { id: 'ch34', title: '34. <switch> Element', file: '34-switch.md' },
      { id: 'ch35', title: '35. <slider> Element', file: '35-slider.md' },
      { id: 'ch36', title: '36. <picker> Selector', file: '36-picker.md' },
      { id: 'ch37', title: '37. <picker-view> & Column', file: '37-picker-view.md' },
      { id: 'ch38', title: '38. <label> Element', file: '38-label.md' }
    ]
  },
  {
    title: 'Module 7: Navigation & Media',
    chapters: [
      { id: 'ch39', title: '39. <navigator> Element', file: '39-navigator.md' },
      { id: 'ch40', title: '40. <image> Element', file: '40-image.md' },
      { id: 'ch41', title: '41. <video> Element', file: '41-video.md' },
      { id: 'ch42', title: '42. <audio> Element', file: '42-audio.md' },
      { id: 'ch43', title: '43. <camera> Element', file: '43-camera.md' },
      { id: 'ch44', title: '44. <web-view> Element', file: '44-web-view.md' },
      { id: 'ch45', title: '45. <page-meta> Element', file: '45-page-meta.md' },
      { id: 'ch46', title: '46. <map> Element', file: '46-map.md' }
    ]
  },
  {
    title: 'Module 8: MASS Style Sheets',
    chapters: [
      { id: 'ch47', title: '47. MASS Intro & rpx', file: '47-mass-rpx.md' },
      { id: 'ch48', title: '48. MASS Selectors', file: '48-mass-selectors.md' },
      { id: 'ch49', title: '49. MASS @import', file: '49-mass-import.md' },
      { id: 'ch50', title: '50. MASS Flexbox', file: '50-mass-flexbox.md' }
    ]
  },
  {
    title: 'Module 9: SJS (Safe JavaScript)',
    chapters: [
      { id: 'ch51', title: '51. SJS Introduction', file: '51-sjs-intro.md' },
      { id: 'ch52', title: '52. SJS Syntax & Limits', file: '52-sjs-syntax.md' },
      { id: 'ch53', title: '53. SJS Response Events', file: '53-sjs-events.md' },
      { id: 'ch54', title: '54. SJS to Logic Bridge', file: '54-sjs-callmethod.md' }
    ]
  },
  {
    title: 'Module 10: State & Events',
    chapters: [
      { id: 'ch55', title: '55. Event Handling (bind/catch)', file: '55-events-bind-catch.md' },
      { id: 'ch56', title: '56. Event Object & dataset', file: '56-event-dataset.md' },
      { id: 'ch57', title: '57. this.setData() Rules', file: '57-setdata-rules.md' }
    ]
  },
  {
    title: 'Module 11: Core Platform APIs',
    chapters: [
      { id: 'ch58', title: '58. Routing APIs', file: '58-api-routing.md' },
      { id: 'ch59', title: '59. Feedback APIs', file: '59-api-feedback.md' },
      { id: 'ch60', title: '60. Local Storage APIs', file: '60-api-storage.md' },
      { id: 'ch61', title: '61. Network Requests', file: '61-api-request.md' },
      { id: 'ch62', title: '62. WebSockets', file: '62-api-websocket.md' }
    ]
  },
  {
    title: 'Module 12: Custom Components',
    chapters: [
      { id: 'ch63', title: '63. Component Setup', file: '63-component-setup.md' },
      { id: 'ch64', title: '64. properties & data', file: '64-component-props.md' },
      { id: 'ch65', title: '65. Component <slot>', file: '65-component-slot.md' },
      { id: 'ch66', title: '66. Custom Events', file: '66-component-events.md' }
    ]
  },
  {
    title: 'Module 13: Subpackages & Launch',
    chapters: [
      { id: 'ch67', title: '67. Subpackages (subPackages)', file: '67-subpackages.md' },
      { id: 'ch68', title: '68. Preload Rules (preloadRule)', file: '68-preload-rule.md' },
      { id: 'ch69', title: '69. Security Rules', file: '69-security-rules.md' },
      { id: 'ch70', title: '70. Building & Release', file: '70-building-release.md' }
    ]
  }
];

fs.writeFileSync(
  path.join(__dirname, 'content', 'chapters.json'),
  JSON.stringify(
    {
      siteTitle: 'Macle Developer Tutorial',
      siteSubtitle: 'Complete 70-Chapter One-Topic-Per-Chapter Curriculum',
      sections: modules
    },
    null,
    2
  )
);

console.log('Wrote chapters.json with', modules.length, 'modules and', modules.reduce((s, m) => s + m.chapters.length, 0), 'chapters.');
