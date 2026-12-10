import { dispatchEvent, startTimeline } from "@jspsych/test-utils";

import jsPsychTappingSpeeded from ".";

jest.useFakeTimers();

// A key press helper function.
const keyHelper = async (key: string) => {
  const event = new KeyboardEvent("keydown", {
    key: key,
    bubbles: true,
  });
  Object.defineProperty(event, "timeStamp", { value: performance.now() });

  await dispatchEvent(event);
};

// A click helper function.
const clickHelper = async (id: string) => {
  const event = new MouseEvent("pointerdown", {
    bubbles: true,
  });
  Object.defineProperty(event, "timeStamp", { value: performance.now() });

  const element = document.getElementById(id);
  if (element) {
    await dispatchEvent(event, element);
  }
};

describe("tapping-speeded", () => {
  describe("basic functionality", () => {
    it("should run with default parameters", async () => {
      const { expectFinished, getHTML, getData, displayElement, jsPsych } = await startTimeline([
        {
          type: jsPsychTappingSpeeded,
          trial_duration: 1000,
          countdown_duration: 1000,
        },
      ]);

      await jest.advanceTimersByTimeAsync(3000);

      await expectFinished();
    });

    it("should handle keyboard responses", async () => {
      const { expectFinished, getHTML, getData, displayElement, jsPsych } = await startTimeline([
        {
          type: jsPsychTappingSpeeded,
          trial_duration: 1000,
          countdown_duration: 1000,
        },
      ]);

      // After startTimeline:
      await jest.advanceTimersByTimeAsync(1100); // Finish the countdown.
      for (let i = 0; i < 3; i++) {
        await jest.advanceTimersByTimeAsync(100);
        await keyHelper(" ");
      }

      await jest.advanceTimersByTimeAsync(1000);
      await expectFinished();

      const data = getData().values()[0];
      expect(data.tap_frequency).toBeGreaterThan(0);
      expect(data.tap_onsets).toHaveLength(3);
      expect(data.tap_frequency).toBe(3);
    });

    it("should handle mouse responses", async () => {
      const { expectFinished, getHTML, getData, displayElement, jsPsych } = await startTimeline([
        {
          type: jsPsychTappingSpeeded,
          trial_duration: 1000,
          countdown_duration: 1000,
          response_mode: "button",
        },
      ]);

      // After startTimeline:
      await jest.advanceTimersByTimeAsync(1100); // Finish the countdown.
      for (let i = 0; i < 2; i++) {
        await jest.advanceTimersByTimeAsync(100);
        await clickHelper("tap-button");
      }

      await jest.advanceTimersByTimeAsync(1000);
      await expectFinished();

      const data = getData().values()[0];
      expect(data.tap_frequency).toBeGreaterThan(0);
      expect(data.tap_onsets).toHaveLength(2);
      expect(data.tap_frequency).toBe(2);
    });

    it("should run without progress bar", async () => {
      const { expectFinished, getHTML, getData, displayElement, jsPsych } = await startTimeline([
        {
          type: jsPsychTappingSpeeded,
          trial_duration: 1000,
          countdown_duration: 1000,
          show_progress: false,
        },
      ]);

      await jest.advanceTimersByTimeAsync(3000);

      await expectFinished();
    });
  });
});
