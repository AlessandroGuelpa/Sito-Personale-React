To choose pull-up resistors for an I²C bus, calculate two limits. The resistance must be low enough for the signal to rise within the specified time and high enough for the devices to pull it down to a valid low level. A suitable value sits between those limits, with room for tolerances. In Fast-mode, up to 400 kHz, the NXP specification allows a maximum rise time of **300 ns** for SDA and SCL.

## Why the rising edge depends on the resistor

On I²C lines with open-drain outputs, a device can pull the line to ground or release it. When every device releases the line, the pull-up returns it to the supply voltage by charging the capacitance of the inputs, traces and connections. This is an application of the same [RC model used to calculate capacitor charging time](/blog/circuito-rc-costante-tempo-condensatore).

In a single-time-constant RC model, the time to rise from 30% to 70% of the pull-up voltage is about **0.8473 × R × C**. The factor comes from subtracting the times at which the exponential crosses the two thresholds. Estimate capacitance for each line because SDA and SCL may have different loads.

When the line is low, the device pulling it down must sink current. If the resistance is too low, the device has to sink more current than it can handle while guaranteeing a valid low level. Use the guaranteed limit of the weakest current sink among the devices that can pull that line low.

## An example at 3.3 V and 400 kHz

Assume a pull-up voltage of **3.3 V**, total capacitance of **150 pF** on the line under consideration, and devices that guarantee a low level of no more than **0.4 V** when sinking **3 mA**. These are hypothetical design inputs. For an actual circuit, check every component’s datasheet.

1. To meet the 300 ns limit, divide **300 ns** by **0.8473 × 150 pF**. The upper limit is about **2.36 kΩ**.
2. To meet the low-level requirement, divide **3.3 − 0.4 V** by **3 mA**. The lower limit is about **967 Ω**.
3. Try **1.8 kΩ**. The model predicts a rise time of about **229 ns**. With the line at 0.4 V, the device needs to sink about **1.61 mA**.

A **4.7 kΩ** resistor would give a rise time of about **597 ns** with the same load. A module can work on the bench with that value and become intermittent when you add devices or connections. If capacitance rises to **220 pF**, even **1.8 kΩ** gives an estimated **336 ns**, beyond the Fast-mode limit.

## Two checks on the assembled circuit

First, check whether the modules already have pull-ups to the same supply. Two **1.8 kΩ** resistors on the same line are equivalent to **900 Ω**. The edge rises faster, while at 0.4 V the device would have to sink **3.22 mA**. In this example, that exceeds the current at which a valid low level is guaranteed.

Then measure SDA and SCL using a low-capacitance probe with a short ground connection. At 3.3 V, use **0.99 V** and **2.31 V** as the thresholds for measuring rise time. Also check the low-level voltage during a transaction, and repeat with all intended modules and connections installed. Include the supply and load extremes where possible. The probe adds capacitance, so note which one you used if the measurement is close to the limit.

If the rising edge has too little margin, reduce the capacitance or recalculate the pull-up. If the two limits leave no usable range, consider splitting the bus or moving to a slower mode that all devices support. Check both levels again on the final assembly.

## Sources

- [NXP — UM10204 I²C bus specification, Table 10 and Section 7.1](https://www.nxp.com/docs/en/user-guide/UM10204.pdf)
- [Texas Instruments — I²C bus pull-up resistor calculation](https://www.ti.com/lit/an/slva689a/slva689a.pdf)
