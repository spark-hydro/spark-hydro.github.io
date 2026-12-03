---
title: "iHydro Cal"
description: "A Python framework for calibration and uncertainty analysis of integrated hydrological models, built on PEST++."
weight: 3
draft: false

status: "development"
category: "Calibration"
group: "data-driven"
icon: "fa-sliders"
logo: "/images/tools/ihydro-cal.jpeg"
tagline: "Calibrate integrated hydrological models and measure their uncertainty, from one editable parameter table."
tags: ["Calibration", "Uncertainty", "PEST++", "SWAT+", "SWAT-MODFLOW", "Python"]

links:
  - label: "Source code"
    private: true
    note: "Not public yet"
    icon: "fa-github"

facts:
  - label: "Status"
    value: "In development, early (alpha) version 0.0.0b3"
  - label: "Purpose"
    value: "Calibration and uncertainty analysis of integrated hydrological models"
  - label: "Models"
    value: "SWAT, SWAT+, SWAT-MODFLOW and APEX-MODFLOW-RT3D-Salt"
  - label: "Built on"
    value: "PEST++, pyemu and FloPy"
  - label: "Language"
    value: "Python 3.12 or newer"
  - label: "Source"
    value: "Not public yet"
  - label: "Developed by"
    value: "Seonggyu Park and the iHydro M&D Lab, Texas Tech University"
---

## What it is

**iHydro Cal** is the lab's framework for **calibrating integrated hydrological models and quantifying their uncertainty**. Calibration means adjusting model parameters until simulated results match observations, and it is where much of a modeling project's time goes. iHydro Cal gives the different models of the lab one common way to do it, and it uses **PEST++**, the standard USGS tools for parameter estimation and uncertainty analysis, to do the searching.

It is written in Python on top of **pyemu** and **FloPy**, and it is designed for SWAT, SWAT+, SWAT-MODFLOW and APEX-MODFLOW-RT3D-Salt.

## What it covers

- **One framework for several models.** The same workflow applies whether the model is a watershed model alone or coupled to MODFLOW.
- **Calibration with PEST++.** The repository includes Windows builds of the PEST++ programs for parameter estimation (glm), ensemble estimation (ies), sensitivity (sen) and optimization (opt).
- **Uncertainty analysis.** Beyond finding one best parameter set, it quantifies how uncertain the parameters and the predictions are, so that a result can be reported with its uncertainty.
- **Example workflows.** The repository has notebooks that introduce Bayesian thinking and PEST, and that set up and run a calibration by **zones**, by **pilot points** and with an **iterative ensemble smoother**, including an application of SWAT+ with gwflow.

## The parameter table

Parameters are managed in one editable table, a plain CSV file, so it is clear what is being calibrated. In the SWAT+ version, each row describes one calibration parameter:

- **Whether it is active.** A flag switches a parameter on or off without deleting it.
- **How it changes.** The change type, with a percentage change used when none is given.
- **Where it applies.** All model objects, or a list of chosen objects.
- **A name for the optimizer.** Each row carries the parameter name that PEST++ uses.

The table starts from the general list of SWAT+ parameters, and zone-specific rows can be added on top. A zone is a group of model elements, for example the forest HRUs, the range land above a given elevation, or the channels above and below a gauge. That makes it possible to calibrate different parts of a watershed with different parameter sets. The repository includes an example of this approach for the Pecos River Basin with a coupled SWAT+ and MODFLOW 6 model, the basin studied in the lab's [TxPWC project](/research/txpwc/).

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

Calibration is the last step of the workflow described on the [Modeling Tools overview](../): after the model is built and checked, iHydro Cal sets up the parameters and PEST++ searches for the best values and measures their uncertainty.

{{< mt-callout type="info" title="Still in development" >}}
iHydro Cal is an early version (0.0.0b3). It is not yet published as an installable package, and its source code is not public yet. Details such as supported models and how to install it may change as the tool takes shape.
{{< /mt-callout >}}
