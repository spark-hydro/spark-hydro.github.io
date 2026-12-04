---
title: "Pecos Reservoirs Lab"
description: "An interactive tool for thinking through where reuse water could go along the Pecos River, using 2000–2020 data from its five major dams."
weight: 10
draft: false

status: "online"
group: "web"
category: "Data labs"
icon: "fa-dam"
tagline: "See how the five dams of the Pecos are managed, and test where reuse water could be returned to the river."
tags: ["Reservoirs", "Pecos River", "USGS data", "Reuse water", "SWAT+ gwflow"]

links:
  - label: "Open the lab"
    url: "https://dauresy.github.io/pecos-reservoirs/index.html"
    icon: "fa-up-right-from-square"
    primary: true
  - label: "Pecos Salinity Lab"
    url: "/modeling-tools/pecos-salinity-lab/"
    icon: "fa-water"
  - label: "About the TxPWC project"
    url: "/research/txpwc/"
    icon: "fa-droplet"

metrics:
  - value: 5
    label: "dams between New Mexico and Texas"
  - text: "2000–2020"
    label: "period of the real data"
  - value: 17
    label: "daily series you can download"
  - value: 4283
    label: "USGS salinity sampling sites on the map"

facts:
  - label: "Status"
    value: "Online, in development"
  - label: "Dams"
    value: "Santa Rosa, Sumner, Brantley, Avalon and Red Bluff"
  - label: "Data"
    value: "Real USGS and observed daily records, 2000–2020"
  - label: "Model"
    value: "The geometry of the Pecos SWAT+ gwflow project"
  - label: "Runs in"
    value: "Your browser; nothing to install"
  - label: "Project"
    value: "Texas Produced Water Consortium (TxPWC), Texas Tech University"
---

## What it is

The **Pecos Reservoirs Lab** is a companion to the [Pecos Salinity Lab](../pecos-salinity-lab/). It is a tool for thinking through **where reuse water could go along the Pecos River**, using the real management history of its five major dams: Santa Rosa, Sumner, Brantley, Avalon and Red Bluff.

It is built on real data for 2000 to 2020 and on the geometry of the lab's SWAT+ gwflow model of the Pecos, so that what you see on the map is the same river and the same subbasins that the model uses.

{{< mt-metrics >}}

## What you can do with it

- **Explore the map.** The model's river network, subbasins and floodplain and upslope landscape units sit on one map together with real USGS stream gages, observation wells, salinity sampling sites and an evapotranspiration grid. A draggable marker shows a candidate reuse site that you can move along the river.
- **Test a release policy.** In *Flow & Management* you set your own release policy for any dam, or pick a one-click scenario, and watch the river, drawn as a single line through all five dams, light up or go dark.
- **Find where reuse water fits.** In *Where to Place Reuse Water* the same river diagram turns green, yellow and red, so you can click a stretch directly.
- **Look at salinity and fish.** A *Salinity & Fish* tab looks at salinity along the river, and the map shows the verified range of the Pecos pupfish.
- **Check the sources.** A *Sources & Method* tab explains where each layer comes from.

## The data behind it

Each dam has a real inflow gage upstream, a release gage downstream and a storage gage at the reservoir. Compare inflow with outflow for every dam on the same monthly axis, and download all **17 daily series**, either one by one in the SWAT+ daily-recall format or as a single CSV, ready for calibration.

The lab also states what is still missing. For Red Bluff, the gage that is used as its release sits about 19 km north of the dam, and the gage right below the dam has no continuous flow record, so no gage measures the dam's regulated release. The page explains how to work with that, using the official New Mexico to Texas delivery gage and the Delaware River tributary.

{{< mt-demo url="https://dauresy.github.io/pecos-reservoirs/index.html" title="Pecos Reservoirs Lab" >}}

## Where it is heading

{{< mt-callout type="info" title="A simplified indicator for now" >}}
The *dilution capacity* shown for each stretch of river is a simplified indicator. Once the SWAT+ gwflow model of the Pecos is finished, it will be replaced by reach-by-reach simulated salt transport from the Salinity Lab, which closes the loop between reservoir management and where to place reuse water.
{{< /mt-callout >}}
