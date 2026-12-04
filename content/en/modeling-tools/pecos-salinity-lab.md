---
title: "Pecos Salinity Lab"
description: "An interactive teaching simulation of how salt from treated produced water moves through the Pecos aquifer toward the river and Red Bluff Reservoir."
weight: 9
draft: false

status: "online"
group: "web"
category: "Teaching labs"
icon: "fa-water"
tagline: "Move wells, return points and a monitor on a map of the Pecos, and watch salinity travel through the aquifer."
tags: ["Salinity", "Pecos River", "Groundwater", "Teaching simulation", "Produced water"]

links:
  - label: "Open the lab"
    url: "https://dauresy.github.io/pecos-salinity-lab/"
    icon: "fa-up-right-from-square"
    primary: true
  - label: "Pecos Reservoirs Lab"
    url: "/modeling-tools/pecos-reservoirs/"
    icon: "fa-dam"
  - label: "About the TxPWC project"
    url: "/research/txpwc/"
    icon: "fa-droplet"

facts:
  - label: "Status"
    value: "Online"
  - label: "What it is"
    value: "An idealized teaching simulation, not a calibrated model"
  - label: "Physics"
    value: "Salinity (TDS) moves as a conservative tracer with groundwater, following SWAT+ gwflow physics"
  - label: "Where"
    value: "The Pecos River and aquifer near Red Bluff Reservoir, on the Texas and New Mexico border"
  - label: "Runs in"
    value: "Your browser; nothing to install"
  - label: "Project"
    value: "Texas Produced Water Consortium (TxPWC), Texas Tech University"
---

## What it is

The **Pecos Salinity Lab** lets you ask a simple question and see the answer: if treated produced water is returned to the Pecos River, where does its salt go? It is a simulation you can play with. You place a pumping well, choose where treated water is returned, and move a monitor, and the lab shows how salinity, measured as total dissolved solids (TDS), spreads through the aquifer and the river.

It is part of the lab's work for the [TxPWC project](/research/txpwc/) on the hydrologic effects of reusing purified produced water in the Pecos River Basin.

## What you can do with it

- **Start from the real place.** A map of the Pecos River and Red Bluff Reservoir shows candidate return zones, ranked by risk. The reach upstream of the dam loses water to the aquifer, so a return point there pushes salt toward the reservoir, while a return point downstream of the dam is safer.
- **Change the sources.** Switch the salt source on or off, set its strength, and choose the treatment level of the water (raw, desalinated or polished).
- **Change the river and the aquifer.** Set the flow velocity, the dilution and loss rate, the pumping rate, the hydraulic conductivity, the specific yield, the recharge, the streambed conductivity and the dispersion.
- **Pick the grid.** Run the same case at 500 m, 100 m or 50 m cells and see how resolution changes the plume.
- **Watch it move.** Plan-view maps of salinity, saturation and the water table, and a chart of how far the salt front has advanced over time.
- **Place a monitor.** Move a receptor anywhere on the map to see when the salt arrives and how high the TDS gets.
- **Look inside.** Two cross-sections show how salt drains through the unsaturated zone to the water table, and how it enters the river bank, mixes across the channel and percolates through the streambed.

Hovering over any control explains what it does and how it connects to the aquifer physics.

{{< mt-demo url="https://dauresy.github.io/pecos-salinity-lab/" title="Pecos Salinity Lab" >}}

## How far to trust it

{{< mt-callout type="info" title="A teaching tool" >}}
The Salinity Lab is an idealized simulation made to build intuition. The river path and the reservoir outline are approximate, and the numbers are not calibrated results. The Pecos model that is being calibrated is described on the [TxPWC project page](/research/txpwc/), and its reservoir data are in the [Pecos Reservoirs Lab](../pecos-reservoirs/).
{{< /mt-callout >}}
