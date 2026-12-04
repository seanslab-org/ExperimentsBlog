---
layout: layouts/post.njk
title: "ArrowMic and the Microphone You Can Aim"
description: "Two laptops, an iPhone laid flat, and the bench tests that turned spatial audio into a desk microphone."
date: 2026-12-04
lastModified: 2026-12-04
permalink: /posts/arrowmic-the-microphone-you-can-aim/index.html
series: "Build notes"
cover: "/assets/arrowmic/two-laptops.jpg"
featured: true
languageLabel: English
---

On the left side of the table, a laptop played someone talking. On the right, another laptop played music. Between them was my iPhone, flat on its back.

In **One person** mode, the arrow pointed toward the voice and the music fell back. In **Two people** mode, the music came back. Same phone, same spot on the table. The second pattern was doing exactly what it would do if two people were sitting across from each other. It was listening at both ends of the same line.

The [47-second demo](https://github.com/locus-at-ownlocus-com/ArrowMic#hear-it-sound-on) starts with the filming camera’s sound, then plays ArrowMic recordings made in the same setup just after filming. Turn the sound on. The change in what you can hear matters more than what the arrow looks like.

I’d already turned [a Spotify Car Thing into a push-to-talk microphone](/posts/i-vibe-coded-a-vibe-code-microphone-for-vibe-coding-on-spotify-car-thing/). With ArrowMic, the control I wanted was direction.

## The four channels Apple gives you

ArrowMic began with a question we were exploring for Locus. Could a phone on a table pay more attention to a person if you drew an arrow toward their seat? I wanted to move the arrow with my finger and leave the phone where it was.

The first route we looked at was the obvious hardware one. An iPhone 16 Pro has four microphones. If you had a signal from each, you could work from the differences between them. The public interface gives an app something else that turns out to be enough to steer a virtual mic.

Through AVFoundation, a supported iPhone can deliver four channels of **first-order Ambisonics**. Think of one channel as the sound pressure at the phone and the other three as signed components along three axes. They describe a sound field. By changing the weights of those directional components, software changes which direction the resulting mono signal favors. The same channels also give us a way to estimate where the strongest direct sound is arriving from. One operation steers the pickup. The other gives Auto aim a direction to follow. [Apple’s spatial audio capture sample](https://developer.apple.com/documentation/avfoundation/capturing-spatial-audio-in-your-ios-app)

The equations were the straightforward part. Then we put the phone on the table.

## The arrow was about 90 degrees off

We played speech through a Mac speaker and turned the iPhone in 45-degree steps. The speaker stayed where it was. This gave us a simple check at each stop. If the laptop was now off the right edge of the phone, the arrow should point right.

Our first mapping was about 90 degrees off. With the phone lying flat, its top corresponded to the positive Y component and its right edge to positive Z. We had started with a different mapping. The direction indicator and the beam shared that mistake, so a plausible-looking arrow could be steering the recording toward the wrong seat.

Even after fixing the axes, one run briefly placed a source in front when it was behind. The flip disappeared when we repeated the test with hands clear of the phone. Another calibration changed substantially when we narrowed the frequency band used to fit it. A screen recording could have shown a smoothly moving arrow through all of this. The laptop in a fixed spot gave us something to check it against.

We ran a separate recording test with an iPhone 16 Pro and the same speech clip from the same loudspeaker. In One person mode at Focus 75 with the voice gate on, the clip was about **41 dB quieter from behind** and **46 dB quieter from the side** than when the arrow pointed toward it. That’s one phone, one room and one playback level. Those figures include the app’s additional processing. The pickup drawing shows the directional response before the voice gate, and a pair of people talking close together in the same direction will be harder to separate. [Test conditions](https://www.ownlocus.com/arrowmic#test-conditions)

## What the drawing had to explain

The app started with the controls of a studio microphone in mind. A mic can have a pattern switch, and you can learn a lot from the little diagram beside it. On a phone, you should also be able to see how that pattern relates to the people around the table.

In an early mockup, the little heads rotated with the dial. That was backwards for the person using it. Everyone has a seat. We fixed the heads in place and let the pickup shape rotate over them. When you drag the arrow, you can see whose seat the mic is favoring. When you change **Focus**, the shape narrows or opens up with it.

<figure>
  <img src="/assets/arrowmic/one-person.webp" width="768" height="1669" style="width:min(100%, 20rem);height:auto" alt="ArrowMic in One person mode, with a green pickup shape extending toward one of the seats around the microphone" loading="lazy" decoding="async">
  <figcaption>In One person mode, the pickup shape moves as you aim. The seats stay put.</figcaption>
</figure>

**One person** favors the direction of the arrow. **Two people** uses a figure-eight pattern for two seats facing each other. **Group** picks up all around the phone. **Voice only** does a separate job. It uses a small on-device speech detector to turn down sounds such as typing and clatter. Direction tells the app where sound is coming from. The speech detector helps it decide when there’s a voice to keep.

The rest of the work was making a recorder I’d trust at a table. It keeps going when the screen locks. If a call interrupts it, it saves what it has. The file is a standard mono 44.1 kHz, 24-bit WAV that stays on the phone until you share it. Once the interview starts, I want to put the phone down and pay attention to the person across from me.

## The app and the source

The [public ArrowMic repository](https://github.com/locus-at-ownlocus-com/ArrowMic) contains the SwiftUI recorder, the **ArrowMicKit** signal-processing package, and the test-bench app we used during development. If you want to follow the path from spatial audio to a WAV file, start with [ArrowMicKit](https://github.com/locus-at-ownlocus-com/ArrowMic/tree/main/ArrowMicKit). The code is source-available under the [PolyForm Noncommercial License 1.0.0](https://github.com/locus-at-ownlocus-com/ArrowMic/blob/main/LICENSE.md), which permits noncommercial use under its terms.

[Get ArrowMic on the App Store](https://apps.apple.com/us/app/arrowmic/id6841485574). We tested directional pickup on iPhone 16 Pro. The [device guide](https://www.ownlocus.com/arrowmic/faq) covers other models and ordinary microphone recording.
