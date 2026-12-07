---
title: "My Productivity Setup as an Account Manager"
description: "How I rebuilt my tools and my desk in 2026: Linux, a Stream Deck turned into a Pomodoro tracker, voice dictation, a control panel for my own apps and a one-click video studio."
pubDate: 2026-11-30
updatedDate: 2026-12-07
tags: ["Productivity", "Automation", "Tools", "Living Post"]
---

> **This is a living post.** I update it whenever my setup changes.

## How I changed my entire setup to deliver faster

At the end of 2025, LLMs started writing and fixing small pieces of code, suggesting changes and other approaches. That's when I saw a real opportunity: building my own tools to increase how much I could deliver, and how fast.

Then OpenClaw arrived, and suddenly you could give your LLM access to your everyday tools, like email and files. I explored the hype a lot, and along the way I learned good practices for using AI to be more productive.

LLMs moved so fast that, a month later, with Claude Code inside VS Code, I was coding my own productivity tools. I no longer had to depend on expensive software that only solved part of my pipeline, as an Account Manager for large accounts and as a founder.

Here are some of those tools. The best part of this work: devices that were forgotten at the back of a drawer, hardware that had a single job, became part of my productivity routine. I gave them a new purpose.

## 1. Moving to Linux

This was my biggest change of 2026. Windows started to limit what I was building: I needed more libraries to code apps, and more control over memory to dedicate the machine to specific tasks, without the ads that come with the system.

Linux was always a bit harder for me, but now an LLM could help me set things up in the terminal, under my supervision. The switch gave me access to open source software, and the freedom to contribute to open projects and build my own applications without the limits of a paid operating system.

## 2. A Stream Deck turned into a Pomodoro tracker

I had a Stream Deck that I used to record videos. Elgato's native software was a bit limited: its biggest advantage was automating OBS Studio (start and stop recording, switch scenes), which is great for streaming, but that's about it.

At some point I decided I needed to track my activities (work, entrepreneurship, personal development, studies, chess) to see how I was really spending my time. So I decided to buy a Pomodoro timer.

While browsing options online, I looked at the Stream Deck sitting idle on my desk and thought: *could I build a Pomodoro inside it?*

It worked. I found **StreamController**, an open source app for Stream Decks, taught my LLM the input file formats from the documentation, and started building my own. It has animated backgrounds, free-form time tracking, Pomodoro sessions, quick switching between tasks, and a daily target with a 7-day average.

![My Stream Deck running the Pomodoro tracker: task, timer and daily target](../../assets/blog/productivity-setup/stream-deck-pomodoro.jpg)

![The same layout in StreamController: back, pause, 25-minute Pomodoro, current task, a flip-clock timer and the progress against today's target](../../assets/blog/productivity-setup/stream-deck-layout.png)

## 3. Speech to text

I built a small app around a spare button on my mouse. Instead of typing long prompts to my LLM (to drive my CRM, for example, or to run AI research), I press the button inside any text field and start talking. It listens, transcribes what I say and pastes it into the field. It runs locally, on my own computer.

![The dictation popup, listening](../../assets/blog/productivity-setup/dictation.png)

## 4. App Manager

With so many applications in development, I needed one place to manage them all. This is where Linux made all the difference: I can now see every local service running, every app I built, how much CPU and memory each one uses, which ports they're on, and more, and start or stop any of them with one click.

Now I know exactly what is running, and where, at all times.

![App Manager: running services and my own apps in one panel](../../assets/blog/productivity-setup/app-manager.png)

## 5. OBS Orchestrator

I also record videos for social media and for clients, like tutorials. Anyone who uses OBS knows that preparing scenes is tedious: for each scene you choose which screen or app to capture, resize it, position it, and so on.

With the Orchestrator, I simply select everything I want to show, and how (full screen, picture-in-picture and so on). It sets up the scenes in OBS and exports a friendly format for StreamController, so my Stream Deck is ready with one button per scene for that video.

I also added recording markers to flag good takes, bad takes and ideas while recording, so editing goes much faster.

![OBS Orchestrator: default scenes, scenes per application and recording markers](../../assets/blog/productivity-setup/obs-orchestrator.png)
