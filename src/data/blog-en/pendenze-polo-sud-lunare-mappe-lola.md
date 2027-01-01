A slope map helps identify the steepest parts of a lunar route. To use it, you need to know the distance over which each slope was estimated. Two points at the same elevation can have a bump between them. If that feature is smaller than the details the map can resolve, the route can look smoother than it really is.

## From laser measurements to slope

The Lunar Reconnaissance Orbiter’s LOLA laser altimeter measures distances between the spacecraft and the surface. Combining these measurements with the spacecraft’s position yields terrain elevations. A digital elevation model records elevations on a grid. Comparing the values of neighbouring cells gives an estimate of how quickly elevation changes and in which direction.

The distance between cells is the grid spacing. The ability to distinguish two nearby features also depends on the observations used to build the grid. Between two altimeter tracks, the model may have to interpolate. For some south polar regions, NASA Goddard has published models that combine LOLA topography with information derived from images taken by the LROC camera. The images add detail in illuminated areas. As a result, even on a grid with a nominal spacing of five metres, the amount of detail actually resolved can vary from one location to another.

## Forty metres with a bump in the middle

Imagine a hypothetical profile spanning **40 metres** horizontally. Both ends are at **0 metres** relative to a local reference height. Elevation also stays at zero at 15 and 25 metres from the start. At 20 metres, however, it reaches **2 metres**. Assume that the profile is linear between those points.

1. With only the starting and ending elevations, the elevation change is zero. The net slope over the 40 metres is **0°**.
2. Between 15 and 20 metres, elevation rises by 2 metres over 5 horizontal metres. The grade is **40%**, or about **21.8°**. To obtain the angle in degrees, take the arctangent of 2 divided by 5 and convert the result from radians.
3. Between 20 and 25 metres, the downhill slope has the same magnitude. If you assume a hypothetical symmetric limit of **12°** for an initial comparison, the segment exceeds the limit in both travel directions. The zero calculated from the endpoints alone would have hidden the problem.

You can repeat the calculation in a spreadsheet. Put position and elevation in two columns, calculate the angle between every pair of consecutive points and find the largest absolute value. Then remove the point at 20 metres and recalculate. The sampled profile becomes flat again. This tests how sensitive the result is to losing one data point. It does not simulate how a NASA product is resampled.

## What to check before choosing a route

Record where the elevations come from, the grid spacing and the distance over which you calculate slope. Compare several nearby tracks if the vehicle might stray from the centre of the route. A longitudinal profile shows the climbs and descents, while a cross-section helps assess the sideways tilt. Also check whether direct measurements are missing right where the margin is narrow.

For a real rover, the choice also depends on obstacles smaller than the cells and on the characteristics of the vehicle and terrain. A route that passes the geometric checks may also cross areas that stay dark during operations, as illustrated by the comparison of [shadow and battery endurance at the lunar south pole](/blog/polo-sud-lunare-ombre-energia-solare). Use the map to narrow down the alternatives. Where a single cell or an interpolated area determines the result, look for more detailed observations before ruling the segment out or confirming it.

## Sources

- [NASA Science — LOLA laser altimeter and topographic products](https://science.nasa.gov/mission/lro/lola/)
- [NASA Goddard — lunar south pole terrain models from LOLA and LROC images](https://pgda.gsfc.nasa.gov/products/104)
