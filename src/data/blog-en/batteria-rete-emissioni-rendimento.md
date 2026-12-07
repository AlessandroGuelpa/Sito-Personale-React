A grid battery can reduce emissions if the electricity used to charge it is clean enough to make up for the energy lost in the cycle. To supply 10 kWh in the evening, a battery with 80% efficiency must draw 12.5 kWh earlier. If charging adds more emissions than discharging avoids, the cycle increases emissions even though it shifts demand away from peak hours.

This example considers a battery that charges from the grid and supplies energy to the same load later. The comparison covers the power system’s operational emissions for a single cycle. For an introduction to assigning emissions to electricity use, start with the guide to [electricity carbon intensity per kWh](/blog/elettricita-intensita-carbonica). Estimating the effect of a decision on the grid requires understanding which generation changes when the battery charges and discharges.

## Compare the same amount of useful energy

Suppose a workshop needs 10 kWh between 7 and 9 p.m. It can draw the electricity directly from the grid or use a battery charged at midday. Assume 80% round-trip efficiency, measured as the energy delivered divided by the energy drawn at the same electrical boundary. The battery starts and ends the comparison at the same state of charge. The figures below are hypothetical.

Suppose the additional midday draw increases emissions by 240 g CO₂e per kWh and discharging in the evening avoids 350 g CO₂e per kWh. These are marginal factors, meaning they describe how the system is estimated to respond to a small change in demand. The comparison then works like this.

1. Without the battery, the workshop draws 10 kWh in the evening. The additional emissions are 10 × 350 = 3,500 g CO₂e.
2. With the battery, the grid supplies 10 ÷ 0.80 = 12.5 kWh at midday. The additional emissions are 12.5 × 240 = 3,000 g CO₂e.
3. The cycle therefore saves **0.5 kg CO₂e** compared with drawing from the grid directly, while supplying the same energy to the workshop.

## Find the threshold before scheduling charging

With the same efficiency and evening factor, the break-even point is a charging factor of 0.80 × 350, or **280 g CO₂e/kWh**. Below that threshold, the cycle reduces operational emissions. If the midday factor rises to 300, charging emissions reach 3.75 kg and the cycle adds **0.25 kg CO₂e**, even though the charging hour still has a lower factor than the evening hour.

The result can change on the discharge side too. If the 10 kWh can be used directly at another time without a battery, evaluate that scenario as well. The [guide to electricity demand flexibility](/blog/rete-elettrica-flessibilita-domanda) shows how to check when you can move a load while still providing the required service. Skipping the battery eliminates the losses from that operation if the load really can move.

## Repeat the check with meter readings and hourly factors

Create one row per interval with the date, time, kWh drawn to charge, kWh delivered and marginal factors for the same area and interval. Multiply the energy drawn by the factor for increased emissions and the energy delivered by the factor for avoided emissions, then subtract the second total from the first. If the factors are in grams, divide by 1,000 to report kilograms. Check that the cycle starts and ends at the same state of charge. Otherwise, some of the energy may come from outside the period you analysed.

If you only have hourly average factors, you can estimate the emissions assigned to electricity use during those hours. Claiming a reduction across the power system requires an estimate of which generation changes in the two windows, as in a dispatch model. When the result using marginal factors is close to break-even, repeat the calculation with lower efficiency and less favourable factors. If the sign changes, you have identified the conditions to verify before assigning a benefit to the cycle.

## Sources

- [U.S. Energy Information Administration — round-trip efficiency of energy storage systems](https://www.eia.gov/todayinenergy/detail.php?id=46756)
- [U.S. Environmental Protection Agency — AVERT questions and answers on storage and marginal changes](https://www.epa.gov/avert/avert-questions-and-answers)
