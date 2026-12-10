# plugin-tapping-speeded

Plugin to administer a speeded tapping test. Participants must press a button (via keystrokes or clicking), as quickly as possible.

## Parameters

In addition to the [parameters available in all plugins](https://www.jspsych.org/latest/overview/plugins#parameters-available-in-all-plugins), this plugin accepts the following parameters.

| Parameter | Type | Default | Description |
| --- | --- | --- | --- |
| `trial_duration` | `INT` | `4000` | Duration of the response period, in milliseconds. Must be greater than `0`. |
| `countdown_duration` | `INT` | `3000` | Controls the countdown pacing before the response period, in milliseconds. |
| `post_trial_delay` | `INT` | `0` | Delay after the response period and before the trial ends, in milliseconds. |
| `response_mode` | `STRING` | `"keyboard"` | Input method: `"keyboard"` collects spacebar presses; `"button"` collects presses on an on-screen button. |
| `trial_prompt` | `STRING` | `"Keep tapping!"` | Prompt displayed during the response period. |
| `show_progress` | `BOOL` | `true` | Whether to show a progress bar during the response period. |
| `progress_interval` | `INT` | `1000` | Progress-bar update interval, in milliseconds. Has no effect when `show_progress` is `false`. |
| `debug` | `BOOL` | `false` | Whether to print trial and tap information to the browser console. |


## Data Generated

In addition to the [default data collected by all plugins](https://www.jspsych.org/latest/overview/plugins#data-collected-by-all-plugins), this plugin collects the following data for each trial.

| Name | Type | Description |
| --- | --- | --- |
| `tap_onsets` | `number[]` | Tap onset times in milliseconds, relative to the start of the response period. |
| `tap_frequency` | `number` | Average number of taps per second, calculated as `tap_onsets.length / (trial_duration / 1000)`. |

## Install

Using the CDN-hosted JavaScript file:

```js
<script src="https://unpkg.com/@jspsych-contrib/plugin-tapping-speeded"></script>
```

Using the JavaScript file downloaded from a GitHub release dist archive:

```js
<script src="jspsych/plugin-tapping-speeded.js"></script>
```

Using NPM:

```
npm install @jspsych-contrib/plugin-tapping-speeded
```

```js
import TappingSpeeded from "@jspsych-contrib/plugin-tapping-speeded";
```


## Examples

### Normal usage

```js
const keyboard_trial = {
  type: jsPsychTappingSpeeded,
  trial_duration: 4000,
  show_progress: false,
  response_mode: "keyboard",
};

const button_trial = {
  type: jsPsychTappingSpeeded,
  trial_duration: 4000,
  countdown_duration: 2000,
  show_progress: true,
  response_mode: "button",
};

```
