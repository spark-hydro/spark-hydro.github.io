---
title: "mf6swatp"
description: "A coupling framework that links SWAT+ and MODFLOW 6 for daily surface water–groundwater interaction modeling."
weight: 1
draft: false

status: "development"
category: "Coupled models"
group: "modeling"
icon: "fa-code-branch"
tagline: "SWAT+ and MODFLOW 6, exchanging water every day."
tags: ["SWAT+", "MODFLOW 6", "modflowapi", "Python", "Fortran", "surface–groundwater"]

# Shown on the card and the page header. Set private: false and add a url when the repository is public.
links:
  - label: "Source code"
    private: true
    note: "Not public yet"
    icon: "fa-github"

metrics:
  - text: "Daily"
    label: "exchange time step"
  - value: 2
    label: "coupling modes (sequential, iterative)"
  - value: 6
    label: "roadmap milestones"
  - text: "v0.0.0b"
    label: "current pre-release tag"

facts:
  - label: "Status"
    value: "In development (pre-release)"
  - label: "Surface engine"
    value: "SWAT+, built from source (Fortran)"
  - label: "Groundwater engine"
    value: "MODFLOW 6, controlled at run time through modflowapi"
  - label: "Driver"
    value: "Python (FloPy, NumPy, pandas, Jupyter)"
  - label: "Exchange"
    value: "Daily, sequential first, then iterative"
  - label: "Source"
    value: "Not public yet"
  - label: "Licensing"
    value: "MIT for the original code; SWAT+ (LGPL-2.1) and modflowapi (CC0-1.0) keep their own licenses"

# Drives the interactive diagram on this page. Steps follow the project README.
coupling_modes:
  - id: "sequential"
    label: "Daily sequential"
    badge: "First milestone"
    summary: "Each model runs once per day and hands its results to the other. The simplest design, and the first one we are building."
    steps:
      - actor: "swat"
        flow: "none"
        day: "t"
        title: "SWAT+ runs day t"
        text: "The watershed model simulates one day and estimates recharge and channel conditions."
      - actor: "mf6"
        flow: "fwd"
        day: "t"
        title: "MODFLOW 6 runs the same day"
        text: "The groundwater model receives those values and simulates one day."
      - actor: "mf6"
        flow: "back"
        day: "t"
        title: "Heads and exchange come back"
        text: "MODFLOW 6 returns groundwater heads and exchange terms."
      - actor: "both"
        flow: "none"
        day: "t + 1"
        title: "Advance to day t + 1"
        text: "The simulation moves on and the cycle repeats."
  - id: "iterative"
    label: "Iterative daily"
    badge: "Target design"
    summary: "The same day is run more than once until the two models agree, so groundwater can influence the watershed on the day it happens."
    steps:
      - actor: "swat"
        flow: "none"
        loop: true
        day: "t"
        title: "Save the start-of-day state"
        text: "SWAT+ begins from a saved beginning-of-day snapshot."
      - actor: "swat"
        flow: "none"
        day: "t"
        title: "SWAT+ estimates the day"
        text: "It computes recharge and channel conditions."
      - actor: "mf6"
        flow: "fwd"
        day: "t"
        title: "MODFLOW 6 runs the same day"
        text: "The groundwater model uses those values for day t."
      - actor: "mf6"
        flow: "back"
        day: "t"
        title: "Heads and stream–aquifer exchange return"
        text: "MODFLOW 6 sends heads and exchange terms back to SWAT+."
      - actor: "swat"
        flow: "none"
        loop: true
        day: "t"
        title: "SWAT+ reruns the same day"
        text: "It restarts from the same saved snapshot, now with groundwater feedback."
      - actor: "both"
        flow: "none"
        loop: true
        day: "t"
        title: "Repeat until converged"
        text: "The loop stops when the convergence criteria are met, then the model advances to day t + 1."

roadmap:
  - title: "Build and verify baseline SWAT+ from source"
    state: "done"
    text: "SWAT+ is compiled from a tracked source fork, with each change logged."
  - title: "Set up the Python environment for modflowapi"
    state: "done"
    text: "A reproducible conda environment with MODFLOW 6, modflowapi and FloPy."
  - title: "Recharge-only daily sequential coupling"
    state: "active"
    text: "SWAT+ recharge drives MODFLOW 6 day by day."
  - title: "Channel stage and stream–aquifer exchange"
    state: "active"
    text: "Groundwater exchange returns to SWAT+ channels."
  - title: "SWAT+ snapshot and restore"
    state: "planned"
    text: "Rerun the same day from a saved state."
  - title: "Iterative daily coupling"
    state: "planned"
    text: "Same-day feedback between watershed and groundwater, with convergence criteria."
---

## Why couple SWAT+ with MODFLOW 6

SWAT+ is strong on land, soil and channel processes. MODFLOW 6 is a full groundwater flow engine. **mf6swatp** is our framework for letting the two exchange water day by day, so that a watershed model and a groundwater model can describe the same system instead of two separate ones.

The work is **under active development**. This page describes the design and where we are; it is not yet a finished release.

## How the two models are linked

The coupling uses **MODFLOW 6 with modflowapi** as a groundwater engine that Python can step forward one day at a time, and **SWAT+** as the watershed and channel-routing engine. A Python driver moves the exchange variables between them.

## Two ways to exchange water

Pick a mode below and step through a simulated day.

{{< mt-stepper >}}

{{< mt-callout type="info" title="Why start sequential?" >}}
Sequential exchange is the easiest design to build, test and verify, so it comes first. Iterative coupling needs SWAT+ to save and restore its state in the middle of a run, which is a larger change.
{{< /mt-callout >}}

## What gets exchanged

| Direction | Variable | Purpose |
|---|---|---|
| SWAT+ → MODFLOW 6 | Recharge | Water that leaves the soil profile and reaches the aquifer |
| SWAT+ → MODFLOW 6 | Channel conditions | Stream stage that controls exchange with the aquifer |
| MODFLOW 6 → SWAT+ | Groundwater heads | The state of the aquifer after the day |
| MODFLOW 6 → SWAT+ | Stream–aquifer exchange | Water gained or lost by channels |

## Roadmap

{{< mt-roadmap >}}

## Built to be checked

Coupling errors are easy to hide, so the project follows a few working rules:

- **Small, testable increments**, with automated tests for the input/output and linkage helpers.
- **Mass balance and sign conventions are verified early**, before any new exchange is trusted.
- **Every new exchange variable and restart assumption is documented.**
- **Changes to SWAT+ are tracked separately.** Each one is logged as a short note with the reason and, where useful, a patch file, so it can be reapplied or sent upstream.

## Using it, or helping test it

The source is not public yet. If you work with SWAT+ or MODFLOW 6 and would like to test early versions or discuss the design, get in touch with the lab.
