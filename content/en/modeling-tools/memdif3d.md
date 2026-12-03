---
title: "memdif3d"
description: "A fast 3D model of solute diffusing from a mixed source through a membrane, with holes, into a porous medium."
weight: 6
draft: false

status: "released"
category: "Process models"
group: "modeling"
icon: "fa-flask"
tagline: "Membrane diffusion in 3D: solute leaks from a mixed source through a membrane, with holes if you want them, into a porous medium."
tags: ["Diffusion", "Finite volume", "Membrane", "Solute transport", "Fortran", "Docker"]

links:
  - label: "Download and source"
    url: "https://github.com/spark-hydro/memdif3d"
    icon: "fa-github"
    primary: true
  - label: "Documentation"
    url: "https://memdif3d.readthedocs.io/en/latest/"
    icon: "fa-book-open"
  - label: "Releases"
    url: "https://github.com/spark-hydro/memdif3d/releases"
    icon: "fa-box-archive"
  - label: "Report a problem"
    url: "https://github.com/spark-hydro/memdif3d/issues"
    icon: "fa-bug"

metrics:
  - text: "v0.4.7"
    label: "latest release (November 2026)"
  - text: "~2 s"
    label: "for a 28-day run on one core"
  - text: "1 mm"
    label: "cells, with 1-minute time steps"
  - text: "3e-16"
    label: "largest difference from the spreadsheet it replaces"

facts:
  - label: "Status"
    value: "Released, version 0.4.7 (November 2026)"
  - label: "What it solves"
    value: "Diffusion from a fully mixed source cell, through a membrane, into a porous medium"
  - label: "Method"
    value: "Explicit finite volume on a regular 3D grid"
  - label: "Input"
    value: "Text files in MODFLOW 6 style (not compatible with MODFLOW 6)"
  - label: "Programs"
    value: "Linux, Windows and Intel Linux, plus a Docker image with the Python tools"
  - label: "Language"
    value: "Fortran solver, Python tools for input, plots and animations"
  - label: "License"
    value: "MIT"
  - label: "Developed by"
    value: "iHydro M&D Lab, Texas Tech University"
---

## What it does

**memdif3d** simulates a source of solute that is fully mixed, so one concentration describes the whole volume, and that loses solute through a **membrane** into a **porous medium** such as sand. The medium is cut into cubes of 1 mm, and in every one-minute step each cube exchanges solute with its six neighbors in proportion to their concentration difference. Mass is conserved, because what leaves one cell enters the next.

It replaces a spreadsheet model that had to be run in pieces by hand. A 28-day case now runs in about two seconds on one core.

{{< mt-metrics >}}

{{< figure src="/images/tools/memdif3d-domain.png" alt="The memdif3d model domain: a side view with the source cell, the membrane and the sand, a zoom at the membrane, and a plan view of the membrane faces" width="900" caption="The model domain of the example case, drawn to scale from the input files: source cell, membrane, sand, solid plates and boundary cells. Figure from the memdif3d documentation." >}}

## What you can set

- **The source and the membrane.** The membrane is a resistance between the source and the first sand cells, not a layer of cells.
- **Holes and closed faces.** Parts of the membrane can be left open, so the source touches the sand directly, or closed.
- **Sorption and a one-way flow term** in the medium, both optional.
- **A rule for each outer side of the box:** copy a fraction of the neighboring cell, hold a fixed value, or seal it.

## What you get

The whole concentration field once per day or more often, concentration against time at the cells you choose, and restart files, so an interrupted run continues from the last finished day. The Python tools turn these into an interactive HTML viewer of the 3D domain, 3D animations, animated GIFs, a side-by-side comparison of two runs, and a generator for membranes with holes.

## Getting it

Pick one way:

- **A ready-made program** for Linux, Windows or Intel Linux from the Releases page.
- **A Docker image** that holds the model and the Python tools, so nothing else is needed. The documentation has a step-by-step guide for Docker on Windows.
- **From source**, with CMake and a Fortran compiler.

For example, with Docker:

```
docker pull ghcr.io/spark-hydro/memdif3d:latest
docker run --rm --user "$(id -u):$(id -g)" -v "$PWD":/work ghcr.io/spark-hydro/memdif3d /opt/memdif3d/data/reduced_matrix/rm.nam
```

That runs the example included in the image. For your own case, give the path of its name file.

## How far to trust it

The solver reproduces the spreadsheet model to rounding error, about 3e-16 over all cells after a full day of 1,440 steps. The Windows program gives results identical to Linux for the 28-day example. Sorption, flow and the membrane holes are tested against a Python prototype and a sealed-box mass balance, but not yet against a spreadsheet run.

{{< mt-callout type="warn" title="Current limits" >}}
One source cell that touches the membrane, one uniform sand and membrane, cubic cells and explicit time stepping, so the time step is limited by a stability rule that the program checks. The theory, input files and validation are in the [documentation](https://memdif3d.readthedocs.io/en/latest/).
{{< /mt-callout >}}

Questions and bug reports are welcome on [GitHub](https://github.com/spark-hydro/memdif3d/issues).
