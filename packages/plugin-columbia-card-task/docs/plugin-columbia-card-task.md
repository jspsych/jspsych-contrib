# plugin-columbia-card-task

The Columbia Card Task measures risk preferences through choices in a card game.

## Parameters

In addition to the [parameters available in all plugins](https://www.jspsych.org/latest/overview/plugins#parameters-available-in-all-plugins), this plugin accepts the following parameters. Parameters with a default value of undefined must be specified. Other parameters can be left unspecified if the default value is acceptable.

| Parameter            | Type   | Default Value | Description |
| -------------------- | ------ | ------------- | ----------- |
| num_cards            | INT    | 32            | Number of cards to display in the grid. |
| num_loss_cards       | INT    | 3             | Number of loss cards in the deck. |
| grid_columns         | INT    | 8             | Number of columns in the card grid. |
| card_width           | INT    | 60            | Card width in pixels. |
| card_height          | INT    | 80            | Card height in pixels. |
| flip_duration        | INT    | 300           | Duration of the card flip animation in milliseconds. |
| loss_value           | INT    | -250          | Points added to the score when a loss card is selected. Use a negative number to take points away. |
| gain_value           | INT    | 10            | Points added to the score when a gain card is selected. |
| instructions         | STRING | "Tap the cards to flip them over. Gain cards give you points, loss cards lose points!" | Text displayed above the cards. Can contain HTML. |
| gain_cards_label     | STRING | "Gain Cards"  | Label for the gain cards in the information panel. |
| loss_cards_label     | STRING | "Loss Cards"  | Label for the loss cards in the information panel. |
| score_label          | STRING | "Points:"     | Label for the score display. |
| continue_button_text | STRING | "Stop"        | Text for the button that ends the trial. |
| card_front_symbol    | STRING | "?"           | Symbol displayed on cards that have not been flipped. |
| starting_score       | INT    | 0             | Score at the start of the trial. |

The trial ends when the participant clicks the button. Selecting a loss card does not end the trial.

## Data Generated

In addition to the [default data collected by all plugins](https://www.jspsych.org/latest/overview/plugins#data-collected-by-all-plugins), this plugin collects the following data for each trial.

| Name             | Type  | Value |
| ---------------- | ----- | ----- |
| cards_clicked    | ARRAY | Index of each card that was clicked, in the order they were clicked. Indices start at 0 and follow the grid from left to right, top to bottom. |
| click_order      | ARRAY | Position of each click in the sequence, starting at 0. |
| total_clicks     | INT   | Total number of cards clicked. |
| response_times   | ARRAY | Time of each card click, in milliseconds from the start of the trial. |
| card_values      | ARRAY | Value of every card in the grid, by card index. |
| total_points     | INT   | Score at the end of the trial, including `starting_score`. |
| points_per_click | ARRAY | Points gained or lost with each click. |

## Install

Using the CDN-hosted JavaScript file:

```js
<script src="https://unpkg.com/@jspsych-contrib/plugin-columbia-card-task"></script>
```

Using the JavaScript file downloaded from a GitHub release dist archive:

```js
<script src="jspsych/plugin-columbia-card-task.js"></script>
```

Using NPM:

```
npm install @jspsych-contrib/plugin-columbia-card-task
```

```js
import ColumbiaCardTask from "@jspsych-contrib/plugin-columbia-card-task";
```


## Examples

### Basic Columbia Card Task

```javascript
var trial = {
  type: jsPsychPluginColumbiaCardTask,
  num_cards: 32,
  num_loss_cards: 3,
  gain_value: 10,
  loss_value: -250,
  instructions: "<p>Click on cards to turn them over. You gain points for each gain card, but lose points for each loss card. You can stop at any time.</p>"
}
```

### High-risk scenario

```javascript
var high_risk_trial = {
  type: jsPsychPluginColumbiaCardTask,
  num_cards: 24,
  num_loss_cards: 6,
  gain_value: 15,
  loss_value: -300,
  grid_columns: 6,
  continue_button_text: "Cash Out",
  instructions: "<p><strong>High Risk Round:</strong> More loss cards, but higher rewards!</p>"
}
```
