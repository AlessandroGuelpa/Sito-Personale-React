![Rhuna as a puppy wearing a blue harness among fallen leaves](/projects/dog-wealth-rhuna-intro.webp)On October 30, 2026, I brought home Rhuna, my Belgian Malinois puppy. Suddenly I had a new reason to head outside several times a day. How much did those short walks add up to over a week? I already wore a Garmin fēnix 8, and I knew exactly when the change began.

I built **Dog Wealth** to answer one question. How much more do I walk now that I live with Rhuna?

![Dog Wealth in demo mode with the arrival date, a 28-day window and steps selected](/projects/dog-wealth-dashboard.webp)

*The arrival date is real. All readings in these screenshots come from the app’s demo mode. The interface is in Italian.*

## Try the demo and explore the source code

The public version preserves the original dashboard, charts and date comparisons, with a Node.js endpoint on Vercel generating synthetic metrics. It does not connect to Garmin or expose my personal readings. The original app remains private; the demo source is available on GitHub.

**[Live demo](https://dog-wealth-demo.vercel.app/) · [Source code on GitHub](https://github.com/AlessandroGuelpa/dog-wealth-demo)**

## Why I left October 30 out

![Rhuna sniffing the ground in a blue harness and orange leash](/projects/dog-wealth-rhuna-walk.webp)Comparing October with November would have been easy. It would also have put my first two days with Rhuna into the month representing life before her. The two months even have different lengths.

Instead, I centered the comparison on the day she came home. With a 28-day window, the first period runs from **October 2 to 29** and the second from **October 31 to November 27**. October 30 stays on the chart as a reference point and contributes to neither average.

Each window now contains four Mondays, four Tuesdays and so on. That matters to me. A workday and a free Saturday give me very different opportunities to get outside.

## Getting the data into the dashboard

![Rhuna looking up with her nose close to the camera](/projects/dog-wealth-rhuna-close.webp)During early testing on Vercel, I found myself looking at an empty dashboard. Garmin had returned no usable readings. I wanted to keep working on the charts even when the sync failed.

I separated data collection from the comparison itself. When I open the app, a Node.js function on Vercel requests data from Garmin and keeps the key on the server. I can also import a JSON file that the browser reads locally. To test the interface, I can explicitly switch to demo mode. All three paths use the same calculations, and there’s no database to maintain.

![Demo summary showing average steps, days recorded and seven activity and recovery indicators](/projects/dog-wealth-summary.webp)

## The cost of an extra zero

In the demo, the daily average rises from **6,441 to 9,247 steps**. The small print below the figures matters just as much. There are readings for 26 out of 28 days before the arrival date and 27 out of 28 afterwards.

Take the first period. Dividing the recorded steps by 28 would give me roughly 5,981 steps per day. Two missing readings would have lowered the average by about 460 steps.

I keep recorded zeroes and leave missing readings out of the average. Before the app assesses an indicator, I require readings for at least 70% of the days in each window. Over four weeks, that means at least 20 days on each side. That threshold is a design choice.

![Daily step counts around the arrival date, weekly averages and a breakdown by day of the week](/projects/dog-wealth-steps.webp)

## Where I look next

![Rhuna standing in the garden with a blade of grass in her mouth](/projects/dog-wealth-rhuna-garden.webp)My favorite view breaks the week down by day. If the average goes up, I can check whether my workdays changed too or whether a couple of unusually active weekends explain most of the difference.

I added sleep, resting heart rate and heart rate variability to the dashboard. I read those alongside my training schedule and other commitments. My watch also counts every step I take without Rhuna, so the chart alone can’t tell me how many steps we took together.

I built [Rhuna Studio](/blog/rhuna-studio-case-study) to document Rhuna growing up. With Dog Wealth, I ended up documenting how my own days were changing.

## 39 days later, am I healthier?

![Rhuna, my Belgian Malinois puppy, sitting on a paved path](/projects/dog-wealth-rhuna.webp)

*Rhuna, the reason I started counting steps. Even the ones in the middle of the night.*

To answer that question, I switched from the demo to **my own Garmin data**. I compared the 39 days from September 21 to October 29, 2026 with the 39 days from October 31 to December 8. As in the example, I left out the day Rhuna came home.

I went straight to the weekday figures. Monday through Friday, I spend much of the day at a computer. Even on those days, my average went from 5,231 to 8,146 steps. That’s nearly three thousand extra steps on a regular workday.

![Average daily steps before and after Rhuna came home. Overall from 5,650 to 9,147, weekdays from 5,231 to 8,146 and weekends from 7,012 to 11,400.](/projects/dog-wealth-movement-en.svg)

Including weekends, my daily average rose by **61.9%**. The median went from 5,556 to 8,510 steps. That’s the figure I find most telling. Even when I line up my days from least to most active, the day in the middle looks very different.

### What my Garmin doesn’t know

I stopped training in October. The earlier window includes part of September, so the two periods may differ in how much structured exercise I did. The step counts show that I’m walking more. How much of my training those walks replaced is still an open question.

Then I looked at my nights. Since Rhuna came home, I’ve been sleeping on a sofa bed that’s less comfortable than my own bed. She often wakes me up because she needs to go outside. By the time we get back in, my Garmin has a few extra steps to count and I’ve had my sleep interrupted.

![Average sleep went from 6 hours 6 minutes to 5 hours 32 minutes, sleep score from 80 to 69, resting heart rate from 54.3 to 57.4 bpm, HRV from 53.6 to 51 ms and Garmin stress from 51 to 48.](/projects/dog-wealth-recovery-en.svg)

I averaged **34 minutes less sleep per night**. Garmin also estimated a 32.8% drop in REM sleep. My resting heart rate rose by 3.1 beats per minute, while my estimated stress score fell by three points. With so much changing at once, I can’t separate the effects of the sofa bed, the night walks and the break from training.

Coverage matters too. Before Rhuna came home, I had 34 days of step, heart rate and stress readings and 32 nights of sleep duration, sleep score and heart rate variability (HRV) data. Afterwards, I had all 39 days for all six metrics. Only recorded readings contributed to the averages.

### What I want to check in three months

![Rhuna silhouetted against the water at sunset](/projects/dog-wealth-rhuna-sunset.webp)**I’m walking more and sleeping less.** These figures alone can’t tell me whether my overall health has improved. At three, six and twelve months after Rhuna’s arrival, I want to repeat the comparison, keeping track of when I move back to my bed, how often I go outside at night and when I resume training.

Next time I open Dog Wealth, I’ll check whether I’m still averaging over nine thousand steps and whether I’ve managed to get that half hour of sleep back.
