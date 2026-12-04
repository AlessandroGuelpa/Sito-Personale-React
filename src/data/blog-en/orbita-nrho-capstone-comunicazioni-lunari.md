CAPSTONE tested a highly elongated lunar orbit called a **near-rectilinear halo orbit**, or **NRHO**. The chosen geometry favours a view of Earth and provides a view of the lunar south polar region for long stretches. Communicating with a rover also requires checking the distance to the site and its local horizon. A radio can have the satellite in view while the signal it receives is too weak to download images.

CAPSTONE was the first spacecraft to operate in a cislunar NRHO. It characterised the orbit and tested navigation and communication techniques for future lunar missions, reducing some of the uncertainty for Artemis. The flight test involved a small satellite. The availability of a link at a particular surface site needs its own calculation.

## What changes along the trajectory

In a reference NRHO trajectory published by NASA, the spacecraft comes within about **1,500 km** of the surface at its closest and reaches just over **70,000 km** at its farthest. Its shape can look like a very elongated ellipse. In the model, however, the trajectory depends on the gravity of both Earth and the Moon and is associated with the Earth–Moon L2 region. This is a different L2 from Webb’s, as I explain in the article on [Lagrange points and Webb’s orbit](/blog/punti-lagrange-equilibrio-instabile).

In the southern configuration studied for lunar exploration, the closest pass is on the north polar side and the distant portion stretches to the south. The spacecraft spends a substantial part of each circuit in the distant region. For equipment at the south pole, that geometry can provide long windows even when the satellite is much farther away than it would be during a low-orbit pass.

## How much power reaches the receiver?

Consider a hypothetical radio link in free space. Compare two actual distances **between the antennas**, 1,500 and 70,000 km. I use these values to illustrate the change in scale. The NASA trajectory figures are distances from the surface. For an actual rover, the distance between antennas must be calculated from their positions at the same instant.

Keep the frequency, transmit power and antenna gains in each other’s direction constant. Then divide 70,000 by 1,500. The longer path is about **46.7 times** the shorter one. In free space, received power varies with the inverse square of distance. The ratio therefore works out to about **2,180 to 1** in favour of the short link, or **33.4 dB** of additional loss on the long path.

If the short link has 40 dB of margin above the receiver threshold, about 6.6 dB remains at the longer distance with everything else held constant. If you start with 25 dB, the margin falls to about −8.4 dB and the link drops below the chosen threshold. Both figures are results of the example. Predicting what would happen on a mission also requires data on antennas, pointing, noise, radio mode and the required data rate.

## Run a check before scheduling a transmission window

Start with the position of the surface antenna and a time series of satellite positions. At each instant, calculate range, azimuth and elevation. Compare the elevation with the site’s horizon in that direction. If a ridge reaches 8° and the satellite appears at 5° at the same azimuth, the direct link is blocked. With the same ridge, a pass at 12° clears the first check. Then calculate the link margin at the actual range.

Repeat the comparison for a full circuit and record the longest interval in which the satellite is visible **and** the margin meets the requirement. Finer time steps around changes in visibility or margin help estimate when the usable window starts and ends. If the usable window is too short to send the images, compare two radio modes. A lower data rate can extend the window if the receiver requires less signal, but each image takes longer to send. Calculate how much data you can transfer in each case. Surface operations planners need that usable duration and the amount of data the link can carry during it.

## Sources

- [NASA — CAPSTONE mission](https://www.nasa.gov/mission/capstone/)
- [NASA — reference NRHO trajectory](https://fireballs.ndc.nasa.gov/mem_library/nrho.html)
- [NASA Technical Reports Server — southern NRHO geometry](https://ntrs.nasa.gov/citations/20200002475)
- [ITU-R P.525-5 — free-space attenuation](https://www.itu.int/rec/R-REC-P.525-5-202411-I/en)
