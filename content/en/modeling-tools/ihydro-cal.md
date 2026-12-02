---
title: "iHydro Cal"
description: "A calibration tool for hydrologic models, built around an editable parameter table."
weight: 3
draft: false

status: "development"
category: "Calibration"
icon: "fa-sliders"
logo: "/images/tools/ihydro-cal.jpeg"
tagline: "Calibrate hydrologic models from a clear, editable parameter table."
tags: ["Calibration", "SWAT+", "PEST++", "parameter table"]

links:
  - label: "Source code"
    private: true
    note: "Not public yet"
    icon: "fa-github"

facts:
  - label: "Purpose"
    value: "Model calibration"
  - label: "Status"
    value: "In development"
  - label: "Source"
    value: "Not public yet"
  - label: "Models"
    value: "SWAT+ (parameter list for revision 62)"
  - label: "Works with"
    value: "PEST++ parameter names, and the SWAT+ calibration.cal file"
  - label: "Developed by"
    value: "iHydro M&D Lab, Texas Tech University"
---

## What it is

**iHydro Cal** is the lab's tool for calibrating hydrologic models. Calibration means adjusting model parameters until simulated results match observations, and it is where much of a modeling project's time goes. iHydro Cal keeps that work in one place: a **parameter table** that says which parameters change, by how much, and where.

## The parameter table

Each row of the table describes one calibration parameter. In the lab's SWAT+ workflows a row records:

- **Whether it is active.** A flag switches a parameter on or off without deleting it.
- **How it changes.** The change type, with a percentage change used by default.
- **Where it applies.** All model objects, or a chosen list of elements such as the HRUs or channels of one zone.
- **The range to test.** Lower and upper bounds for the search.
- **A name for the optimizer.** Each row carries a parameter name that PEST++ can use.

The table starts from the general list of SWAT+ revision 62 parameters, and zone-specific rows can be added on top of it. That makes it possible to calibrate different parts of a watershed, such as the reaches above and below a gauge, with different parameter sets.

## How a change is applied

SWAT+ reads calibration changes from a `calibration.cal` file. Each parameter uses one of four change types:

| Change type | Meaning | Effect on a value *v* |
|---|---|---|
| `pctchg` | Percent change | v × (1 + change / 100) |
| `abschg` | Absolute change | v + change |
| `absval` | Absolute value | change |
| `relchg` | Relative change | v × (1 + change) |

All changes set to zero reproduce the base model, which gives every calibration run a clean starting point.

## Where it fits

Calibration is the last step of the workflow described on the [Modeling Tools overview](../): after the model is built and checked, iHydro Cal sets up the parameters and PEST++ searches for the best values and measures their uncertainty. The lab uses this approach in projects such as [produced water reuse in the Pecos River Basin](/research/txpwc/).

{{< mt-callout type="info" title="Still in development" >}}
iHydro Cal is under development and its source code is not public yet. The description above reflects how the lab organizes its calibration files, and details such as supported models and how to access the tool may change as it takes shape.
{{< /mt-callout >}}
