// form.js — how to do each strength move, for the "How to do it" button.
//
// The set screen already shows 1–2 cues from exercises.js. A form card is
// the full lesson behind them, one per main Strength A and B move:
//   setup      how to get in position before rep 1
//   cues       3 short things to think about during the set
//   mistake    the most common way this move goes wrong
//   fix        what to do about it
//   feelIt     where you should feel it working
//   tip        optional: a drill or a way to make it easier to do right
//   filmAngle  where to put the phone for a form check
//   video      a free demo video (NASM ones are YouTube, so they cast to the TV)
//   page       a free page with the written steps
//   source     who made the demo
//
// The keys match exercises.js. Swapped-in moves (Sit-to-Stand, Band Row...)
// have no card yet, so their set screen has no "How to do it" button.
// Each card opens on its own the first time you do that move (workout.js).

const FORM_RULES = {
  stopIf: 'Stop the set if you feel sharp pain, joint pain, or pinching. Muscle burn is normal.',
  filmCheck: 'Every couple of weeks, film one set and watch it next to the demo.',
};

const FORM_CARDS = {
  // ---------- Strength A ----------

  'goblet-squat': {
    setup: 'Box, chair, or ottoman behind you. Hold one dumbbell upright against your chest, hands cupped under the top end. Feet hip-width or a little wider, toes turned out slightly.',
    cues: [
      'Chest tall. The weight stays touching your chest.',
      'Knees push out over your toes.',
      'Sit back to the box, tap it, then push the floor away to stand.',
    ],
    mistake: 'Knees caving in toward each other.',
    fix: 'Push your knees out over your toes the whole way down and up.',
    feelIt: 'Front of your thighs and your glutes.',
    filmAngle: 'front, to see your knees, then from the side',
    video: 'https://www.youtube.com/watch?v=nfX7IFK9UNI',
    page: 'https://www.nasm.org/resource-center/exercise-library/goblet-squat',
    source: 'NASM',
  },

  'incline-pushup': {
    setup: 'Hands on the surface the app shows, a little wider than your shoulders. Walk your feet back until your body is one straight line.',
    cues: [
      'Straight line from head to heels, like a plank.',
      'Elbows angle back at about 45 degrees, not straight out to the sides.',
      'Lower your chest to the edge, then press away.',
    ],
    mistake: 'Hips sagging toward the floor.',
    fix: 'Squeeze your glutes and brace your abs before every rep.',
    feelIt: 'Chest, front of your shoulders, and the back of your arms.',
    filmAngle: 'side',
    video: 'https://www.youtube.com/watch?v=0JUrOH--Kdk',
    page: 'https://www.nasm.org/resource-center/exercise-library/incline-push-up',
    source: 'NASM',
  },

  'one-arm-row': {
    setup: 'Left hand and left knee on a bench, or left hand on a sturdy chair or table with your feet staggered. Dumbbell in your right hand, arm hanging straight down. Switch sides after the set.',
    cues: [
      'Flat back. Head in line with your spine.',
      'Pull your elbow up toward your back pocket.',
      'Lower slowly until your arm is straight again.',
    ],
    mistake: 'Twisting your body to yank the weight up.',
    fix: 'Keep your chest square to the floor. If you have to twist, the weight is too heavy.',
    feelIt: 'Upper back and the side of your back below your armpit. A little in your biceps.',
    filmAngle: 'side',
    video: 'https://www.canr.msu.edu/videos/single-arm-dumbbell-row',
    page: 'https://www.canr.msu.edu/videos/single-arm-dumbbell-row',
    source: 'MSU Extension',
  },

  'dead-bug': {
    setup: 'Lie on your back. Arms straight up toward the ceiling. Knees bent at 90 degrees, stacked over your hips.',
    cues: [
      'Press your lower back into the floor and keep it there.',
      'Slowly reach your opposite arm and leg away from each other.',
      'Breathe out as you reach. Do not hold your breath.',
    ],
    mistake: 'Lower back arching up off the floor.',
    fix: 'Shorten the reach. Only go as far as your back stays flat.',
    feelIt: 'Deep in your abs. Not in your lower back.',
    filmAngle: 'side',
    video: 'https://www.youtube.com/watch?v=bxn9FBrt4-A',
    page: 'https://www.nasm.org/resource-center/exercise-library/dead-bug',
    source: 'NASM',
  },

  // ---------- Strength B ----------

  'db-rdl': {
    setup: 'Stand tall, feet hip-width. A dumbbell in each hand in front of your thighs. Knees slightly bent, and they stay that way.',
    cues: [
      'Push your hips straight back, like closing a car door with your butt.',
      'Dumbbells slide down close to your legs.',
      'Flat back. Stop at a strong hamstring stretch, then drive your hips forward to stand.',
    ],
    mistake: 'Rounding your lower back to reach lower.',
    fix: 'Stop higher. Just below the knee or mid-shin is plenty.',
    feelIt: 'Back of your thighs and your glutes. Not your lower back.',
    tip: 'Practice the hinge with no weight. Stand a foot in front of a wall and push your hips back until your butt taps it.',
    filmAngle: 'side',
    video: 'https://www.youtube.com/watch?v=V8Hdl1FiNt4',
    page: 'https://www.nasm.org/resource-center/exercise-library/dumbbell-romanian-deadlift',
    source: 'NASM',
  },

  'kb-press': {
    setup: 'Kettlebell at your shoulder, resting on the back of your forearm. Wrist straight. Elbow tucked near your ribs. Feet about shoulder-width.',
    cues: [
      'Squeeze your glutes and brace your abs before you press.',
      'Press straight up until your biceps is next to your ear.',
      'Lower slowly back to your shoulder, elbow back to your ribs.',
    ],
    mistake: 'Leaning back to finish the rep.',
    fix: 'Keep your ribs stacked over your hips. If you have to lean, use a lighter bell.',
    feelIt: 'Front and side of your shoulder, and the back of your arm.',
    tip: 'Pressing with one knee on the floor (half-kneeling) makes leaning back much harder to do.',
    filmAngle: 'side',
    // No free kettlebell video turned up, so the video is the same press
    // with a dumbbell. The page has the kettlebell steps.
    video: 'https://www.canr.msu.edu/videos/standing-dumbell-press',
    videoNote: 'Dumbbell version. Same movement.',
    page: 'https://fitbod.me/exercises/kettlebell-overhead-press',
    source: 'MSU Extension video, Fitbod steps',
  },

  'glute-bridge': {
    setup: 'Lie on your back, knees bent, feet flat and hip-width apart. Feet under your knees. Arms at your sides, palms down.',
    cues: [
      'Drive through your heels.',
      'Lift until your knees, hips, and shoulders make a straight line.',
      'Squeeze your glutes hard at the top for one second.',
    ],
    mistake: 'Arching your lower back to get your hips higher.',
    fix: 'Pull your ribs down and stop when your glutes are fully squeezed.',
    feelIt: 'Glutes. If it is mostly your hamstrings, move your feet a little closer to your butt.',
    filmAngle: 'side',
    video: 'https://www.youtube.com/watch?v=Z3cY3d3BBo4',
    page: 'https://www.nasm.org/resource-center/exercise-library/floor-bridge',
    source: 'NASM (called Floor Bridge there)',
  },

  'lateral-walk': {
    setup: 'Mini band just above your knees. Feet hip-width. Sit into a quarter squat with your hips back.',
    cues: [
      'Stay low the whole time.',
      'Toes point forward.',
      'Step out wide, then bring the other foot in slowly. Keep tension on the band.',
    ],
    mistake: 'Knees caving in and standing up tall.',
    fix: 'Push your knees out against the band and stay in the quarter squat.',
    feelIt: 'The side of your hips and butt. A burn there is normal.',
    filmAngle: 'front',
    video: 'https://musclewiki.com/exercise/mini-band-walking-side-to-side?model=f',
    page: 'https://musclewiki.com/exercise/mini-band-walking-side-to-side?model=f',
    source: 'MuscleWiki',
  },
};
