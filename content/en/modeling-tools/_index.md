---
title: "Tools"
description: "Open tools and diagnostics from the iHydro M&D Lab for integrated surface water–groundwater modeling."
weight: 52
draft: false

kicker: "Open tools · Integrated hydrologic modeling"
lead: "We build the software that sits around our models: interfaces and coupling codes that let surface water and groundwater talk to each other, and diagnostics that catch problems before a long run is wasted. This page tracks what is released, what is still in development, and how the pieces fit together."

# The four families shown on the page. Each tool picks one with `group:` in its own front matter.
groups:
  - key: "modeling"
    title: "Modeling"
    icon: "fa-cubes"
    text: "Process models and coupling codes that simulate how water and solutes move."
  - key: "data-driven"
    title: "Data-driven"
    icon: "fa-chart-line"
    text: "Tools that work from data: check a model and build one from raw data."
  - key: "software"
    title: "Software"
    icon: "fa-laptop-code"
    text: "Plugins and frameworks you install and run to set up, couple and calibrate models."
  - key: "web"
    title: "Web"
    icon: "fa-globe"
    text: "Dashboards and interactive labs that run in your browser, with nothing to install."

# "Where each tool fits" strip. Each item can list tools (page names in this folder).
workflow:
  - title: "Prepare"
    icon: "fa-folder-open"
    text: "Build the SWAT+, SWAT-MODFLOW or MODFLOW inputs for your watershed, and link the models."
    tools: ["ihydro-build", "qswatmod", "apexmod"]
  - title: "Check"
    icon: "fa-clipboard-check"
    text: "Find missing files, version mismatches and known error patterns before you run."
    tools: ["ihydro-check"]
  - title: "Couple and run"
    icon: "fa-code-branch"
    text: "Run surface water and groundwater together, exchanging water every day."
    tools: ["qswatmod", "apexmod", "mf6swatp"]
  - title: "Calibrate and quantify uncertainty"
    icon: "fa-chart-line"
    text: "Use PEST++ to calibrate and to carry uncertainty into management scenarios."
    tools: ["ihydro-cal"]
    links:
      - label: "See the TxPWC project"
        url: "/research/txpwc/"

# Papers co-authored by Dr. Park that these tools build on. Authorship checked against Crossref.
foundations_title: "Selected publications"
foundations_text: "Peer-reviewed papers by Dr. Seonggyu Park and collaborators behind these tools."
foundations:
  - title: "A QGIS-based graphical user interface for application and evaluation of SWAT-MODFLOW models"
    cite: "Park, Nielsen, Bailey, Trolle and Bieger (2019), Environ. Model. Softw. 111, 493–497"
    doi: "10.1016/j.envsoft.2018.10.017"
    text: "The paper that documents QSWATMOD, with an example application."
  - title: "Enhancing SWAT+ simulation of groundwater flow and groundwater–surface water interactions using MODFLOW routines"
    cite: "Bailey, Park, Bieger, Arnold and Allen (2020), Environ. Model. Softw. 126, 104660"
    doi: "10.1016/j.envsoft.2020.104660"
    text: "The gwflow approach to groundwater flow and exchange in SWAT+."
  - title: "Introducing APEXMOD - A QGIS plugin for developing coupled surface-subsurface hydrologic modeling framework of APEX, MODFLOW, and RT3D-Salt"
    cite: "Park, Jeong, Motter, Bailey and Green (2023), Environ. Model. Softw. 165, 105723"
    doi: "10.1016/j.envsoft.2023.105723"
    text: "The paper that documents APEXMOD, the QGIS plugin for coupling APEX and MODFLOW."
---
