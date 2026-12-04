---
layout: layouts/post.njk
title: "I Gave Qwen4 35B, Grok, and Astra One Day of Sunlight"
description: "The same Solar Atlas brief went to Qwen4 on my Spark, Grok in Cursor, and Astra in Codex. Each built a working app. The local one is the reason I ran the experiment."
date: 2026-12-04
lastModified: 2026-12-04
permalink: /posts/solar-atlas-qwen4-grok-astra/index.html
series: "Build notes"
cover: "/assets/solar-atlas/earth-terminator.jpg"
featured: false
languageLabel: English
---

I saw [a video on X that follows a day of sunlight across China](https://x.com/szygls/status/2128403115670213040). The clock starts at midnight. Just before three in the morning, daylight starts to reach the far east. Hours later, the last light is still out west. The whole country is on one clock, so you can see just how far the edge of daylight moves across the map. At the end, the film shows how much daylight each city got.

The same day, [Qwen4-35B-A3B came out](https://github.com/QwenLM/Qwen4). I’m building Locus around local models, and I wanted to see what this one could do on my Spark. I pasted the X link into Cursor and typed this right after it:

> learn from this video, and design and build a web application, user input a country, you show similar video

I gave the brief to three agents. Astra made the best app. After trying all three, I went back to Qwen4.

## What I asked them to build

The app takes a country and a date, then plays a day of sunlight in about a minute. You can pause and drag through the day. The map has to calculate where daylight falls as the clock advances. Cities get pins as they reach sunrise or sunset, and when the clock hits 24:00 you get a chart of their day lengths. All the city times use the capital’s time zone so they can be compared on the same clock.

I wanted the apps to recreate the behavior of the film in code. The brief gave them reference imagery and a few numbers they could check. In the China film for June 21, 2026, Fuyuan’s sunrise was at 02:58, Beijing’s at 04:46, and Wuqia’s sunset at 22:37, all on Beijing time. The check allowed five minutes of difference from those reference times. That gave me a [repeatable test for a model whose answers can vary](/software-engineering-from-bit-exact-to-llm-probability/). I also asked for Japan, the United States, Chile, and Norway. Northern Norway in June is a good test. If the sun stays up through midnight, the app has to handle a day with no sunset.

## How I timed the builds

I used **Qwen4-35B-A3B** locally on my NVIDIA DGX Spark, **Grok 4.6 High Fast** in Cursor, and **GPT Astra 6.2** at medium reasoning in Codex. I gave each agent one initial build assignment with the same core brief. Each worked on its own app. I timed each run from the instruction to start building to its first handoff. That included the agent’s implementation, retries, and whatever verification it did before handing the app back.

<figure style="margin-inline:0">
  <img src="/assets/solar-atlas/time-to-first-handoff.png" width="1200" height="628" style="height:auto" alt="Time to first handoff. Qwen4 took 56 minutes 42 seconds, Grok 17 minutes 8 seconds, and Astra 11 minutes 11 seconds." loading="lazy" decoding="async">
  <figcaption>Qwen4 took 56m 42s, Grok 17m 08s, and Astra 11m 11s. One run per setup, through first handoff.</figcaption>
</figure>

Qwen’s agent hit its context limit and resumed the same build in fresh sessions. I kept the clock running. Grok’s clock started at the build instruction, after a separate briefing turn. The runtimes, tools, and verification differed, so these times tell me how long I waited for a first delivery in each setup. They include much more than model generation.

For example, Qwen’s first handoff reported an 84-second browser run through the China film. It put sunrise in Fuyuan at 03:01, sunrise in Beijing at 04:46, and sunset in Wuqia at 22:36. It also reported midnight sun for several northern Norwegian cities. Those checks told me the agent had built something I could try beyond the original China example. The [three apps on Locus Labs](https://labs.ownlocus.com/solar-atlas/) include follow-up work. The times on that page still refer to first delivery.

## What I saw at 8×

In my walkthrough, I picked the United States and played the day at 8× in each app. Qwen had already picked up what made the original interesting. I was surprised by how convincing the interface looked. I could pick another country and get a different daylight film, with its own city times on one shared clock.

Grok looked better to me. Its curved Earth and the way the light reached the map felt closer to the film I had in mind. Astra was the most considered. It put the film and city almanac next to each other. It also showed Alaska and Hawaii in insets. I hadn’t singled those out in the brief. Seeing them was one of those small things that tells you someone thought through what “United States” should mean on that screen.

That’s what **Good**, **Better**, and **Best** mean on the Labs page. They’re my judgments after using these three builds on this task.

## Why I went back to Qwen4

I expected Astra to be better. What surprised me was how much Qwen already understood. As a programmer, I had something concrete to react to. I could see where the interface needed work and give the agent a more specific prompt. We did that with the playback controls and the map after the first handoff.

The most important part for me is where it ran. Qwen did the work on my Spark. I want to keep working with local models. I’m also curious what the community can get running on a MacBook, which is something I’ll have to try separately.

That’s also why I’m building [Locus](https://www.ownlocus.com/), a meeting note-taker that runs models locally. Solar Atlas is a different job, but it gave me something I could open in a browser and judge for myself. A local model got me far enough that I wanted to give it the next prompt.

[Try all three builds on Locus Labs](https://labs.ownlocus.com/solar-atlas/). Start with China on June 21, then try the United States at 8× or Norway in June.

*Cover adapted from Locus Labs’ Solar Atlas artwork. Earth textures by [Solar System Scope](https://www.solarsystemscope.com/textures/), licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).*
