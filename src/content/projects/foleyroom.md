---
title: FoleyRoom
summary: A browser-based Foley workstation for independent filmmakers and students. AI suggests where sounds belong; the creator records, places and exports the soundtrack.
status: prototype
statusNote: Entry in the IBM AI Builders Challenge, December 2026. The public replay runs on saved cues and the original recorded audio, without live AI inference.
period: December 2026
date: 2026-12-01
role: Design, development and evaluation
context: IBM AI Builders Challenge
methods:
  - Pilot benchmark on annotated clips
  - Automated tests
  - Sample-level audio verification
tools:
  - TypeScript
  - React
  - Vite
  - Express
  - Vitest
  - Web Audio API
  - Gemini API
  - IBM Bob
figures:
  - value: "37"
    label: automated tests passing
  - value: "2.22 s"
    label: median suggestion time, tabletop clip
  - value: "3 of 9"
    label: required events matched within ±1 s, tabletop pilot
links:
  - label: Interactive replay
    url: https://sawyerdonley.github.io/foleyroom/
  - label: Source code
    url: https://github.com/sawyerdonley/foleyroom
  - label: Technical brief (PDF)
    url: https://sawyerdonley.github.io/foleyroom/technical-brief.pdf
  - label: Submission video
    url: https://www.youtube.com/watch?v=hiHIIgIjYdg
image: ../../assets/images/foleyroom-replay.png
imageAlt: The FoleyRoom replay with the sample loaded. A video frame of a mug and a sheet of paper on a table, a selected cue titled “Crumple paper on wood table” with recording instructions, and a timeline holding three recorded cues.
imageCaption: The public replay with the submission sample loaded. The mug cue was placed manually after the model missed it.
aiDisclosure: IBM Bob was the primary development assistant, and Gemini supplies the cue suggestions at runtime. The repository documents the development tool activity and explains which source snapshot best matches the submitted version.
featured: true
order: 2
---

## The problem

Foley is the craft of performing everyday sounds to match action on screen: footsteps, a cup set down, paper crumpled. Independent filmmakers and students usually do it themselves, and the slow part is working out which moments need sound and how to make each one with what is on hand.

FoleyRoom uses AI for that spotting step and leaves the creative work to the person. Its tagline is “AI directs. You create.”

## What I built

- **Suggestions from frames.** The browser samples time-stamped frames from the clip. Gemini receives them with a list of available materials and proposes cues: the action that makes a sound, the frames that show it, an approximate time and a practical way to record it.
- **Human review.** The creator accepts, edits, deletes or adds cues, then records each sound or imports audio. Every sound in the final mix is recorded by the creator; the AI supplies no audio.
- **Mixing and export.** The browser positions the takes with the Web Audio API, previews the mix against the video, and exports a WAV file and a JSON cue sheet.

The pipeline in order:

1. The browser extracts 12 time-stamped JPEG frames.
2. An Express server selects 8 of them and sends them to Gemini.
3. Gemini proposes cues with visual evidence and a recording technique.
4. The server validates cue times and frame references.
5. The creator reviews cues and records or imports audio.
6. An `OfflineAudioContext` places and mixes the takes for preview and export.

## Evaluation

I retested the archived pipeline on 12 December 2026.

<section class="table-wrap" tabindex="0" aria-label="Evaluation results">

| Test | Result |
| --- | --- |
| Original tabletop clip, 3 runs | 3 of 9 required occurrences matched within ±1 s. The mug was missed on every run and the coins were late on every run. |
| Spoon clip and covered-lens control, 3 runs each | 3 hits, 1 false positive and 0 misses at ±0.25, ±0.5 and ±1 s. The same physical spoon event was measured three times. |
| Response time | Median 2.22 s on the tabletop clip and 1.75 s on the spoon and control clips, excluding frame extraction. |
| Audio placement | A test impulse landed on the predicted sample (17,640). After the cue was moved, it landed at sample 26,460. |
| Software checks | 37 automated tests, the TypeScript check and the production build passed. |

</section>

<p class="note">This was a small pilot: two scenes with sounds and one covered-lens control, with repeated requests on the same scenes. It does not establish general detection accuracy. The methodology and raw outputs are in the repository.</p>

## Limitations

- **Detection.** The pilot is too small to estimate accuracy, and on the main clip the model missed or mistimed most required events.
- **Trim control.** In the archived version, trimming a take shifts its placement instead of cutting the audio. This defect is documented and pinned by a test.
- **Scope.** Analysis covers up to 30 seconds of video, cue times are approximate, projects live in memory and the export is mono.
- **Deployment.** The archived server has broad CORS and no rate or spending limit, so it should not be exposed with a paid API key. That is why the public version is a static replay.

## What the evidence changed

- An experiment sending 24 frames instead of 8 did not improve the pilot. It matched none of the required events on the spoon clip within ±1 s, so the original detector stayed in place.
- I published a static replay so reviewers can use the editor and mixer without an account, an API key or live inference costs.
- I documented the trim defect with a test that pins the current behaviour, rather than changing the archived mixer after submission.
