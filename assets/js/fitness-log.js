/* ------------------------------------------------------------------
   Run log for fitness.html
   How to add a session: put a new object at the TOP of `entries`
   (newest first) and update `weeks[0]` (current week) + `updated`.
   Times are seconds, distances km, paces seconds per km.
   `splits` = whole-km split times in seconds; `tail` = [seconds, metres]
   for the last partial km.
------------------------------------------------------------------- */
window.RUNLOG = {
  updated: "2026-12-03",
  strava5k: { now: 1815, was: 1947, note: "Strava's predicted 5K, 3 Dec (was 32:27 on 28 Nov)" },
  easyPace: "7:25–8:00",

  weeks: [
    {
      id: "W1", label: "Week 1 · 30 Nov – 6 Dec", status: "In progress",
      km: 5.06, kmPlan: 14, runs: 1, runsPlan: 3, gym: 1, gymPlan: 3,
      rows: [
        ["Mon 30", "Easy 30′ + 4 strides", "Missed", "bad", "Fine as a rest day after 15 km. But it was a rest you took, not one the plan gave you."],
        ["Tue 1", "Gym A · squat day", "39 min logged", "good", "On the right day, inside 45 minutes. No sets recorded."],
        ["Wed 2", "Easy 30′", "Moved to Thu", "warn", "Done a day late, and at 6:43/km: too fast for an easy run."],
        ["Thu 3", "Gym B · hinge day", "Due today", "todo", "Go. The run this morning doesn't replace it."],
        ["Fri 4", "Gym C · upper", "Due", "todo", ""],
        ["Sat 5", "Long 45′ → now 60′", "Due", "todo", "Adjusted up because you've proved 15 km. 60 min at 7:45–8:05, start 06:30–07:00."],
        ["Sun 6", "Rest · weigh-in · prep", "Due", "todo", "First Sunday weigh-in. Write it down."]
      ],
      verdict: "Half a week in: 2 of 3 sessions due are done, but both runs since Saturday were faster than they should be. The engine is better than I estimated, so the risk now is doing too much, not too little."
    },
    {
      id: "W0", label: "Week 0 · 23 – 29 Nov (before the plan)", status: "Done",
      km: 18.08, kmPlan: null, runs: 2, runsPlan: null, gym: 0, gymPlan: null,
      rows: [],
      verdict: "Your biggest week ever: 18.08 km against a previous best of 10.2. All of it in two days, back to back. Big result, risky shape."
    }
  ],

  entries: [
    {
      id: "21209821498", date: "2026-12-03", day: "Thu", time: "08:07", type: "run",
      name: "Morning Run", km: 5.06, sec: 2037, pace: 403,
      splits: [381, 398, 404, 429, 398], tail: [28, 59],
      weather: "13°C, cloudy, 93% humidity",
      plan: "Wed 2 Dec · Easy 30′ at " + "7:25–8:00/km",
      tag: ["Too fast for easy", "warn"],
      records: ["Best 5K inside the run: 33:26"],
      vs: [
        ["First km vs run average", "22 s faster", "good", "28 Nov: 94 s faster · 29 Nov: 110 s faster"],
        ["Gap between fastest and slowest km", "48 s", "good", "28 Nov: 2:28 · 29 Nov: 3:13"],
        ["Pace vs plan", "6:43 vs 7:25–8:00", "bad", "42–77 s/km faster than easy"]
      ],
      good: [
        "<b>Your best pacing control yet.</b> First km 6:21 against a 6:43 average. On your last two runs the first km was 1.5–2 minutes per km faster than the rest.",
        "<b>Recovered well.</b> Four days after 15 km you held a steady 6:21–6:44 for three km with no fade.",
        "<b>Right time of day.</b> 08:00 at 13°C is ideal running weather. Use these mornings while they last."
      ],
      bad: [
        "<b>It was meant to be easy.</b> 6:43/km is in Strava's Zone 3 for you (6:08–6:49), which is tempo effort, not easy.",
        "<b>Three hard runs in six days</b> (28 Nov, 29 Nov, today) and no easy one. Easy running is what builds the base; hard running only spends it.",
        "<b>Km 4 dipped to 7:09, then you surged to 6:38.</b> A finishing kick on an easy day is the same habit as the fast start, moved to the end."
      ],
      fix: [
        "Next easy run: <b>7:30–8:00/km</b>. If you can't speak a full sentence, slow down.",
        "Keep the habit of the controlled first km. That's the win from today.",
        "Run on the planned day (Wed). Moving it to Thursday stacks it onto Gym B."
      ]
    },
    {
      id: "21185055919", date: "2026-12-01", day: "Tue", time: "11:13", type: "gym",
      name: "Lunch Weight Training", sec: 2357,
      plan: "Tue 1 Dec · Gym A (squat, bench, row, calves, dead bug)",
      tag: ["On plan", "good"],
      good: ["<b>Logged in Strava, on the right day.</b> This is the first gym session your Strava has ever shown. 39 minutes fits the 45-minute window."],
      bad: ["<b>No sets, reps or weights recorded,</b> so I can't tell whether this was Gym A or how heavy it was."],
      fix: ["In the Strava app, add the exercises to the weight-training activity (sets × reps × kg), or type them into the description: <span class=\"mono\">Squat 4×6 @40</span>. Next week I can track your progression."]
    },
    {
      id: "21166382784", date: "2026-11-29", day: "Sun", time: "17:24", type: "run",
      name: "Afternoon Run", km: 15.06, sec: 6758, pace: 449,
      splits: [339, 413, 427, 453, 428, 426, 445, 456, 453, 448, 428, 456, 515, 532, 521], tail: [32, 62],
      weather: "24°C, clear, 63% humidity",
      plan: "Before the plan started (week 0)",
      tag: ["Huge PR · too big a jump", "warn"],
      records: ["Longest run ever: 15.06 km (was 10.19)", "10K PR 1:11:26 (was 1:17:15)", "First 15K: 1:52:18"],
      vs: [
        ["Distance vs last long run (18 Nov)", "+48%", "warn", "15.06 km vs 10.19 km"],
        ["Average pace vs 18 Nov", "15 s/km faster", "good", "7:29 vs 7:44, over 48% more distance"],
        ["First 10K vs 18 Nov", "5:49 faster", "good", "1:11:26 vs 1:17:15"],
        ["Stops / walking", "None visible", "good", "18 Nov: stretches of km 4–7 standing or walking"]
      ],
      good: [
        "<b>15 km without stopping.</b> Eleven days ago a 10K broke you at km 5. Today you ran km 2–12 at a steady 6:53–7:36 with no walk breaks. That's the best sustained running in your log.",
        "<b>10K PR by almost 6 minutes</b>, set inside a longer run. Strava raised your predicted 5K from 32:27 to 30:15 after this.",
        "<b>The endurance gap is closing faster than I forecast.</b> On this run alone you're ahead of the 'stretch' line on the 10K forecast."
      ],
      bad: [
        "<b>+48% distance in one jump, the day after a hard 3 km.</b> The plan for this weekend was 45 minutes. Overuse injuries (shins, knees, Achilles) show up 1–2 weeks after a jump like this, not on the day.",
        "<b>First km 5:39 again</b>, 1:50 faster than your average. Same fast-start habit.",
        "<b>Faded hard from km 13:</b> 8:35–8:52. After 1h35 at 24°C with no water or sugar, your glycogen was gone. Strava estimates 1,024 kcal burned."
      ],
      fix: [
        "Long run now grows by <b>5–10 minutes a week</b>. You don't need to go past 15 km before February.",
        "Any run over 75 min: carry <b>500 ml water with a pinch of salt, sugar and lemon</b>, plus 2 dates at 45 min.",
        "Watch for pain this week and next. Any one-spot pain in a shin, knee or Achilles → amber rule in Recovery."
      ]
    },
    {
      id: "21154006498", date: "2026-11-28", day: "Sat", time: "18:38", type: "run",
      name: "Evening Run", km: 3.02, sec: 1186, pace: 392,
      splits: [298, 431, 446], tail: null,
      weather: "20°C, cloudy, 75% humidity",
      plan: "Before the plan started (week 0)",
      tag: ["Speed PR · sprint start", "warn"],
      records: ["1K PR 4:59 (was 5:34, Oct 2025)", "400 m PR 1:42"],
      vs: [
        ["Pace vs last short run (10 Nov, 2.51 km)", "12 s/km faster", "good", "6:32 vs 6:44"],
        ["Fastest 1K vs previous best", "35 s faster", "good", "4:59 vs 5:34"],
        ["Km 1 → km 3", "+2:28 slower", "bad", "4:58 → 7:26"]
      ],
      good: [
        "<b>1K in 4:59, a PR by 35 seconds.</b> The GPS speed is steady through the first 600 m at about 4:00/km, so it's real, not a glitch. Your top-end speed is well ahead of your 6:00/km goal pace."
      ],
      bad: [
        "<b>A sprint followed by a jog.</b> 4:58 → 7:11 → 7:26. That trains neither speed nor endurance properly, and it's tiring.",
        "<b>The night before your 15 km.</b> Hard efforts on back-to-back days is how a good week turns into a sore one."
      ],
      fix: [
        "Want speed? Do it on purpose: <b>6 × 20 s strides</b> at the end of easy runs, intervals on Mondays from week 6.",
        "The day before a long run is gym C or rest, never a hard run."
      ]
    }
  ]
};
