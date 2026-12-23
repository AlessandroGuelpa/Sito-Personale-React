The Moon needs a shared time reference because clocks on Earth, on the lunar surface and in orbit can tick at different rates. Synchronising them once removes the initial offset. From that point onwards, however, the difference in rate produces a growing offset. For Artemis missions and other systems operating around the Moon, a shared time scale makes it possible to compare measurements from different instruments and coordinate navigation and communications.

## What changes between Earth and the Moon

A clock measures time along its own path. Relativity predicts that its rate, compared with that of another clock, depends on gravitational potential and motion. In the model published by NIST researchers, a clock on the lunar surface gains about **56 microseconds per Earth day** on average relative to a reference clock on Earth's surface. The same analysis finds different rates for clocks placed elsewhere in the Earth–Moon system. The 56 microseconds therefore give the order of magnitude for a comparison between the two surfaces.

The International Astronomical Union adopted **Lunar Coordinate Time (TCL)** as the time coordinate for describing events in the lunar reference system. NASA is working on **Coordinated Lunar Time (LTC)**, an operational time scale to be realised with clocks, shared across different systems and made convertible to UTC. An equation defines the coordinate. An infrastructure of clocks and links allows a receiver to know which instant it is using and how uncertain that timing is.

## Two events 100 microseconds apart

Imagine two ideal clocks, one on each surface, set to display the same reading at time zero in a common reference frame. For this simulation, use a constant lunar gain of 56 microseconds per day and assume that signal propagation times have already been handled separately.

1. After four Earth days, the lunar clock is about **224 microseconds ahead**. The calculation is 4 × 56.
2. Take a measurement made on the Moon at that instant as the local origin for this comparison. In the common reference frame, a piece of equipment on Earth records a second event **100 microseconds later**.
3. The raw readings, relative to the same numerical origin, give you **+224** for the lunar measurement and **+100** for the terrestrial one. If you sort by value, the event on Earth appears to have happened first. Apply the −224 correction to the lunar reading and you recover the expected order, with 100 microseconds between the events.

This example defines the order in an agreed reference frame. A sequence like this, between locations separated by the Earth–Moon distance, cannot by itself establish cause and effect. In a one-way radio measurement, however, a 224-microsecond offset would correspond to about **67 kilometres of pseudorange**, found by multiplying by the speed of light. The final position error depends on how the receiver handles clock offsets and combines observations, as the example of [GPS and Galileo on the Moon with LuGRE](/blog/lugre-gps-galileo-luna) illustrates.

## What happens if you lose the timing update

For a repeatable check, simulate 0, 12 and 24 hours without corrections in the same model. The expected offsets are **0, 28 and 56 microseconds**, respectively. With a hypothetical threshold of 50 microseconds, the reading at 12 hours passes and the one at 24 hours exceeds it. This comparison isolates the effect of the relative rate. For real equipment, the estimate also needs to account for uncertainty in the initial synchronisation, the stability of its clock and error in the model. If the link goes down, those estimates help determine how long the measurements remain usable.

Before combining two logs, check the **time scale, last synchronisation time and uncertainty**. Keep the original reading alongside the converted one. If the uncertainty intervals overlap, leave the order undetermined. With that information you can repeat the comparison when you have a better correction.

## Sources

- [NIST — relativistic analysis of clocks in the Earth–Moon system, Table II](https://tsapps.nist.gov/publication/get_pdf.cfm?pub_id=957328#page=12)
- [IAU — 2024 Resolutions II and III on lunar timekeeping](https://iau.org/Iau/Publications/List-of-Resolutions)
- [NASA — developing an operational time scale for the Moon](https://www.nasa.gov/communicating-with-missions/lunar-time/)
