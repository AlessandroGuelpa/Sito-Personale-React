Yes, a receiver designed for the job can use GPS and Galileo signals on the Moon. On 3 March 2025, **LuGRE**, an experiment developed by NASA and the Italian Space Agency, received and tracked Earth-based GNSS signals and obtained a navigation fix on the lunar surface. The receiver flew on the Blue Ghost lander, which reached the Moon under NASA’s CLPS programme. The result shows that the method can work. Using it during a mission also requires knowing how often a fix is available and how uncertain it is.

## From signal to position

A navigation satellite broadcasts information about its clock and orbit. The receiver uses the signal’s apparent travel time to estimate a distance. This measurement is called a *pseudorange* because it includes, among other corrections, the receiver’s clock error. A one-microsecond offset amounts to about 300 metres in a pseudorange. The receiver therefore estimates its clock offset alongside its position using multiple observations.

A three-dimensional fix with a single time reference generally requires at least four satellites in a useful geometry. The unknowns are three coordinates and the clock offset. Combining constellations also requires accounting for the difference between their time references. The number of signals tracked tells you how many observations are available. To know how informative they are, you also need to know their directions. The distinction between [measurements, spacecraft position and attitude](/blog/navigazione-spaziale-posizione-orientamento) helps explain what the receiver’s result represents.

## Test the geometry with two directions

Imagine a receiver moving **100 metres north**. To isolate the effect of geometry, assume the clock is already corrected, the transmitters are very far away, and the motion takes place in a plane. When the movement is small compared with the distance to the satellite, the change in range is approximately the negative projection of the movement onto the signal direction.

- A signal arriving from due east changes by about **zero metres**. The movement is across its line of sight.
- A second signal at **5° north of east** shortens its range by about **8.7 metres**. You can check this by calculating 100 × sin(5°).
- If the second signal arrives from due north, its range decreases by about **100 metres**. The same movement leaves a much clearer signature.

This example compares sensitivity in one direction. It does not calculate a complete fix, and the numbers are not LuGRE measurements. It shows why signals clustered in a small part of the sky can make some movements hard to distinguish. At lunar distances, satellites in Earth-based constellations appear in directions clustered around Earth. The geometry can therefore amplify measurement errors. This effect is described by *dilution of precision*, or DOP.

## When the data is useful for a mission

To assess a receiver, I would examine three results over time. First, which signals can it track? Second, when can it obtain a fix? Third, what is the position uncertainty or, if an independent reference is available, how far does the fix differ from it? A sequence of fixes in a favourable window is useful. To decide how much you can rely on the receiver, the longest gap without a fix matters too.

One limiting case is a far-side site where the Moon blocks Earth and the entire region occupied by the satellites visible around it. In that geometry, the direct link to Earth-based GNSS is lost. It is a similar issue to the [CAPSTONE radio windows at the lunar south pole](/blog/orbita-nrho-capstone-comunicazioni-lunari). A vehicle needs a measurable requirement, such as a maximum uncertainty for a manoeuvre and a maximum time without a fix. Those two values help determine when to use the GNSS estimate and when another navigation source is needed.

## Sources

- [NASA — LuGRE’s first navigation fix on the lunar surface](https://www.nasa.gov/directorates/somd/space-communications-navigation-program/nasa-successfully-acquires-gps-signals-on-moon/)
- [GPS.gov — signals, time and receiver position](https://www.gps.gov/gps)
- [ESA Navipedia — pseudoranges, clocks and GNSS positioning geometry](https://gssc.esa.int/navipedia/index.php/An_intuitive_approach_to_the_GNSS_positioning)
