---
title: "TxPWC Dashboard"
description: "An interactive platform to explore hydrologic model outputs, monitoring stations and model performance for the Texas Produced Water Consortium."
weight: 7
draft: false

status: "online"
category: "Dashboards"
group: "software"
icon: "fa-chart-line"
tagline: "Explore the model outputs, monitoring stations and model performance of the Texas Produced Water Consortium project."
tags: ["Dashboard", "Streamlit", "SWAT+ gwflow", "Monitoring data", "Produced water"]

links:
  - label: "Open the dashboard"
    url: "https://txpwc-dashboard.streamlit.app/"
    icon: "fa-up-right-from-square"
    primary: true
  - label: "Source code"
    url: "https://github.com/spark-hydro/txpwc-dashboard"
    icon: "fa-github"
  - label: "About the TxPWC project"
    url: "/research/txpwc/"
    icon: "fa-droplet"

facts:
  - label: "Status"
    value: "Online and in active development"
  - label: "What it shows"
    value: "Watershed model outputs, monitoring stations and model performance"
  - label: "Built with"
    value: "Python and Streamlit"
  - label: "Data it reads"
    value: "CSV files and GeoJSON maps of subbasins and stations"
  - label: "Project"
    value: "Texas Produced Water Consortium (TxPWC)"
  - label: "Author"
    value: "Seonggyu Park"
---

## What it is

The **TxPWC Dashboard** is an interactive platform for the **Texas Produced Water Consortium**. It supports the integrated analysis of surface water and groundwater under produced water management scenarios, and it puts the results of the lab's hydrologic modeling in a form that collaborators can explore without running a model.

It brings together:

- watershed-scale hydrologic model outputs,
- field monitoring data for streamflow, sediment and groundwater,
- spatial datasets such as subbasins and monitoring stations, and
- model performance, measured with objective functions.

It is part of the lab's [TxPWC project](/research/txpwc/) on the hydrologic impacts of purified produced water reuse in the Pecos River Basin.

## What you can do with it

- **Explore the map.** Subbasins are drawn as polygons and colored by attributes such as elevation, area and length. The map centers and zooms on the basin you choose.
- **Look at the stations.** Station-scale data are kept separate from the subbasin layers, because a polygon and a monitoring point mean different things.
- **Compare observed and simulated values.** Time series of what was measured and what the model produced, for each station.
- **Judge the model.** Model performance is evaluated with objective functions, with room for metrics such as NSE, KGE, RMSE and PBIAS.
- **Move between pages with the same context.** The basin, model and scenario you pick are shared across the pages.

## Where it is heading

The next steps listed in the repository are full SWAT+ gwflow integration, scenario comparison tools, uncertainty quantification workflows, machine learning integration, and downloadable analysis products and reports.

{{< mt-callout type="info" title="Opens in its own tab" >}}
The dashboard runs on Streamlit's hosting. If it has not been used for a while it may take a few seconds to wake up when you open it.
{{< /mt-callout >}}
