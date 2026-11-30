In an RC circuit, the time constant τ = R × C tells you how quickly the voltage across the capacitor changes. After one time constant, the voltage has covered about 63.2% of the distance from its initial to its final value. To find out when the circuit crosses a particular threshold, you need those two voltages as well.

## Charging a 100 µF capacitor from 5 V

Imagine a switch that suddenly applies 5 V to a 10 kΩ resistor connected to a 100 µF capacitor. The capacitor’s other terminal is grounded, and its initial voltage is zero. Measure the voltage at the node between the resistor and capacitor. In the ideal model, the source holds at 5 V, the capacitor has no leakage, and the measuring instrument has a high enough input impedance to ignore its effect.

At first, the full 5 V drops across the resistor. The charging current is therefore 5 V divided by 10 kΩ, or 0.5 mA. As the capacitor voltage rises, the voltage across the resistor falls. The current drops, and the capacitor charges more slowly. That explains the shape of the curve.

Convert 10 kΩ to 10,000 Ω and 100 µF to 0.0001 F. Multiply them to get **1 second**. To calculate the voltage at any point in time, multiply the final value by the fraction of the charge reached. With the capacitor initially discharged, the formula is:

$$
V_C(t) = 5\,(1 - e^{-t/\tau})
$$

| Time after switch-on | Capacitor voltage |
| --- | ---: |
| 0.5 s | 1.97 V |
| 1 s | 3.16 V |
| 2 s | 4.32 V |
| 5 s | 4.97 V |

If an ideal input switches at 4 V, you need 80% of the final voltage. Solving the equation gives t = −τ × ln(0.2), or **about 1.61 s**. The delay depends on the threshold you choose.

## When the instrument changes the curve

Suppose you connect an instrument with an input resistance of just 10 kΩ to the node and can ignore its input capacitance. That resistance sits in parallel with the capacitor. Once the transient is over, the ideal capacitor carries no direct current, and the two equal resistors form a voltage divider. The final value is **2.5 V**, so the circuit can never reach the 4 V threshold.

The time constant changes too. To calculate the resistance seen by the capacitor in the model, replace the ideal voltage source with a short circuit. From the node to ground, you now have two 10 kΩ resistors in parallel, equivalent to 5 kΩ. Multiply by 100 µF to get **0.5 s**. After half a second, the node reaches about 1.58 V, or 63.2% of 2.5 V. The curve settles sooner, at a lower voltage.

## Verify the estimate in two steps

In a simulator, set up a step from 0 to 5 V with the capacitor initially discharged, and record the node voltage for at least five seconds. Run two tests, first with just the capacitor on the node, then with 10 kΩ in parallel. Use a maximum simulation time step of 10 ms. Compare the voltage at the end of each run and the time at which the curve crosses 63.2% of the expected final voltage. You should get about 1 s in the first run and 0.5 s in the second.

On a real circuit, record the component tolerances and the instrument’s input impedance as well. As with [assessing measurement uncertainty](/blog/misure-incertezza-cifre-decimali), those conditions tell you how much confidence to place in the decimal digits. If the measured time differs from the prediction, check the steady-state voltage first. A difference there can point to a load the original calculation left out.

## Sources

- [OpenStax, Rice University — capacitor charging and the time constant in RC circuits](https://openstax.org/books/university-physics-volume-2/pages/10-5-rc-circuits)
- [Tektronix — how oscilloscope probes affect your measurement](https://www.tek.com/en/documents/application-note/how-oscilloscope-probes-affect-your-measurement)
