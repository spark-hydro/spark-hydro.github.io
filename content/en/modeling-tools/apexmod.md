---
title: "APEXMOD"
description: "A QGIS plugin that links APEX and MODFLOW, runs APEX-MODFLOW simulations and shows the results."
weight: 5
draft: false

status: "released"
category: "Coupled models"
group: "software"
icon: "fa-seedling"
logo: "/images/tools/apexmod.png"
tagline: "Link APEX and MODFLOW, run the coupled model and see the results, all inside QGIS."
tags: ["QGIS", "APEX", "MODFLOW", "RT3D-Salt", "graphical interface", "Windows and Linux"]

links:
  - label: "Download and source"
    url: "https://github.com/spark-hydro/APEXMOD-plugin"
    icon: "fa-github"
    primary: true
  - label: "Releases"
    url: "https://github.com/spark-hydro/APEXMOD-plugin/releases"
    icon: "fa-box-archive"
  - label: "Paper"
    url: "https://doi.org/10.1016/j.envsoft.2023.105723"
    icon: "fa-book"

metrics:
  - text: "v1.6.1"
    label: "latest release (October 2026)"
  - text: "QGIS 3"
    label: "plugin, version 3.28 or newer"
  - value: 2
    label: "platforms: Windows and Linux"
  - value: 1
    label: "example dataset (the Animas watershed)"

facts:
  - label: "Status"
    value: "Released"
  - label: "Latest version"
    value: "1.6.1 (October 2026)"
  - label: "Platform"
    value: "QGIS 3 plugin for Windows and Linux. QGIS 4 is not supported yet."
  - label: "Model it runs"
    value: "APEX-MODFLOW (AMRS), included in the plugin"
  - label: "Included"
    value: "FloPy and PyShp, and an example dataset"
  - label: "License"
    value: "GPL-2.0"
  - label: "Author"
    value: "Seonggyu Park"
  - label: "Citation"
    value: "Park et al. (2023), Environ. Model. Softw. 165, 105723"
---

## What it does

**APEXMOD** is a QGIS-based graphical interface for coupling **APEX** with **MODFLOW**. APEX simulates the field and the farm, and MODFLOW simulates the groundwater beneath it. APEXMOD helps you in three stages:

1. **Link** APEX and MODFLOW: connect the APEX units to the groundwater model's grid.
2. **Run** APEX-MODFLOW simulations from inside QGIS.
3. **View** the results as maps and charts.

It is the sister plugin of [QSWATMOD2](../qswatmod/): the same idea, applied to agricultural fields instead of watersheds. The framework it supports also covers solute transport, since the paper describes the coupling of APEX, MODFLOW and RT3D-Salt.

{{< mt-metrics >}}

## What is in the repository

- **The plugin source code**, and the releases as ready-to-install packages for Windows and Linux.
- **An example dataset**, the Animas dataset, in the `Inputs` folder.
- **The APEX-MODFLOW program** (AMRS), bundled with the plugin for both systems, so the **Run** button needs nothing else to be installed.

A step-by-step tutorial document is listed in the README as "to be provided".

## Installing it

You need QGIS 3 first (version 3.28 or newer; the maintainers test with 3.44 LTR). Then pick one way to install the plugin:

- **An install script**, `install.ps1` on Windows or `install.sh` on Linux.
- **A ZIP file** from the Releases page, using *Plugins > Manage and Install Plugins > Install from ZIP*.
- **A plugin repository link**, so QGIS offers updates automatically.

FloPy and PyShp come inside the plugin, so there is nothing to add by hand. The full steps, with the exact commands, are in the [repository README](https://github.com/spark-hydro/APEXMOD-plugin).

{{< mt-callout type="warn" title="Windows and Linux results can differ" >}}
The README notes that the Windows build of AMRS gives different RT3D (nitrate) concentrations from the Linux and older Windows builds on the Animas example, and that the authors are still looking into which is right. Keep this in mind if you compare runs across systems.
{{< /mt-callout >}}

## How to cite

If you use APEXMOD, please cite the paper that documents it:

> Park, S., Jeong, J., Motter, E., Bailey, R. T., and Green, C. H. M. (2023). Introducing APEXMOD - A QGIS plugin for developing coupled surface-subsurface hydrologic modeling framework of APEX, MODFLOW, and RT3D-Salt. *Environmental Modelling & Software*, 165, 105723. [https://doi.org/10.1016/j.envsoft.2023.105723](https://doi.org/10.1016/j.envsoft.2023.105723)
