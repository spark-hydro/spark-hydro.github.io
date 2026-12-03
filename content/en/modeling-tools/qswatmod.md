---
title: "QSWATMOD2"
description: "A QGIS plugin that links SWAT and MODFLOW, runs SWAT-MODFLOW simulations and shows the results."
weight: 4
draft: false

status: "released"
category: "Coupled models"
group: "software"
icon: "fa-map-location-dot"
logo: "/images/tools/qswatmod.png"
tagline: "Link SWAT and MODFLOW, run the coupled model and see the results, all inside QGIS."
tags: ["QGIS", "SWAT-MODFLOW", "SWAT", "MODFLOW", "graphical interface", "Windows and Linux"]

links:
  - label: "Download and source"
    url: "https://github.com/spark-hydro/QSWATMOD2-plugin"
    icon: "fa-github"
    primary: true
  - label: "Releases"
    url: "https://github.com/spark-hydro/QSWATMOD2-plugin/releases"
    icon: "fa-box-archive"
  - label: "Tutorial (PDF)"
    url: "https://github.com/spark-hydro/QSWATMOD2-plugin/blob/main/docs/QSWATMOD_tutorial.pdf"
    icon: "fa-file-pdf"
  - label: "Paper"
    url: "https://doi.org/10.1016/j.envsoft.2018.10.017"
    icon: "fa-book"

metrics:
  - text: "v2.11.0"
    label: "latest release (October 2026)"
  - text: "QGIS 3"
    label: "plugin, version 3.28 or newer"
  - value: 2
    label: "platforms: Windows and Linux"
  - value: 2
    label: "tutorial documents, plus an example dataset"

facts:
  - label: "Status"
    value: "Released"
  - label: "Latest version"
    value: "2.11.0 (October 2026)"
  - label: "Platform"
    value: "QGIS 3 plugin for Windows and Linux. QGIS 4 is not supported yet."
  - label: "Model it runs"
    value: "SWAT-MODFLOW3, included in the plugin"
  - label: "Included"
    value: "FloPy and PyShp, an example dataset and two tutorials"
  - label: "Author"
    value: "Seonggyu Park"
  - label: "Citation"
    value: "Park et al. (2019), Environ. Model. Softw. 111, 493–497"
---

## What it does

**QSWATMOD** is a QGIS-based graphical interface for SWAT-MODFLOW. It helps you in three stages:

1. **Link** SWAT and MODFLOW: connect the watershed model's units to the groundwater model's grid.
2. **Run** SWAT-MODFLOW simulations from inside QGIS.
3. **View** the results as maps and charts.

**QSWATMOD2** is the current version, built for QGIS 3. The repository holds the source code, an example dataset and the tutorial documents. Releases are published as ready-to-install plugin packages.

{{< mt-metrics >}}

## New in QSWATMOD2

Two features were added to the original plugin:

- **Add or subtract rows and columns of the MODFLOW grid.** QGIS builds a grid from a spatial extent, not from a number of rows and columns, so it sometimes creates one too many or one too few. You can now check the count and correct it, for example to get exactly 700 m cells over a given subbasin extent.
- **A size threshold for disaggregated HRUs.** Linking SWAT to MODFLOW splits HRUs into many very small pieces (DHRUs). For large models these tiny pieces carry little information but slow down linking and the simulation. You can now set a minimum DHRU size. The README tests thresholds from 9,000 to 125,000 m² against using every DHRU.

## Installing it

You need QGIS 3 first (tested with 3.28 LTR and 3.34, and 3.44 LTR on Linux). Then pick one way to install the plugin:

- **An install script**, `install.ps1` on Windows or `install.sh` on Linux.
- **A ZIP file** from the Releases page, using *Plugins > Manage and Install Plugins > Install from ZIP*.
- **A plugin repository link**, so QGIS offers updates automatically.

On Linux the simplest way to get QGIS 3.44 is through conda-forge. The Windows and Linux versions of SWAT-MODFLOW3 are bundled, so there is nothing else to install. The full steps are in the [repository README](https://github.com/spark-hydro/QSWATMOD2-plugin).

{{< mt-callout type="info" title="Check your model before you run it" >}}
[iHydro Check](../ihydro-check/) recognizes SWAT-MODFLOW projects and runs its full set of checks on them, so it is a good step between linking in QSWATMOD2 and starting a long simulation.
{{< /mt-callout >}}

## How to cite

If you use QSWATMOD, please cite the paper that documents it:

> Park, S., Nielsen, A., Bailey, R. T., Trolle, D., and Bieger, K. (2019). A QGIS-based graphical user interface for application and evaluation of SWAT-MODFLOW models. *Environmental Modelling & Software*, 111, 493–497. [https://doi.org/10.1016/j.envsoft.2018.10.017](https://doi.org/10.1016/j.envsoft.2018.10.017)

As the README says, QSWATMOD and SWAT-MODFLOW have been tested in several watersheds, but no warranty is given that either is error-free. Questions and suggestions are welcome through the SWAT-MODFLOW group listed in the repository.
