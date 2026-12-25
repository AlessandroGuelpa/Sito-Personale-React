A Landsat thermal map shows how warm the **surfaces visible to the satellite** are when it passes overhead. To find out how warm the air is at street level, you need a ground measurement. This distinction matters when choosing where to tackle urban heat. A hot roof can stand out on the map even if the pavement next to it is shaded. Conversely, a street with few places to escape the heat may deserve attention even if its colour on the map looks much like that of neighbouring streets.

## Where the number on the map comes from

Landsat records thermal infrared radiation. To estimate surface temperature, the USGS product also uses information on the atmosphere and on emissivity, which describes how efficiently a surface emits thermal radiation. In a city, the signal from an area may include roofs, asphalt and tree canopies. When reading a value, check which surfaces dominate the area and note the acquisition time. A daytime scene captures the conditions during that pass. Studying overnight heat calls for observations taken at night.

Air temperature is measured with a sensor shielded from direct radiation and placed at a documented height. Leaving a thermometer in the sun heats the instrument itself and distorts the comparison. For people walking outdoors, radiant exposure, humidity and wind also matter. The article on [how trees cool urban walking routes](/blog/alberi-citta-calore-progetto) explains why a tree canopy can make a pavement more comfortable by limiting direct radiation.

## A paved lot and a park in the same scene

Take two hypothetical areas observed during the same summer pass by Landsat 8. After excluding invalid pixels, the median of the **ST_B10** temperature band is **50,000** in the paved lot and **45,000** in the park. These are raw digital values. For the Collection 2 Level-2 product, USGS specifies multiplying the raw value by **0.00341802** and adding **149** to obtain kelvin. Subtract **273.15** to convert to degrees Celsius. If your software has already applied the scale and offset, use the units it reports.

1. The paved lot comes out at **46.75 °C**. The park comes out at **29.66 °C**.
2. The difference between the median surface temperatures is **17.09 °C**. You can check it by subtracting the digital values and multiplying **5,000 × 0.00341802**. The offsets cancel out.
3. Suppose two shielded air temperature sensors at the same height record **34.2 °C** and **33.6 °C** at the same time. The air temperature difference at those points is **0.6 °C**. The sensor readings describe those two points, while the satellite medians summarise two areas.

The decimal places make the calculation repeatable. Actual accuracy depends on the quality of the product and of the ground measurements. To check whether the result holds, keep the boundaries fixed and compare the two areas within each scene across several days with comparable conditions.

## When clouds change the comparison

Before calculating the medians, use the **QA_PIXEL** quality band to exclude missing data, cloud pixels and pixels in cloud shadow. Count the valid pixels left in each area and inspect where they are. If the park has 20 valid pixels out of 100, all along the edge, while the paved lot has 90 out of 100, the park median mostly describes that edge. You can set a coverage threshold in advance, such as 70% in each area, and discard this comparison. Even above the threshold, check that the valid pixels cover the surfaces you want to compare.

Use the map to decide where to visit in person. If the decision concerns a walking route, compare exposed and shaded sections when people use it and record the time, location and measurement conditions. That gives you a result you can check on site for each intervention.

## Sources

- [USGS — Landsat Collection 2 Surface Temperature product and scale factor](https://www.usgs.gov/landsat-missions/landsat-collection-2-surface-temperature)
- [USGS — Landsat Collection 2 quality assessment bands](https://www.usgs.gov/landsat-missions/landsat-collection-2-quality-assessment-bands)
- [US EPA — Measuring heat islands](https://www.epa.gov/heatislands/measuring-heat-islands)
