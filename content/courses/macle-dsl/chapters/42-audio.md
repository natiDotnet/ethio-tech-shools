# Chapter 42: `<audio>` Element

> `<audio>` plays music or voice clips inside your page and can be controlled from JavaScript using `ma.createAudioContext()`.

## In This Chapter
* Audio Streaming & `AudioContext`

## `<audio>` Example
```maml
<audio id="myAudio" src="{{audioUrl}}" name="Track 1" controls="true" />
```

Control playback programmatically with `ma.createAudioContext('myAudio')`.
