---
title: "iHydro Build"
description: "A research prototype that turns raw watershed data into a running SWAT+ model through a recorded, repeatable procedure, and shows what each building choice changed."
weight: 8
draft: false

status: "development"
category: "Model building"
group: "data-driven"
icon: "fa-hammer"
logo: "/images/tools/ihydro-build.jpeg"
tagline: "Go from raw data to a running SWAT+ model with a recorded, repeatable procedure, and see what each building choice changed."
tags: ["Model building", "SWAT+", "Reproducibility", "Research prototype"]

links:
  - label: "Source code"
    private: true
    note: "Not public yet"
    icon: "fa-github"

metrics:
  - text: "~6 s"
    label: "from rasters to a SWAT+ project, on the Robit catchment"
  - text: "99%+"
    label: "of cells match TauDEM's contributing area on the Pecos project"
  - text: "0.99"
    label: "correlation of yearly flows with QSWAT+, on the same data"
  - value: 77
    label: "automated tests"

facts:
  - label: "Status"
    value: "Research prototype, runs locally, not public yet"
  - label: "Builds"
    value: "SWAT+ models, from a DEM, land use, soils, climate data and an outlet"
  - label: "Where it runs"
    value: "On your own computer; no data leave it"
  - label: "Tested on"
    value: "The Robit and Pecos catchments"
  - label: "Source"
    value: "Not public yet"
  - label: "Developed by"
    value: "iHydro M&D Lab, Texas Tech University"
---

## The problem

Most hydrological models are built by hand in a graphical interface, once, with default settings. The choices that matter, such as the channel threshold, the HRU thresholds, slope bands, the groundwater option and the weather source, are rarely recorded or compared, so nobody can say what each one cost.

[iHydro Check](../ihydro-check/) tells you what is wrong with a model that already exists. **iHydro Build** addresses the earlier question: how do I make the model when I have nothing?

## What it does

iHydro Build helps a modeler go from raw data (DEM, land use, soils, climate and an outlet) to a running SWAT+ model with a **recorded, repeatable procedure**.

1. **Specification.** You describe the model in one file: study area and outlet, data sources, discretization, groundwater and water-quality options, and the SWAT+ revision. The specification is versioned and hashed, so the same input produces the same model.
2. **Local engine.** A small helper program runs on your own computer, so no data leave it. It builds on copies, never on the original files, with time limits and a record of the tool versions.
3. **Two build paths.**
   - *Its own delineation* (D8 flow routing, stream network, sub-basins and HRUs) that writes the project database and drives the SWAT+ Editor from the command line, with no graphical interface.
   - *QSWAT+ in a container*, based on the open CoSWAT-Framework image, so the standard tool runs headless and can be compared with the lab's own path.
4. **Checks after the run.** Precipitation in the model against the input series, water-balance closure, the gwflow budget and water table, recharge against percolation, solute mass balance, and mixed SWAT+ revisions. Each finding says how it is known: from source code, from a sample, or from documentation.
5. **Review view.** Simple charts of the water balance, outlet flow, groundwater budget and water table, with plain-language advice, so the modeler can see the model and decide what to edit.
6. **Decision component (design stage).** Build several variants of one specification, measure each, rank them with a written scoring rule, and recommend one with the evidence beside it. A language model may propose which variants to try and explain the table, but it never writes model files or invents numbers, and the final choice is the modeler's.

{{< mt-metrics >}}

## What has been verified so far

- **A headless build works.** On the Robit catchment (the QSWAT+ tutorial data), it takes about 6 seconds from rasters to a SWAT+ project with 7 sub-basins and 21 HRUs, followed by a 1991–2013 run that finishes cleanly. Building twice gives identical files.
- **Delineation against TauDEM.** On the large Pecos project, the contributing area matches TauDEM's exactly in about 99.0–99.7% of cells, and the channel network has the same number of junctions. The known weak spot is flat ground, where the main stream can be routed differently, so outlets are checked against the expected drainage area.
- **Against QSWAT+.** The same data run in QSWAT+ (in the container) and in the lab's path agree on the outlet and the routing structure, and give yearly flows that correlate at 0.99. They differ in sub-basin count (9 against 7) and in area (about 7%). The 21% difference in mean flow cannot yet be attributed to the delineation, because the two runs used different SWAT+ revisions.
- **A bug caught by comparison.** Importing the weather generator the wrong way silently fed simulated rain to part of the basin. The model ran fine and looked plausible, and two independent implementations disagreeing is what exposed it. The check "model precipitation equals the input" is now built in.
- **Uncalibrated, and not good yet.** Mean simulated flow on Robit is roughly half the observed flow before calibration. Build produces a starting model, not a calibrated one, and that is where [iHydro Cal](../ihydro-cal/) comes in.
- **Tests.** 77 automated tests, covering synthetic terrain with known answers, routing closure, area conservation, determinism and the security of the local helper.

## What is not done yet

- The decision component (variants, scoring and recommendation) is a design, not running code.
- Guided fixes, which would edit a copy of the model, show the difference and keep the provenance, are designed but not implemented.
- The container path is wired to the Robit example, and generalizing it to other basins is pending.
- Downloading data from providers is not part of the local helper, because it has no network access by design.
- A sub-basin-level comparison with QSWAT+ on Pecos is not done, because QSWAT+ merges channels.

## Where it fits

- **[iHydro Check](../ihydro-check/)** finds defects in an existing model and its run.
- **iHydro Build** makes the model from data, checks it before and after the run, and compares building choices.
- **[iHydro Cal](../ihydro-cal/)** calibrates the model and quantifies its uncertainty.

{{< mt-callout type="info" title="A research prototype" >}}
iHydro Build is a research prototype, tested on the Robit and Pecos catchments. It is not public yet, and what is described here may change as it develops.
{{< /mt-callout >}}
