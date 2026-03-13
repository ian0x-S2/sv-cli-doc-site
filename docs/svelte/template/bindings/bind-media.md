# bind: — Media Elements

## summary

audio and video elements support a set of two-way and readonly bindings for playback control and state.

## rules

- two-way bindings: currentTime, playbackRate, paused, volume, muted
- readonly bindings: duration, buffered, seekable, seeking, ended, readyState, played
- video adds readonly: videoWidth, videoHeight
- img has readonly: naturalWidth, naturalHeight
- details element supports bind:open

## examples

Audio:

```svelte
<audio src={clip} bind:duration bind:currentTime bind:paused></audio>
```

Details:

```svelte
<details bind:open={isOpen}>
	<summary>Question</summary>
	<p>Answer</p>
</details>
```

Contenteditable:

```svelte
<div contenteditable="true" bind:innerHTML={html}></div>
```

## related

- bind.md
- bind-dimensions.md
