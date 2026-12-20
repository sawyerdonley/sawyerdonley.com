---
title: CHROMA
summary: An interactive prototype that reads a painting's visual properties and turns them into music, with artwork uploads, playback and MIDI export.
status: prototype
statusNote: Entered in the Handshake AI Skills Studio × Figma challenge, December 2026.
period: December 2026
date: 2026-12-02
role: Design and development
context: Handshake AI Skills Studio × Figma challenge
recognition: "Competition entry: Handshake AI Skills Studio × Figma challenge"
tools:
  - Figma Make
links:
  - label: Interactive demo
    url: https://double-stuff-59855735.figma.site/
image: ../../assets/images/chroma.png
imageAlt: The CHROMA interface. A collection of five paintings on the left, an abstract red, cream and blue painting in the centre with a play button, and a panel on the right listing how colour, light, saturation, texture, contrast and darkness map to musical parameters.
imageCaption: The Listen view. The right-hand panel shows each measured property of the painting and the musical parameter it sets.
aiDisclosure: CHROMA was built with Figma Make, Figma's AI-assisted prototyping tool, which generates and edits application code from prompts and designs.
featured: true
order: 3
---

## The idea

CHROMA treats a painting as a score. It measures visual properties of an image and uses them to set the parameters of a short piece of music, so that two different paintings produce audibly different results. Visitors can play the included collection or upload their own artwork, and export the result as MIDI.

## How a painting becomes sound

The interface shows its working. For each painting it lists the measured value and the musical decision it drives:

<section class="table-wrap" tabindex="0" aria-label="How painting properties map to sound">

| Painting | Sound | How it is used |
| --- | --- | --- |
| Colour | Key and voice | The dominant hue picks a key on the circle of fifths and an instrument voice. |
| Light | Mode and pitch | A brightness score selects the mode, from minor through Dorian and Mixolydian to major and Lydian. |
| Saturation | Tone | More vivid colour adds richer chord extensions and opens the filter. |
| Texture | Tempo and rhythm | Edge density raises the tempo and the number of melody notes. |
| Contrast | Harmony | Higher contrast selects a more mobile chord progression. |
| Darkness | Space | Darker paintings get more reverb. |

</section>

Layout becomes time: the image is read left to right in 16 columns, one bar each. Higher regions play higher notes, and horizontal position sets the stereo pan.

## Limitations

The mappings are fixed rules chosen by design. They are one interpretation of how visual properties might relate to music, not a learned or validated model of that relationship.
