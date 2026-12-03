---
title: "iHydro Check"
description: "A free, private tool that checks SWAT, SWAT+, MODFLOW and APEX model files, and explains error messages, before you run."
weight: 2
draft: false

status: "online"
category: "Diagnostics"
group: "data-driven"
icon: "fa-clipboard-check"
logo: "/images/tools/ihydro-check.jpeg"
tagline: "Check your model files, or paste an error, before you run."
tags: ["SWAT+", "SWAT2012", "MODFLOW", "APEX", "error diagnosis", "runs in your browser"]

links:
  - label: "Open the tool"
    url: "https://dauresy.github.io/check/"
    icon: "fa-up-right-from-square"
    primary: true
  - label: "Evolution record"
    url: "https://dauresy.github.io/check/evolution/"
    icon: "fa-timeline"
  - label: "Report a problem"
    url: "https://github.com/dauresy/check/issues/new/choose"
    icon: "fa-bug"

metrics:
  - value: 9100
    prefix: "~"
    label: "community-reported issues the rules were built from (2009–2026)"
  - value: 141
    label: "model folders that ran, used to test for false alarms"
  - value: 25
    label: "known errors with a documented cause and action"
  - value: 75
    label: "real stopped runs the known errors were checked against"

facts:
  - label: "Status"
    value: "Online, early version"
  - label: "Cost"
    value: "Free"
  - label: "Privacy"
    value: "Runs in your browser. Your files never leave your computer."
  - label: "Models"
    value: "SWAT2012, SWAT+, APEX, MODFLOW (2005, NWT, USG, 6)"
  - label: "Couplings"
    value: "SWAT-MODFLOW, SWAT+MODFLOW, SWAT+ gwflow, APEX-MODFLOW, mf6swatp"
  - label: "Part of"
    value: "The SWAT Issue Atlas project"
  - label: "Authors"
    value: "D. Serrano and S. Park, Texas Tech University"

# What the tool recognizes. level: full | partial | identified
coverage:
  - group: "Surface models"
    items:
      - { name: "SWAT2012", level: "full", note: "Full checks" }
      - { name: "SWAT+", level: "full", note: "Full checks" }
      - { name: "APEX", level: "partial", note: "Basic checks" }
  - group: "Groundwater models"
    items:
      - { name: "MODFLOW 2005 / NWT / USG", level: "full", note: "Full checks" }
      - { name: "MODFLOW 6", level: "partial", note: "Basic checks" }
  - group: "Couplings"
    items:
      - { name: "SWAT-MODFLOW", level: "full", note: "Full checks" }
      - { name: "SWAT+ / gwflow", level: "partial", note: "SWAT+ checks plus gwflow detection" }
      - { name: "SWAT+MODFLOW", level: "partial", note: "SWAT+ side checked" }
      - { name: "APEX-MODFLOW", level: "partial", note: "Link file checked" }
      - { name: "SWAT+ → MODFLOW 6 (mf6swatp)", level: "identified", note: "Identified, plus one check" }

# Copy-and-paste examples from the tool.
examples:
  - kind: "Error message"
    text: "forrtl: severe (24): end-of-file during read, unit 30020"
  - kind: "Error message"
    text: "ERROR REPORT: 1. Model does not have any active nodes."
  - kind: "Workflow"
    text: "What are the steps to couple a SWAT+ model with MODFLOW?"
  - kind: "Evaluation criteria"
    text: "What NSE value is considered acceptable for monthly streamflow calibration?"
---

## What it does

Long model runs fail for avoidable reasons: a missing file, a version mismatch, a setting that cannot work. **iHydro Check** looks for those problems before you press run. It has two ways to help:

- **Check my files.** Drop your model folder. The tool works out what it is (the model, its version, the groundwater module and how they are coupled) and checks it.
- **Ask or paste an error.** Paste an error message or ask a question, and get an explanation with the most likely cause and what to check next.

{{< mt-metrics >}}

## How a check works

1. **Drop in your model folder.** It is read on your computer; nothing is uploaded.
2. **It identifies what you have.** Model, version, groundwater module, grid type and coupling. Versions matter: it tells apart SWAT+ revisions 60, 61 and 62, the older pre-Editor files, folders that mix revisions, and the gwflow grid (structured or unstructured).
3. **It runs the rules for that setup.** Rules come from community-reported problems, then were tested for false alarms on model folders that ran.
4. **You get a report** of what to fix before running.

## What it recognizes

{{< mt-coverage >}}

## Where the answers come from

Answers draw on three sources, all on by default. You can switch one off to see how an answer changes, and each answer says which sources it used.

- **Your documents.** Add PDF manuals (SWAT+, MODFLOW 6, USGS reports) and answers can cite them.
- **Forum findings.** 31 categories summarizing 5,086 coded forum threads, each keeping its real support count.
- **Known errors.** 25 error messages with a known cause and action, linked to 32 forum threads where they were reported.

## Try it

Questions it handles include parameter lookups, file formats, error diagnosis, workflows and evaluation criteria. Copy one of these into the tool:

{{< mt-examples >}}

{{< mt-demo url="https://dauresy.github.io/check/" title="iHydro Check" >}}

## Limits, stated plainly

{{< mt-callout type="warn" title="Early version" >}}
Check the evidence before relying on an answer. Solutions are synthesized from recurring community guidance and official documentation, and they are never copied verbatim from forum posts. Questions that need expert judgement, such as boundary-condition conceptualization, surface water–groundwater exchange behavior or joint calibration, are flagged for expert consultation instead of being answered automatically.
{{< /mt-callout >}}

Found a wrong answer or a false alarm? Please [report it](https://github.com/dauresy/check/issues/new/choose). That feedback is how the rules improve.
