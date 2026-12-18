---
title: 'Groundwater flow modeling with MODFLOW: calibrating a confined aquifer and testing its sensitivity'
date: 2026-04-14
kind: research
timeline: 'Spring 2026, University of Oklahoma'
venue: 'Course project, CEES 5853: Groundwater and Seepage, University of Oklahoma'
description: 'Built a transient MODFLOW model of a pumped confined aquifer, calibrated it to observed heads, and tested how hydraulic conductivity, anisotropy and specific storage change the drawdown.'
image: /images/projects/modflow-model-setup.jpg
---

In this project I built a transient MODFLOW model of a confined aquifer and calibrated it against head data from an observation well during a pumping test.

**Model setup**

- A 5,000 m by 5,000 m domain, divided into 5 rows and 5 columns of 1,000 m cells, with an aquifer 100 m thick and a starting head of 100 m.
- A constant-head boundary of 100 m along one side of the model.
- A pumping well at row 3, column 3, pumping 0.15 m³/s (9.0 m³/min, since model time was in minutes), and an observation well at row 4, column 4.

![MODFLOW model setup, showing the constant-head boundary, the pumping well and the observation well](/images/projects/modflow-model-setup.jpg)

**Calibration**

I adjusted horizontal hydraulic conductivity (Kx) and specific storage (Ss) until the modeled head followed the observed head, with the anisotropy ratio fixed at Ky/Kx = 0.88. The final values were Kx = 0.003 m/min, Ky = 0.00264 m/min and Ss = 5.0 x 10⁻⁸ 1/m, all within the given ranges. The calibrated model matched the observed head closely, with a root mean square error of about 0.20 m over 240 minutes.

![Observed and modeled hydraulic head at the observation well for the calibrated model](/images/projects/modflow-calibration.jpg)

**Sensitivity analysis**

I then multiplied each parameter by 0.01, 0.1, 1, 10 and 100, one at a time, and compared the head at the observation well and the head contours at 240 minutes. The model was most sensitive to specific storage. Lower Ss made the aquifer respond much faster and reach a near steady state early, while higher Ss kept the head close to its starting level. Kx controlled how far and how fast the pumping effect spread toward the constant-head boundary, and the anisotropy ratio controlled the direction in which the drawdown spread.

![Sensitivity of hydraulic head to specific storage at the observation well](/images/projects/modflow-sensitivity-ss.jpg)
