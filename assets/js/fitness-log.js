/* ------------------------------------------------------------------
   Run log for fitness.html
   How to add a session: put a new object at the TOP of `entries`
   (newest first) and update `weeks[0]` (current week) + `updated`.
   Times are seconds, distances km, paces seconds per km.
   `splits` = whole-km split times in seconds; `tail` = [seconds, metres]
   for the last partial km.
------------------------------------------------------------------- */
window.RUNLOG = {
  updated: "2026-12-11",
  strava5k: { now: 1823, was: 1947, note: "Strava's predicted 5K, 11 Dec (30:15 on 3 Dec, 32:27 on 28 Nov)" },
  easyPace: "7:25–8:00",

  weeks: [
    {
      id: "W2", label: "Week 2 · 7 – 13 Dec", status: "In progress",
      km: 5.09, kmPlan: 16, runs: 1, runsPlan: 3, gym: 0, gymPlan: 3,
      rows: [
        ["Easy run", "Easy 35′ + 6 strides", "5.09 km · 7:23 (8 Dec)", "good", "Properly easy. Strides skipped — fine this week."],
        ["Easy run", "Easy 35′", "Planned 11 Dec, 5–7 km", "todo", "Keep it 7:35–8:00 because the long run is next day. No strides."],
        ["Long run", "65′ easy", "Planned 12 Dec", "todo", "65 min at 7:45–8:05. Not 15 km."],
        ["Gym A / B / C", "3 × 45′", "None logged", "bad", "Log them in Strava with sets, or they don't count here."]
      ],
      verdict: "Two of three runs land in the last four days, so this week can still be 3 of 3. Gym is the gap."
    },
    {
      id: "W1", label: "Week 1 · 30 Nov – 6 Dec", status: "Done",
      km: 5.06, kmPlan: 14, runs: 1, runsPlan: 3, gym: 1, gymPlan: 3,
      rows: [
        ["Easy run", "Easy 30′ + 4 strides", "Missed", "bad", "Rest after 15 km — fair, but not planned."],
        ["Easy run", "Easy 30′", "5.06 km · 6:43 (3 Dec)", "warn", "Done, but at tempo pace."],
        ["Long run", "60′ easy", "Missed", "bad", "The most important session of the week."],
        ["Gym A", "45′", "39 min (1 Dec)", "good", "No sets logged."],
        ["Gym B / C", "2 × 45′", "None logged", "bad", ""]
      ],
      verdict: "1 of 3 runs, 1 of 3 gym. The 15 km the weekend before was the week's real long run — which is exactly why big one-off efforts are a trap: they cost the next week."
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
      id: "21268422773", date: "2026-12-08", day: "Tue", time: "08:29", type: "run",
      name: "School Loop 5K Easy", km: 5.09, sec: 2253, pace: 443,
      splits: [429, 487, 445, 438, 417], tail: [37, 89],
      weather: "11°C, clear, 74% humidity",
      plan: "Week 2 · easy run (35′ at 7:25–8:00/km)",
      tag: ["Actually easy", "good"],
      records: [],
      vs: [
        ["First km vs run average", "14 s faster", "good", "First time under the 15 s target · 3 Dec: 22 s · 29 Nov: 110 s"],
        ["Pace vs easy band", "7:23 vs 7:25–8:00", "good", "Right on the fast edge of easy; grade-adjusted 7:18"],
        ["Vs last 5K run (3 Dec)", "40 s/km slower — on purpose", "good", "6:43 tempo-ish then, 7:23 easy now"],
        ["Runs since 30 Nov", "2 in 11 days", "bad", "Plan: ~5 runs by now"]
      ],
      good: [
        "<b>The fast-start habit is finally under target.</b> First km 7:09, only 14 s faster than your average.",
        "<b>The whole run sat in the easy band.</b> Strava's Zone 2 for you is now 6:51–7:57/km.",
        "<b>Calm 11°C morning, and you named it \"Easy\".</b> The intent was right, and you ran to it."
      ],
      bad: [
        "<b>Your only run in 7 days.</b> Week 1 ended with 1 of 3 runs (the 60′ long run never happened), and no gym has been logged since 1 Dec.",
        "<b>Km 2 slowed to 8:07, then the last km was 6:57.</b> A mild end-of-run surge again.",
        "<b>Strava's 5K estimate drifted from 30:15 to 30:23.</b> Fitness is holding, not growing, because volume dropped: 10.2 km in the 11 days since 30 Nov against 23 km in the 6 days before."
      ],
      fix: [
        "<b>Three runs every week</b>, whatever days they fall on: easy, easy or quality, long.",
        "Run the last km at the same pace as the rest (<b>7:30–7:50</b>), not 6:57.",
        "Log gym sessions with sets, and update your Strava weight from 55 kg."
      ]
    },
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
