# html-vas-response

## Overview

This plugin collects responses to an arbitrary HTML string using a point-and-click visual analogue scale.

## Loading

```html
<script src="https://unpkg.com/@jspsych-contrib/plugin-html-vas-response@3.0.0"></script>
```

### Webpack

The browser script expects jsPsych to provide the global `jsPsychModule`. If you import the plugin into a webpack experiment, a direct import can fail with `ReferenceError: jsPsychModule is not defined`. In your jsPsych npm project, install the plugin and the webpack loaders:

```sh
npm install @jspsych-contrib/plugin-html-vas-response
npm install --save-dev imports-loader exports-loader
```

Use the loaders to supply jsPsych and export the plugin class:

```js
import jsPsychHtmlVasResponse from "imports-loader?type=commonjs&imports=single|jspsych|jsPsychModule!exports-loader?type=commonjs&exports=single|jsPsychHtmlVasResponse!@jspsych-contrib/plugin-html-vas-response";
```

Set the trial's `type` to `jsPsychHtmlVasResponse` as in the [example](docs/jspsych-html-vas-response.md#example).

## Compatibility

jsPsych v8.0. For compatibility with jsPsych v7.0, use version 1.2.0 of this plugin.

## Documentation

See [documentation](docs/jspsych-html-vas-response.md)

## Author / Citation

Created by [Isaac Kinley](https://github.com/kinleyid)

Citation:

Kinley, I. (2022, March 7). "A jsPsych plugin for visual analogue scales." Retrieved from https://psyarxiv.com/avj92. DOI: 10.31234/osf.io/avj92
