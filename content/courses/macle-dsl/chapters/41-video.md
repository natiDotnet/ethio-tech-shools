# Chapter 41: `<video>` Element

> `<video>` embeds a native video player with playback controls, fullscreen support, and programmatic control via `ma.createVideoContext()`.

## In This Chapter
* Video Playback, `controls`, Full-Screen Events

## `<video>` Example
```maml
<video id="myVideo" src="https://example.com/clip.mp4" controls="true" autoplay="false" />
```

Control playback in JS via `ma.createVideoContext('myVideo')`.
