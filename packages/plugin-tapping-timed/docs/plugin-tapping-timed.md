# plugin-tapping-timed

Plugin to administer a timed tapping test. Participants must tap in sync with a visual cue (html-based) or auditory (a click, via [AudioContext](https://developer.mozilla.org/en-US/docs/Web/API/AudioContext)) cue presented at regular intervals.


## Parameters

In addition to the [parameters available in all plugins](https://www.jspsych.org/latest/overview/plugins#parameters-available-in-all-plugins), this plugin accepts the following parameters. Parameters with a default value of undefined must be specified. Other parameters can be left unspecified if the default value is acceptable.

| Parameter | Type | Default | Description |
| --- | --- | --- | --- |
| `cued_duration` | `INT` | `2000` | Duration of the cued portion (ms). Ignored when `wait_for_sync` is `true`. |
| `uncued_duration` | `INT` | `4000` | Duration of the uncued portion (ms). |
| `intercue_interval` | `INT` | `1000` | Time between cue onsets (ms). Must be greater than `visual_cue_duration`. |
| `cue_modality` | `STRING` | `"visual"` | `"visual"` or `"auditory"`. Auditory cues are a short 1000 Hz click. |
| `visual_cue_duration` | `INT` | `250` | How long a visual cue stays on screen (ms). |
| `visual_cue_html` | `HTML_STRING` | `<div id="cue" style="font-size:64pt;">+</div>` | HTML for the visual cue. It **must contain an element with `id="cue"`**, which is shown and hidden. |
| `response_mode` | `STRING` | `"keyboard"` | `"keyboard"` (spacebar) or `"button"` (on-screen **Tap** button). |
| `cued_prompt` | `STRING` | `"Respond in sync with the cue"` | Prompt shown during the cued portion. |
| `uncued_prompt` | `STRING` | `"Keep responding!"` | Prompt shown during the uncued portion. |
| `wait_for_sync` | `BOOL` | `true` | Wait until the participant is synchronised with the cue before starting the uncued portion. |
| `sync_tolerance` | `INT` | `150` | Maximum asynchrony (ms) to count a tap as in sync. Used only if `wait_for_sync` is `true`. |
| `num_taps_for_sync` | `INT` | `3` | Number of consecutive in-sync taps required. Used only if `wait_for_sync` is `true`. |
| `sync_timeout` | `INT` | `-1` | Sync timeout (in milliseconds) to end the sync routine if the participant fails to sync within the allowed time. Only used if wait_for_sync is true. If set to -1, there is no timeout. |
| `failed_sync_html` | `HTML_STRING` | `<div id="failed-sync" style="font-size:16pt;">Failed to sync!</div>` | Failed sync screen HTML content shown upon sync failure. |
| `show_progress` | `BOOL` | `true` | Show a progress bar during the uncued portion. |
| `progress_interval` | `INT` | `2000` | Progress-bar update interval (ms). No effect if `show_progress` is `false`. |
| `debug` | `BOOL` | `false` | Print cue, tap and sync information to the console. |


## Data Generated

In addition to the [default data collected by all plugins](https://www.jspsych.org/latest/overview/plugins#data-collected-by-all-plugins), this plugin collects the following data for each trial.

| Name | Type | Description |
| --- | --- | --- |
| `cue_onsets` | `{cued: number[], uncued: number[]}` | Cue onset times (ms), relative to the start of each portion. The `uncued` values are the times the cue would have occurred. |
| `tap_onsets` | `{cued: number[], uncued: number[]}` | Tap times (ms), relative to the start of each portion. |
| `tap_asyncs` | `{cued: number[], uncued: number[]}` | Asynchrony (ms; signed) between each tap and the nearest cue. If negative, the nearest cue is in the future. If positive, the nearest cue is in the past. |
| `avg_cued_async` | `number` | Average tap asynchrony during the cued portion of the trial. Signed (see `tap_asyncs`). May be null/undefined if no taps were made.
| `avg_uncued_async` | `number` | Average tap asynchrony during the uncued portion of the trial. Signed (see `tap_asyncs`). May be null/undefined if no taps were made.
| `failed_sync` | `boolean` | Whether the participant failed to sync with the cue during the trial. Only relevant if wait_for_sync is true.

## Install

Using the CDN-hosted JavaScript file:

```js
<script src="https://unpkg.com/@jspsych-contrib/plugin-tapping-timed"></script>
```

Using the JavaScript file downloaded from a GitHub release dist archive:

```js
<script src="jspsych/plugin-tapping-timed.js"></script>
```

Using NPM:

```
npm install @jspsych-contrib/plugin-tapping-timed
```

```js
import TappingTimed from "@jspsych-contrib/plugin-tapping-timed";
```


## Examples

### Fixed cued portion, spacebar

```js
const trial = {
  type: jsPsychTappingTimed,
  wait_for_sync: false,
  intercue_interval: 500,
  cued_duration: 4000,
  uncued_duration: 4000,
  show_progress: false,
  response_mode: "keyboard",
  cue_modality: "visual",
};
```

### Button with synchronisation routine

```js
const trial = {
  type: jsPsychTappingTimed,
  wait_for_sync: true,
  intercue_interval: 500,
  uncued_duration: 4000,
  cued_prompt: "Press the button in sync with the cue",
  sync_tolerance: 150,
  sync_timeout: 5000,
  num_taps_for_sync: 3,
  show_progress: false,
  response_mode: "button",
  debug: true,
};
```

### Progress bar in the uncued portion

```js
const trial = {
  type: jsPsychTappingTimed,
  wait_for_sync: false,
  intercue_interval: 500,
  cued_duration: 4000,
  uncued_duration: 4000,
  progress_interval: 333,
};
```

### Auditory cue

```js
const trial = {
  type: jsPsychTappingTimed,
  wait_for_sync: false,
  intercue_interval: 500,
  cued_duration: 4000,
  uncued_duration: 4000,
  cue_modality: "auditory",
};
```