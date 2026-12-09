To measure a battery’s round-trip efficiency, divide the kWh it delivers to the load by the kWh it draws in a cycle that begins and ends at the same state of charge. First define where you read the kWh and which phases you include. Measuring at the DC terminals gives you the result for the battery at that boundary. Measuring on the AC side also picks up losses from components between the meter and the battery, such as the power converter.

That choice matters when efficiency informs a decision. In the article on [when a grid battery reduces emissions](/blog/batteria-rete-emissioni-rendimento), efficiency is used to work back from the kWh delivered to the kWh that must be drawn. The question here is how to obtain a value you can use in that calculation.

## Record charging, standby and discharging

Consider a hypothetical system with a bidirectional meter on the AC connection, dedicated to the storage system. The meter records incoming and outgoing energy separately. In this example, all externally supplied auxiliary loads are behind that meter. We use readings that are already available, without changing any wiring.

1. Start at the 20% state of charge reported by the management system. Record the time, the temperature and both cumulative meter readings. Charge to 80% with a defined power limit. The import register increases by **10.00 kWh**.
2. Leave the system on standby for two hours. The import register increases by another **0.40 kWh**. In the example, this energy powers the storage system’s auxiliary equipment during standby.
3. Discharge to 20% with a defined power limit. The export register increases by **7.80 kWh**. Assume the import register does not change during discharge and the meter reads net output.

Calculate each increment by subtracting the reading at the start of the phase from the reading at its end. The meter gives a cycle result of 7.80 ÷ 10.40, or **75%**. Using only the 10.00 kWh from the charging phase would give you **78%**. The difference comes from the time window you use. If standby always lasts two hours, 75% represents the cycle described here. Comparing it with a rated figure requires the conditions of the reference test, including the electrical boundary, power and rest periods.

## Check where the auxiliary loads get their power

If ventilation has a separate supply outside the main meter, it can use energy without appearing in your meter registers. In that case, use the existing readings for the separately metered auxiliary supply and report the result for the boundary you defined. For example, an external auxiliary load that uses 0.10 kWh during charging takes the denominator from 10.40 to 10.50 kWh. With the same output, efficiency falls to about **74.3%**.

If the auxiliary load already draws power through the meter during charging, its consumption is already included in the increment. Before adding readings, record the point in the system and the phase that each reading refers to.

## Investigate a result over 100%

If another cycle appears to deliver 8.4 kWh after drawing 8.0 kWh, check the ending state of charge first. If the cycle began at 30% and ended at 20%, it also delivered energy that was already in the battery. Check the direction of the registers, their units, and the start and end times. The state of charge shown by the system is an estimate. Use consistent start and end criteria and repeat the test at the same power, temperature and rest durations.

To summarise comparable cycles, divide the total kWh delivered by the total kWh drawn. Keep each cycle’s result as well. If the tests differ, the figure that matters for your decision is how much efficiency varies under the conditions you will actually use the battery in.

## Sources

- [PNNL and Sandia — protocol for measuring energy storage performance, section 5.2.2](https://sandia.gov/ess-ssl/publications/SAND2016-3078R.pdf#page=31)
- [National Laboratory of the Rockies — testing grid storage round-trip efficiency and standby losses](https://research-hub.nlr.gov/en/publications/performance-and-health-test-procedure-for-grid-energy-storage-sys-4/)
