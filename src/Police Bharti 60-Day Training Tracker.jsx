import React, { useState, useEffect, useMemo } from 'react';
import {
  Activity, Calendar as CalendarIcon, CheckCircle2, Circle, Clock,
  Dumbbell, Flame, HeartPulse, Home, Info, AlertTriangle, ShieldAlert,
  TrendingUp, Utensils, Settings as SettingsIcon, ChevronRight, ChevronLeft,
  Award, Droplets, Moon, Sun, Play, Pause, RotateCcw, Download, Upload,
  Trash2, Check, X, Filter, Search, Zap, Target, BookOpen, RefreshCw,
  AlertOctagon, Sliders, Eye, Sparkles, ArrowRight, CheckSquare
} from 'lucide-react';

// ============================================================================
// 1. MASTER EXERCISE LIBRARY (SINGLE SOURCE OF TRUTH: W1-W7, S1-S8, R1-R6, P1-P3)
// ============================================================================
const EXERCISES = {
  // WARM-UP AND MOBILITY
  W1: {
    id: 'W1',
    category: 'Warm-up & Mobility',
    name: 'Easy Jogging',
    purpose: 'Gradually elevates heart rate, increases core muscle temperature, lubricates ankle/knee/hip joints, and prepares cardiovascular system for ground running.',
    startingPosition: 'Stand tall on flat mud/dirt track with feet hip-width apart, shoulders relaxed, elbows bent at ~90 degrees, and gaze forward.',
    steps: [
      'Begin moving forward at a very slow, effortless pace where you can speak full sentences without gasping.',
      'Land softly on the midfoot directly beneath your center of gravity rather than overstriding onto your heel.',
      'Keep arms swinging smoothly front-to-back without crossing the midline of your chest.',
      'Maintain light, rhythmic steps for the prescribed duration.'
    ],
    posture: 'Upright torso with a slight forward lean from the ankles (not the waist). Keep jaw, neck, and hands unclenched.',
    breathing: 'Deep, rhythmic nasal or combined nose-mouth breathing (e.g., 3 steps inhale, 3 steps exhale).',
    defaultPrescription: '5–8 minutes continuous easy pace',
    restPeriod: 'None (transition directly into dynamic mobility drills)',
    commonMistakes: [
      'Starting too fast and turning warm-up into a race.',
      'Heavy heel-striking on hard packed mud, causing shin splint stress.',
      'Hunching shoulders upward toward ears.'
    ],
    safetyPrecautions: [
      'Scan the mud ground ahead for stones, potholes, or wet slippery patches before jogging.',
      'Wear cushioned running shoes with decent tread grip.'
    ],
    modification: 'Alternate 1 minute brisk walking with 1 minute slow jogging if feeling stiff or fatigued.'
  },
  W2: {
    id: 'W2',
    category: 'Warm-up & Mobility',
    name: 'Leg Swings',
    purpose: 'Dynamically mobilizes hip flexors, hamstrings, glutes, and adductors to unlock full stride length for 100m sprinting and 1600m running.',
    startingPosition: 'Stand sideways next to a fence, goalpost, or wall for light hand support, balancing on your inside leg.',
    steps: [
      'Keeping the swinging leg nearly straight (soft knee), swing it smoothly forward and backward like a pendulum.',
      'Gradually increase height over 10–12 swings without forcing or jerking.',
      'Switch legs and repeat front-to-back swings.',
      'Turn to face the support with both hands on it, and swing one leg side-to-side across your body for 10–12 reps per leg.'
    ],
    posture: 'Keep your torso tall and core braced; avoid rounding your lower back as the leg swings forward.',
    breathing: 'Exhale as the leg swings upward; inhale naturally as it returns.',
    defaultPrescription: '2 sets × 12 swings each leg (front-to-back & side-to-side)',
    restPeriod: '15–20 seconds between legs',
    commonMistakes: [
      'Kicking aggressively beyond natural flexibility range.',
      'Twisting the pelvis or slouching torso during forward swings.'
    ],
    safetyPrecautions: [
      'Ensure supporting foot is planted firmly on dry, non-slippery dirt.',
      'Always perform after 3–5 minutes of W1 Easy Jogging, never on cold muscles.'
    ],
    modification: 'Reduce swing height to knee/hip level and bend the knee slightly if hamstrings feel tight.'
  },
  W3: {
    id: 'W3',
    category: 'Warm-up & Mobility',
    name: 'High Knees',
    purpose: 'Activates hip flexors, calves, and neuromuscular coordination while reinforcing rapid ground contact for sprinting.',
    startingPosition: 'Stand tall at the start of a flat 15–20m mud lane with feet hip-width apart and arms bent at 90 degrees.',
    steps: [
      'Drive your right knee upward toward waist height while rising onto the ball of your left foot.',
      'Quickly snap the right foot down beneath your hips and immediately drive the left knee up.',
      'Pump arms vigorously in sync with opposite legs (right arm forward with left knee).',
      'Travel forward slowly over 15–20m prioritizing quick cadence over forward speed.'
    ],
    posture: 'Tall chest, neutral spine, pelvis tucked slightly under—never lean backward.',
    breathing: 'Short, rhythmic breaths matched to your step cadence; do not hold breath.',
    defaultPrescription: '2–3 sets × 20 meters',
    restPeriod: '30–45 seconds walk-back recovery',
    commonMistakes: [
      'Leaning torso backward to lift knees higher.',
      'Landing flat-footed or on heels instead of the balls of the feet.'
    ],
    safetyPrecautions: [
      'Perform only on level, stone-free ground to prevent ankle twists.',
      'Stop immediately if sharp hip flexor or Achilles discomfort occurs.'
    ],
    modification: 'Perform Marching High Knees (brisk walking tempo without impact bounce).'
  },
  W4: {
    id: 'W4',
    category: 'Warm-up & Mobility',
    name: 'A-Skips',
    purpose: 'Trains elastic ankle stiffness, proper sprint knee drive, and rhythmic arm-leg synchronization essential for 100m sprint mechanics.',
    startingPosition: 'Stand upright on a flat 20m track segment with feet together and elbows bent at 90 degrees.',
    steps: [
      'Perform a small rhythmic double-hop on your left foot while driving your right thigh parallel to the ground with toes pulled up (dorsiflexed).',
      'Paw the right foot straight down toward the ground beneath your hips.',
      'Immediately switch to a small hop on the right foot while driving the left thigh up.',
      'Maintain a bouncy, musical rhythm for 20 meters.'
    ],
    posture: 'Head up, spine vertical, foot ankle cocked upward ("toes up") at the top of every knee drive.',
    breathing: 'Relaxed, rhythmic breathing synchronized with every two skips.',
    defaultPrescription: '2–3 sets × 20 meters',
    restPeriod: '40–45 seconds walk-back recovery',
    commonMistakes: [
      'Letting the lifted foot dangle downward (toes pointed down).',
      'Skipping too fast and losing vertical posture.'
    ],
    safetyPrecautions: [
      'Avoid wet or loose gravel patches where skipping push-off can slip.',
      'Keep ground contacts light and springy.'
    ],
    modification: 'Practice stationary A-March in place holding a wall until rhythm feels natural.'
  },
  W5: {
    id: 'W5',
    category: 'Warm-up & Mobility',
    name: 'Walking Lunges',
    purpose: 'Opens hip flexors, activates glutes and quadriceps, and builds single-leg balance for running and shot put base stability.',
    startingPosition: 'Stand tall with feet hip-width apart, hands on hips or lightly behind head.',
    steps: [
      'Take a controlled medium-long step forward with your right foot.',
      'Lower your hips straight down until both knees form roughly 90-degree angles, back knee hovering 2–3 cm above the dirt.',
      'Push firmly through your front midfoot/heel to bring your back foot forward into the next lunge step.',
      'Continue alternating legs smoothly for the prescribed distance or reps.'
    ],
    posture: 'Chest lifted, shoulders back, front knee aligned directly over the second/third toe (never caving inward).',
    breathing: 'Inhale as you step and lower down; exhale as you drive upward into the next step.',
    defaultPrescription: '2 sets × 10–12 steps (5–6 each leg)',
    restPeriod: '30 seconds between sets',
    commonMistakes: [
      'Front knee shooting far past toes or collapsing inward.',
      'Dropping the back knee forcefully onto hard ground.'
    ],
    safetyPrecautions: [
      'Check ground surface so your back knee does not hit sharp rocks.',
      'Keep step width hip-wide (like train tracks, not a tightrope) for balance.'
    ],
    modification: 'Perform shallow split-squat steps (half depth) if knees feel sensitive.'
  },
  W6: {
    id: 'W6',
    category: 'Warm-up & Mobility',
    name: 'Ankle Mobility',
    purpose: 'Improves ankle dorsiflexion and joint resilience, protecting against ankle sprains and Achilles tightness on uneven mud tracks.',
    startingPosition: 'Kneel in a half-kneeling stance (right foot flat on ground, left knee resting on a folded towel/mat on the dirt).',
    steps: [
      'Keep your right heel glued firmly to the ground.',
      'Slowly drive your right knee forward over your toes until you feel a comfortable stretch in the back of the ankle/calf.',
      'Hold at end range for 2 seconds, then return to start. Complete 10 pulses.',
      'Stand up and perform 10 slow ankle circles clockwise and counter-clockwise per foot.'
    ],
    posture: 'Upright torso, front heel never lifting off the ground during knee drives.',
    breathing: 'Slow, steady breathing; exhale gently as you press the knee forward.',
    defaultPrescription: '2 sets × 10 knee-to-wall/ground pulses + 10 circles per ankle',
    restPeriod: '15 seconds between sides',
    commonMistakes: [
      'Allowing the front heel to pop off the ground.',
      'Bouncing aggressively into ankle pain.'
    ],
    safetyPrecautions: [
      'Place a cloth, grass patch, or mat under the kneeling knee on rough dirt.',
      'Stretch should feel mild to moderate, never sharp pinching in front of the ankle.'
    ],
    modification: 'Perform seated ankle alphabets and calf stretches if kneeling is uncomfortable.'
  },
  W7: {
    id: 'W7',
    category: 'Warm-up & Mobility',
    name: 'Relaxed Strides',
    purpose: 'Bridges the gap between warm-up drills and fast running by rehearsing smooth, fast, tension-free sprint mechanics at 75–85% effort.',
    startingPosition: 'Stand at the start of a straight, flat 60–80m mud track segment with feet staggered.',
    steps: [
      'Accelerate smoothly over the first 20 meters up to ~80% of top speed.',
      'Hold a tall, relaxed, floating sprint form for 30–40 meters—focus on quick turnover without straining.',
      'Gradually decelerate over the final 15–20 meters; never slam on the brakes.',
      'Walk back slowly to the start line for full recovery.'
    ],
    posture: 'Tall posture, relaxed face and shoulders, high hip position, smooth full-range arm swing.',
    breathing: 'Easy, unrestricted breathing—avoid clenching teeth or holding breath.',
    defaultPrescription: '3–4 strides × 60–80 meters at 75–85% effort',
    restPeriod: '60–90 seconds slow walk-back between strides',
    commonMistakes: [
      'Turning strides into 100% all-out sprints.',
      'Stopping abruptly at the finish line.'
    ],
    safetyPrecautions: [
      'Verify full 80m lane is clear of walkers, potholes, or wet mud.',
      'Stop if any hamstring tightness appears.'
    ],
    modification: 'Reduce distance to 40–50m at 70% brisk running pace.'
  },

  // STRENGTH AND CORE
  S1: {
    id: 'S1',
    category: 'Strength & Core',
    name: 'Bodyweight Squats',
    purpose: 'Builds foundational quadriceps, glute, and adductor power needed for explosive 100m start drive, 1600m hill/endurance stamina, and shot put leg drive.',
    startingPosition: 'Stand with feet slightly wider than shoulder-width, toes turned out 10–15 degrees, hands extended forward or across chest.',
    steps: [
      'Initiate the movement by pushing your hips slightly back while bending your knees simultaneously.',
      'Lower down under control (2–3 seconds) until thighs are at least parallel to the ground.',
      'Keep weight balanced across your whole foot (big toe, little toe, and heel).',
      'Drive forcefully through the ground to stand tall and squeeze glutes at the top.'
    ],
    posture: 'Chest proud, natural neutral lower back curve, knees tracking cleanly over toes.',
    breathing: 'Inhale deeply as you descend; exhale steadily as you push up.',
    defaultPrescription: '3 sets × 12–15 repetitions',
    restPeriod: '60 seconds between sets',
    commonMistakes: [
      'Knees caving inward (valgus collapse) during ascent.',
      'Heels lifting off the dirt or lower back rounding excessively at the bottom.'
    ],
    safetyPrecautions: [
      'Find flat, level dirt footing before starting.',
      'Stop depth just above the point where your lower back tucks under.'
    ],
    modification: 'Squat to a sturdy bench, step, or wall-supported shallow depth (45–60 degrees).'
  },
  S2: {
    id: 'S2',
    category: 'Strength & Core',
    name: 'Reverse Lunges',
    purpose: 'Develops unilateral leg strength, hip stability, and deceleration control while placing less shear stress on the knees than forward lunges.',
    startingPosition: 'Stand tall with feet hip-width apart, core braced, hands on hips.',
    steps: [
      'Step your right foot straight backward about 2–2.5 feet onto the ball of your foot.',
      'Lower your hips vertically until your front left thigh is parallel to the ground and back knee hovers just above the dirt.',
      'Drive through your front left heel and midfoot to return the right foot back to the starting stance.',
      'Complete all reps on one leg or alternate legs smoothly.'
    ],
    posture: 'Torso upright with minimal forward lean; front shin nearly vertical.',
    breathing: 'Inhale while stepping back and lowering; exhale as you drive back up to standing.',
    defaultPrescription: '3 sets × 10 repetitions per leg',
    restPeriod: '60 seconds between sets',
    commonMistakes: [
      'Stepping onto a narrow tightrope line causing side-to-side wobble.',
      'Pushing primarily off the back toes instead of the front leg.'
    ],
    safetyPrecautions: [
      'Ensure ground behind you is clear of stones or uneven ruts before stepping back.',
      'Control the descent so back knee does not strike the ground.'
    ],
    modification: 'Hold lightly onto a pole or wall for balance and reduce lunge depth.'
  },
  S3: {
    id: 'S3',
    category: 'Strength & Core',
    name: 'Glute Bridges',
    purpose: 'Strengthens posterior chain (glutes and hamstrings), protecting hamstrings during 100m sprints and improving hip extension power.',
    startingPosition: 'Lie flat on your back on a mat/cloth on the ground, knees bent at ~90 degrees, feet flat hip-width apart, arms by your sides.',
    steps: [
      'Brace your core slightly so your lower back presses gently toward the mat.',
      'Drive through your heels to lift your hips upward until knees, hips, and shoulders form a straight line.',
      'Squeeze your glutes hard for 2 full seconds at the top without arching your lower back.',
      'Lower hips slowly back down over 2–3 seconds.'
    ],
    posture: 'Ribcage down, pelvis neutral at top—avoid hyperextending the lumbar spine.',
    breathing: 'Exhale as you press hips up and squeeze; inhale as you lower down.',
    defaultPrescription: '3 sets × 15 repetitions (2-sec top hold)',
    restPeriod: '45–60 seconds between sets',
    commonMistakes: [
      'Over-arching the lower back instead of squeezing the glutes.',
      'Placing feet too far forward (overworking hamstrings) or too close (knees).'
    ],
    safetyPrecautions: [
      'Use a clean mat or folded cloth on dirt ground for back comfort.',
      'Stop if hamstring cramping occurs; bring heels slightly closer to glutes.'
    ],
    modification: 'Perform with a 1-second pause and smaller hip lift range.'
  },
  S4: {
    id: 'S4',
    category: 'Strength & Core',
    name: 'Calf Raises',
    purpose: 'Fortifies gastrocnemius, soleus, and Achilles tendon stiffness to prevent shin splints and boost elastic push-off in running.',
    startingPosition: 'Stand tall with feet hip-width apart on flat ground (or ball of feet on a low sturdy step), hands lightly touching a wall/post for balance.',
    steps: [
      'Press straight up onto the balls of your feet as high as possible, keeping ankles neutral (not rolling outward).',
      'Pause at peak height for 1–2 seconds.',
      'Lower your heels slowly over 3 full seconds back to the ground.',
      'Repeat with controlled tempo without bouncing.'
    ],
    posture: 'Knees straight (not locked aggressively), body rising vertically like an elevator.',
    breathing: 'Exhale as you rise onto toes; inhale during the slow 3-second descent.',
    defaultPrescription: '3 sets × 15–20 repetitions',
    restPeriod: '45 seconds between sets',
    commonMistakes: [
      'Bouncing rapidly using momentum instead of muscle control.',
      'Rolling weight onto the outer pinky-toe side of the foot.'
    ],
    safetyPrecautions: [
      'Avoid steep drop-offs on unstable bricks or loose rocks.',
      'Stop if sharp Achilles pain develops.'
    ],
    modification: 'Reduce reps to 12 with both hands supported against a wall.'
  },
  S5: {
    id: 'S5',
    category: 'Strength & Core',
    name: 'Push-ups',
    purpose: 'Builds chest, anterior deltoid, triceps, and core stability—directly translating to explosive upper-body punching power in the 7.50 kg shot put.',
    startingPosition: 'Start in a high plank with hands placed slightly wider than shoulder-width, fingers spread, wrists under shoulders, and body in a rigid straight line from head to heels.',
    steps: [
      'Brace abs and glutes tightly so hips do not sag.',
      'Bend elbows at roughly a 45-degree angle from your torso (arrow shape, not wide T-shape) to lower your chest within 2–3 cm of the ground.',
      'Pause briefly at the bottom.',
      'Push the ground away forcefully until elbows reach full extension.'
    ],
    posture: 'Straight plank line from ears to ankles; neck neutral looking slightly ahead of hands.',
    breathing: 'Inhale as you lower chest toward the ground; exhale forcefully as you press up.',
    defaultPrescription: '3 sets × 10–15 repetitions',
    restPeriod: '60–75 seconds between sets',
    commonMistakes: [
      'Hips sagging toward the floor or piking upward.',
      'Flaring elbows out at 90 degrees, straining shoulder joints.'
    ],
    safetyPrecautions: [
      'Clear sharp pebbles under your palms before starting.',
      'Maintain scapular control; do not drop chest uncontrolled.'
    ],
    modification: 'Incline Push-ups with hands elevated on a sturdy bench/wall, or Knee Push-ups.'
  },
  S6: {
    id: 'S6',
    category: 'Strength & Core',
    name: 'Plank',
    purpose: 'Trains anti-extension core endurance to keep the pelvis stable during late-stage 1600m fatigue and transfer leg drive into shot put throws.',
    startingPosition: 'Lie face down on a mat/cloth, prop yourself onto your forearms with elbows directly beneath shoulders, and tuck toes under.',
    steps: [
      'Lift knees and hips off the ground so your body forms a straight, rigid line.',
      'Pull elbows gently toward toes (without moving them) to engage lats and deep abs.',
      'Squeeze glutes and thighs while breathing steadily.',
      'Hold strictly with clean form for the target time.'
    ],
    posture: 'Head neutral looking between forearms, ribs tucked down, zero lower-back sag.',
    breathing: 'Controlled, steady breaths throughout the hold—never hold your breath.',
    defaultPrescription: '3 sets × 30–45 seconds hold',
    restPeriod: '45 seconds between sets',
    commonMistakes: [
      'Allowing lower back to dip downward as core fatigues.',
      'Lifting hips high into an upside-down V.'
    ],
    safetyPrecautions: [
      'End the set immediately if you feel lower-back strain instead of abdominal tension.',
      'Pad forearms on rough mud/dirt.'
    ],
    modification: 'Perform forearm plank from knees or elevated forearm plank on a bench.'
  },
  S7: {
    id: 'S7',
    category: 'Strength & Core',
    name: 'Side Plank',
    purpose: 'Strengthens obliques and lateral hip stabilizers (gluteus medius) to prevent hip drop during single-leg running stance and rotational shot put torque.',
    startingPosition: 'Lie on your right side on a mat with legs stacked straight and right elbow positioned directly underneath your right shoulder.',
    steps: [
      'Brace your core and lift your hips off the ground until your body forms a straight diagonal line from head to ankles.',
      'Place top left hand on your hip or reach straight toward the sky.',
      'Hold steady without letting your top hip roll forward or sag down.',
      'Lower gently and repeat on the left side.'
    ],
    posture: 'Chest open forward, ear aligned with shoulder, hips stacked vertically.',
    breathing: 'Smooth, steady breathing throughout the hold.',
    defaultPrescription: '2–3 sets × 25–30 seconds per side',
    restPeriod: '30–45 seconds between sides',
    commonMistakes: [
      'Elbow placed too far away from shoulder, straining shoulder capsule.',
      'Hips sinking toward the ground or rotating forward.'
    ],
    safetyPrecautions: [
      'Use folded cloth/mat under elbow and bottom ankle.',
      'Stop if shoulder discomfort occurs.'
    ],
    modification: 'Bend knees at 90 degrees and perform Side Plank from knees.'
  },
  S8: {
    id: 'S8',
    category: 'Strength & Core',
    name: 'Bird Dog',
    purpose: 'Enhances cross-body spinal stability, lumbar protection, and contralateral hip-shoulder coordination.',
    startingPosition: 'Start on hands and knees (tabletop position) on a mat with wrists under shoulders and knees under hips.',
    steps: [
      'Brace your core gently to keep your lower back completely flat (imagine balancing a cup of water on your lower back).',
      'Simultaneously extend your right arm straight forward and your left leg straight backward until both are parallel to the ground.',
      'Hold for 2 full seconds while squeezing your extended glute.',
      'Return hand and knee slowly to start and switch to left arm + right leg.'
    ],
    posture: 'Pelvis completely level (do not hike the lifted hip up), gaze down at the mat.',
    breathing: 'Exhale slowly as you extend arm and leg; inhale as you return.',
    defaultPrescription: '3 sets × 8–10 slow reps per side',
    restPeriod: '30–45 seconds between sets',
    commonMistakes: [
      'Kicking the leg too high and arching the lower back.',
      'Rushing through reps using momentum.'
    ],
    safetyPrecautions: [
      'Pad knees on dirt surface.',
      'Keep movements slow and deliberate.'
    ],
    modification: 'Extend only one leg at a time while keeping both hands on the ground.'
  },

  // RUNNING
  R1: {
    id: 'R1',
    category: 'Running',
    name: 'Easy Conversational Running',
    purpose: 'Builds aerobic capillary density, mitochondrial endurance, and fat-oxidation efficiency without accumulating excessive fatigue.',
    startingPosition: 'Begin after completing dynamic warm-up drills (W1–W6) on your measured mud loop or road shoulder.',
    steps: [
      'Settle into a comfortable, sustainable rhythm at RPE 3–4 (effort where you can speak 1–2 sentences comfortably).',
      'Focus on quiet, light footfalls beneath your center of mass at a cadence of ~165–175 steps/min.',
      'Keep shoulders loose and arms swinging naturally from the shoulders.',
      'Finish the final 2 minutes slightly slower to transition into cooldown.'
    ],
    posture: 'Tall spine, slight ankle lean, eyes looking 15–20 meters ahead.',
    breathing: 'Relaxed, rhythmic deep breathing; if gasping, slow down immediately.',
    defaultPrescription: '20–35 minutes continuous easy pace (RPE 3–4)',
    restPeriod: 'None during run; 5-minute walk & stretch cooldown after',
    commonMistakes: [
      'Running too fast ("gray zone" fatigue) on easy days.',
      'Racing training partners when the goal is aerobic recovery.'
    ],
    safetyPrecautions: [
      'Stay alert for uneven ruts, stones, or traffic if near road edges.',
      'Hydrate well before and after in warm Maharashtra weather.'
    ],
    modification: 'Use a Run/Walk ratio (e.g., 4 min easy jog + 1 min brisk walk) to maintain aerobic heart rate.'
  },
  R2: {
    id: 'R2',
    category: 'Running',
    name: '400m Intervals',
    purpose: 'Develops 1600m race-specific pace awareness, VO2 max, and lactate clearance capacity to drop 1600m timing from 6:15 toward sub-5:30.',
    startingPosition: 'Stand behind the 400m start line on a measured flat mud track after full warm-up (W1–W7).',
    steps: [
      'Accelerate smoothly over the first 30m into your target 400m interval pace (controlled fast effort, RPE 7–8—not an all-out 100m sprint).',
      'Maintain even lap splits across all 4 quadrants of the 400m lap.',
      'Cross the 400m mark under control and transition immediately into a slow recovery walk/jog.',
      'Begin the next rep only after the prescribed rest period ends.'
    ],
    posture: 'Strong upright torso, high knees on the backstretch, relaxed jaw and hands.',
    breathing: 'Deep, forceful rhythmic breathing (2 steps inhale, 2 steps exhale).',
    defaultPrescription: '4–6 reps × 400m at target 1600m race pace (RPE 7–8)',
    restPeriod: '90–120 seconds slow walk/light jog between reps',
    commonMistakes: [
      'Sprinting the first rep 10 seconds too fast and crashing on reps 3 and 4.',
      'Standing completely still or sitting down immediately after finishing a hard rep.'
    ],
    safetyPrecautions: [
      'Inspect mud track turns for loose dirt or puddles before fast cornering.',
      'Cut session short if form breaks down or sharp calf/hamstring tightness occurs.'
    ],
    modification: 'Reduce to 3–4 reps at slightly slower tempo (RPE 6–7) with 2 minutes rest.'
  },
  R3: {
    id: 'R3',
    category: 'Running',
    name: '600m Intervals',
    purpose: 'Builds sustained middle-distance mental toughness and anaerobic threshold required to hold strong pace through laps 2 and 3 of the 1600m Bharti test.',
    startingPosition: 'Start at the designated line on a measured mud track after thorough warm-up (W1–W7).',
    steps: [
      'Settle into a strong, controlled rhythm slightly slower than 400m interval pace (RPE 7–8).',
      'Focus on keeping stride smooth and posture tall through the 400m mark into the final 200m.',
      'Finish strong without tying up or flailing arms.',
      'Walk slowly during rest recovery to clear lactate.'
    ],
    posture: 'Tall hips, steady arm drive, avoiding slouching in the final 150m.',
    breathing: 'Strong rhythmic exhale on effort; stay relaxed through shoulders.',
    defaultPrescription: '3–4 reps × 600m at controlled hard pace (RPE 7–8)',
    restPeriod: '2–2.5 minutes slow walk recovery between reps',
    commonMistakes: [
      'Starting at 200m sprint speed and fading severely after 350m.',
      'Shortening rest periods prematurely.'
    ],
    safetyPrecautions: [
      'Avoid aggressive leaning into tight mud curves if footing is dusty or damp.',
      'Ensure full warm-up including W7 Relaxed Strides before starting.'
    ],
    modification: 'Perform 500m intervals or 3 × 600m at RPE 6–7.'
  },
  R4: {
    id: 'R4',
    category: 'Running',
    name: '200m Repetitions',
    purpose: 'Enhances neuromuscular speed-endurance, stride efficiency, and closing kick speed for both 100m and final-lap 1600m surges.',
    startingPosition: 'Staggered start stance at the 200m start mark after complete dynamic warm-up and strides.',
    steps: [
      'Accelerate smoothly over the first 40m up to ~85–90% speed (RPE 7–8).',
      'Hold fast, elastic, relaxed stride mechanics through the curve and straight.',
      'Cross the finish line at full posture, then decelerate gradually over 25–30m.',
      'Walk back slowly to recover fully before the next rep.'
    ],
    posture: 'High hip carriage, quick ground contact, elbows driving straight backward.',
    breathing: 'Rhythmic fast breathing; keep face and neck completely relaxed.',
    defaultPrescription: '4–6 reps × 200m at 85–90% effort (RPE 7–8)',
    restPeriod: '90–120 seconds slow walk recovery',
    commonMistakes: [
      'Straining neck and shoulders trying to force extra speed.',
      'Overstriding and braking on heels when fatigued.'
    ],
    safetyPrecautions: [
      'Verify mud lane traction is firm and dry.',
      'Never perform if hamstrings feel tight or sore.'
    ],
    modification: 'Run 150m repetitions at 80% effort with 2 minutes rest.'
  },
  R5: {
    id: 'R5',
    category: 'Running',
    name: 'Sprint Acceleration',
    purpose: 'Develops explosive first-step drive, forward shin angles, and horizontal force production critical for the first 30m of the 100m sprint.',
    startingPosition: 'Two-point standing sprint start on a firm, flat mud straightaway: front foot behind line, knees bent, torso leaned forward ~45 degrees, opposite arm forward.',
    steps: [
      'Drive aggressively out of the stance by pushing the ground backward with your front leg.',
      'Keep body angle low for the first 10–15m, gradually rising upright by 25–30m.',
      'Pump arms vigorously with full range (cheek to hip pocket).',
      'Shut down effort smoothly after 30–40m and walk back for complete nervous-system recovery.'
    ],
    posture: 'Straight line from back heel through spine to head during initial drive—do not pop straight up on step one.',
    breathing: 'Sharp breath hold for first 3–4 explosive steps, followed by forceful rhythmic exhales.',
    defaultPrescription: '4–6 reps × 30–40m at 85–95% effort (RPE 8)',
    restPeriod: '2 minutes full walk-back rest between reps',
    commonMistakes: [
      'Popping head and chest upright immediately on the first step.',
      'Taking short rest periods, turning speed training into endurance fatigue.'
    ],
    safetyPrecautions: [
      'CRITICAL MUD SAFETY: Never perform explosive sprint starts on wet, slippery, loose sand, or uneven mud.',
      'Requires full 12–15 min warm-up (W1–W7) beforehand.'
    ],
    modification: 'Perform "Falling Starts" over 20m at 80% effort on firm grass/packed track.'
  },
  R6: {
    id: 'R6',
    category: 'Running',
    name: 'Short Sprint',
    purpose: 'Builds maximum velocity mechanics, stride frequency, and top-end sprint speed for the 100m Bharti test without excessive central nervous fatigue.',
    startingPosition: 'Athletic standing sprint start at the start of a clear, flat 60–80m mud track straightaway.',
    steps: [
      'Accelerate powerfully through 0–30m into upright top-speed sprinting mechanics.',
      'From 30–60/80m, focus on stepping down sharply beneath your hips ("stepping over the opposite knee") with relaxed shoulders.',
      'Run past the finish cone at full posture before decelerating smoothly over 20m.',
      'Rest fully between reps so every sprint is high quality.'
    ],
    posture: 'Tall, proud torso at top speed, neutral head, high knee lift, dorsiflexed ankles.',
    breathing: 'Smooth, powerful exhalations; keep jaw unclenched.',
    defaultPrescription: '3–4 reps × 60–80m at 90–95% effort (RPE 8–9)',
    restPeriod: '2.5–3 minutes full rest between reps',
    commonMistakes: [
      'Clenching fists and shrugging shoulders at top speed, which slows leg turnover.',
      'Leaning back or overstriding in front of hips.'
    ],
    safetyPrecautions: [
      'Strictly inspect the entire 80m mud lane for stones, ruts, or wet spots.',
      'If ground is wet/slippery or Readiness is Yellow/Red, replace with W7 Relaxed Strides.'
    ],
    modification: 'Run 50m sprints at 85% effort with 3 minutes rest.'
  },

  // SHOT PUT (7.50 KG)
  P1: {
    id: 'P1',
    category: 'Shot Put (7.50 kg)',
    name: 'Shot Put Grip and Starting Position',
    purpose: 'Establishes safe, biomechanically sound shot placement against the neck so force transfers from legs/hips through the wrist without shoulder or elbow injury.',
    startingPosition: 'Stand at the back/center of the throwing area holding the 7.50 kg iron shot.',
    steps: [
      'Rest the 7.50 kg shot at the base of your middle three fingers (index, middle, ring)—never deep in the palm—with thumb and pinky supporting the sides.',
      'Press the shot firmly into the hollow of your neck just beneath the jawline/ear ("clean palm, dirty neck").',
      'Lift your throwing elbow out to roughly 45 degrees from your torso (do not drop elbow against ribs).',
      'Stand sideways to the throwing direction with feet wider than shoulder-width, knees bent, and weight loaded ~70% on your back right leg (for right-handed throwers).'
    ],
    posture: 'Strong athletic half-squat stance, non-throwing arm reaching comfortably across chest for balance, eyes focused on the throwing sector.',
    breathing: 'Inhale deeply as you set the shot against your neck and load your back hip.',
    defaultPrescription: '3–4 sets × 5 dry holds & stance setups (no release)',
    restPeriod: '30–45 seconds between sets',
    commonMistakes: [
      'Letting the shot drift away from the neck before pushing (turns put into an illegal/injurious baseball throw).',
      'Dropping the throwing elbow down against the ribcage.'
    ],
    safetyPrecautions: [
      'COACH SUPERVISION RECOMMENDED: Have a qualified coach verify grip and wrist angle with the 7.50 kg shot.',
      'Keep hands and shot dry with chalk/dust; never grip a wet, muddy shot.'
    ],
    modification: 'Practice grip and stance drills using a lighter 4–5 kg shot or medicine ball first.'
  },
  P2: {
    id: 'P2',
    category: 'Shot Put (7.50 kg)',
    name: 'Shot Put Footwork and Balance',
    purpose: 'Trains lower-body rotational hip drive ("chin-knee-toe" alignment) and blocking stability so power originates from the ground rather than just the arm.',
    startingPosition: 'Assume the standing power position (P1) sideways to the sector, knees bent, weight loaded on back leg.',
    steps: [
      'Initiate movement from the ground: pivot on the ball of your back foot, driving your back knee and hip forward toward the throwing sector.',
      'Keep your shoulders closed backward slightly as your hips open first ("hip-shoulder separation").',
      'Brace firmly against your front left leg ("block") so momentum transfers upward into your chest.',
      'Stop at the delivery position with shot still against neck, verify balance, and reset.'
    ],
    posture: 'Chin, knee, and toe of the back leg aligned over the base; front leg straightens firmly as a solid post at delivery.',
    breathing: 'Inhale during wind-up; sharp exhale ("kiai" / grunt) as hips drive forward.',
    defaultPrescription: '3 sets × 6 shadow footwork drills (with or without shot)',
    restPeriod: '45 seconds between sets',
    commonMistakes: [
      'Spinning upper body around before the back hip and knee drive forward.',
      'Collapsing the front knee instead of blocking firmly.'
    ],
    safetyPrecautions: [
      'Ensure throwing circle/mud ground is flat, dry, and free of loose pebbles.',
      'Work under coach supervision to prevent lower-back twisting strain.'
    ],
    modification: 'Perform without the 7.50 kg shot (hands empty or holding a 1 kg ball) until footwork balance is automatic.'
  },
  P3: {
    id: 'P3',
    category: 'Shot Put (7.50 kg)',
    name: 'Controlled Technical Throws',
    purpose: 'Integrates leg drive, hip rotation, chest lift, and explosive 40-degree wrist punch to maximize 7.50 kg shot put distance safely.',
    startingPosition: 'Set up in the standing power position (P1) with 7.50 kg shot tucked securely under jawline and sector completely clear.',
    steps: [
      'Load weight onto back bent leg while keeping torso slightly coiled.',
      'Drive back hip and knee forward (P2), then punch your chest upward toward a ~40-degree launch angle.',
      'Extend your throwing arm explosively straight outward from the neck, finishing with thumb pointing downward and fingers flicking behind the shot.',
      'Reverse feet if needed to stay behind the toe board/line and watch the shot land before retrieving.'
    ],
    posture: 'Eyes looking upward at ~40 degrees at release; never look down at the ground.',
    breathing: 'Deep inhale during set-up; explosive forceful exhale upon punching the shot.',
    defaultPrescription: '6–10 controlled technical throws at 80–90% effort (RPE 7–8)',
    restPeriod: '60–90 seconds between throws (retrieve and reset calmly)',
    commonMistakes: [
      'Dropping the elbow and throwing the shot like a cricket ball (causes severe elbow/shoulder injury).',
      'Releasing at a flat angle (<25 degrees) into the ground instead of punching upward at ~40 degrees.'
    ],
    safetyPrecautions: [
      'MANDATORY SAFETY: Verify zero people are anywhere near the landing sector before lifting the 7.50 kg shot.',
      'Seek qualified coach supervision for technical feedback. Never do high-volume fatigue throwing.'
    ],
    modification: 'Perform standing chest passes with a light ball or 60–70% technical puts focusing solely on 40° trajectory.'
  }
};

// ============================================================================
// 2. COMPLETE 60-DAY SCHEDULE GENERATOR (DEC 17, 2026 -> FEB 14, 2027)
// ============================================================================
const PHASES = [
  { week: 1, name: 'Foundation A', variant: 'A', startDay: 1, endDay: 7, focus: 'Aerobic base, joint conditioning, technical shot grip & posture' },
  { week: 2, name: 'Foundation B', variant: 'B', startDay: 8, endDay: 14, focus: '600m/200m rhythm intro, unilateral leg strength, footwork balance' },
  { week: 3, name: 'Development A', variant: 'A', startDay: 15, endDay: 21, focus: '400m interval volume progression, sprint acceleration mechanics' },
  { week: 4, name: 'Development B', variant: 'B', startDay: 22, endDay: 28, focus: 'Sustained 600m endurance, core anti-rotation, technical throws' },
  { week: 5, name: 'Performance A', variant: 'A', startDay: 29, endDay: 35, focus: 'Race-pace 400m intervals, 80m top-speed sprints, Day 30 benchmark' },
  { week: 6, name: 'Performance B', variant: 'B', startDay: 36, endDay: 42, focus: 'High-quality 600m + 200m closing speed, explosive shot delivery' },
  { week: 7, name: 'Event Preparation A', variant: 'A', startDay: 43, endDay: 49, focus: 'Bharti 1600m pacing mastery, crisp 60m sprints, 7.50kg competition throws' },
  { week: 8, name: 'Sharpening B', variant: 'B', startDay: 50, endDay: 56, focus: 'Neural sharpness, reduced fatigue, high-efficiency technical rehearsals' },
  { week: 9, name: 'Taper & Assessment', variant: 'TAPER', startDay: 57, endDay: 60, focus: 'Supercompensation taper & Final Maharashtra Police Bharti Assessment' }
];

function formatDateISO(dateObj) {
  const y = dateObj.getFullYear();
  const m = String(dateObj.getMonth() + 1).padStart(2, '0');
  const d = String(dateObj.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function parseISODate(isoStr) {
  const [y, m, d] = isoStr.split('-').map(Number);
  return new Date(y, m - 1, d, 12, 0, 0);
}

function formatDisplayDate(isoStr) {
  const dt = parseISODate(isoStr);
  return dt.toLocaleDateString('en-IN', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
    year: 'numeric'
  });
}

function build60DaySchedule(startDateStr = '2026-12-17') {
  const baseDate = parseISODate(startDateStr);
  const schedule = [];

  for (let dayNum = 1; dayNum <= 60; dayNum++) {
    const current = new Date(baseDate);
    current.setDate(baseDate.getDate() + (dayNum - 1));
    const dateISO = formatDateISO(current);
    const weekdayName = current.toLocaleDateString('en-US', { weekday: 'long' });

    const phaseObj = PHASES.find(p => dayNum >= p.startDay && dayNum <= p.endDay) || PHASES[8];
    const weekNum = phaseObj.week;
    const isWeekA = phaseObj.variant === 'A';
    const dayInWeek = ((dayNum - 1) % 7) + 1; // 1..7

    // Progression tier 1..4 across Weeks 1-2, 3-4, 5-6, 7-8
    const tier = Math.min(4, Math.ceil(weekNum / 2));

    let session = null;

    // DAYS 57-60: EXACT TAPER & FINAL ASSESSMENT
    if (dayNum === 57) {
      session = {
        title: 'Taper Day 1: Easy Shakeout Run & Strides',
        slotLabel: 'Day 57 Taper',
        category: 'Taper',
        rpe: '3–4',
        duration: '30 mins',
        warmup: ['W1: 5 min very slow walk/jog', 'W2: Leg Swings (1×10 each)', 'W6: Ankle Mobility (1×8)'],
        cooldown: ['5 min slow walk', 'Gentle calf & hamstring stretch (20s hold)'],
        mudWarning: 'Keep strides strictly controlled at 75% on flat, dry dirt—zero straining.',
        exercises: [
          { exId: 'R1', prescription: '15–20 minutes easy conversational jog (RPE 3)', rest: 'Continuous', targetMetric: 'time' },
          { exId: 'W7', prescription: '3 relaxed strides × 60m at 75% effort', rest: '90 sec walk-back', targetMetric: 'reps' }
        ]
      };
    } else if (dayNum === 58) {
      session = {
        title: 'Taper Day 2: Technical Shot Put Rehearsal',
        slotLabel: 'Day 58 Taper',
        category: 'Taper',
        rpe: '4–5',
        duration: '35 mins',
        warmup: ['W1: 5 min easy jog', 'Arm circles & shoulder mobility', 'P1: 2×4 grip setups'],
        cooldown: ['5 min walk', 'Shoulder, chest & upper-back gentle stretch'],
        mudWarning: 'Wipe 7.50 kg shot dry; focus on smooth 40° release rhythm rather than maximum strain.',
        exercises: [
          { exId: 'P1', prescription: '2 sets × 4 grip & posture checks (7.50 kg)', rest: '45 sec', targetMetric: 'sets' },
          { exId: 'P2', prescription: '2 sets × 4 footwork & hip-block drills', rest: '45 sec', targetMetric: 'sets' },
          { exId: 'P3', prescription: '5–6 controlled technical throws (80–85% effort)', rest: '90 sec between throws', targetMetric: 'distance' }
        ]
      };
    } else if (dayNum === 59) {
      session = {
        title: 'Taper Day 3: Complete Recovery & Mobility',
        slotLabel: 'Day 59 Taper',
        category: 'Recovery',
        rpe: '1–2',
        duration: '20 mins',
        warmup: ['3 min relaxed walking & deep nasal breathing'],
        cooldown: ['10 min legs-up-wall relaxation & hydration prep'],
        mudWarning: 'Zero high-impact running or throwing today. Prioritize 8+ hours sleep and 3.5L hydration.',
        exercises: [
          { exId: 'W2', prescription: '2 sets × 10 gentle leg swings each way', rest: '20 sec', targetMetric: 'sets' },
          { exId: 'W5', prescription: '1 set × 8 slow shallow walking lunges', rest: '30 sec', targetMetric: 'sets' },
          { exId: 'W6', prescription: '2 sets × 10 ankle mobility pulses', rest: '15 sec', targetMetric: 'sets' }
        ]
      };
    } else if (dayNum === 60) {
      session = {
        title: 'Day 60: Final Maharashtra Police Bharti Assessment',
        slotLabel: 'Final Test Day',
        category: 'Assessment',
        rpe: '8–9',
        duration: '60–90 mins (Split Recommended)',
        warmup: ['W1: 6 min easy jog', 'W2: Leg Swings', 'W3: High Knees', 'W4: A-Skips', 'W7: 3 progressive strides'],
        cooldown: ['10 min slow walk', 'Full lower & upper body gentle static stretching', 'Post-test electrolyte hydration'],
        mudWarning: 'Check mud track surface carefully. Recommended: Run 100m & Shot Put in Morning Session, and 1600m in Evening Session (or allow 45–60 min recovery between events).',
        exercises: [
          { exId: 'R6', prescription: '100m Sprint Time Trial (1–2 timed attempts, full 8 min rest)', rest: '8 min full recovery before next event', targetMetric: 'time' },
          { exId: 'P3', prescription: '7.50 kg Shot Put Assessment (3 measured throws, best counts)', rest: '2 min between throws', targetMetric: 'distance' },
          { exId: 'R1', prescription: '1600m Time Trial (4 laps of 400m track — target < 5:30)', rest: 'Complete cooldown walk', targetMetric: 'time' }
        ]
      };
    } else {
      // WEEKS 1 TO 8 (ALTERNATING WEEK A / WEEK B)
      switch (dayInWeek) {
        case 1: {
          // Slot 1 (Monday Structure): Strength + Easy Running
          const runMins = tier === 1 ? '20 mins' : tier === 2 ? '25 mins' : tier === 3 ? '28 mins' : '25 mins';
          const squatReps = tier === 1 ? '3 × 12' : tier === 2 ? '3 × 15' : tier === 3 ? '4 × 15' : '3 × 12 (crisp)';
          const lungeReps = tier === 1 ? '3 × 8/leg' : tier === 2 ? '3 × 10/leg' : tier === 3 ? '3 × 12/leg' : '3 × 10/leg';
          const plankSec = tier === 1 ? '3 × 30s' : tier === 2 ? '3 × 40s' : tier === 3 ? '3 × 45s' : '3 × 40s';
          session = {
            title: `Strength + Easy Aerobic Run (${phaseObj.name})`,
            slotLabel: 'Cycle Day 1 • Mon Focus',
            category: 'Strength + Easy Run',
            rpe: tier <= 2 ? '4–5' : '5–6',
            duration: '50–55 mins',
            warmup: ['W1: 5 min slow jog', 'W2: Leg Swings (2×10)', 'W6: Ankle Mobility (2×10)'],
            cooldown: ['5 min easy walk', 'Calves, quads, hamstrings & hip flexor stretch (30s each)'],
            mudWarning: 'Maintain soft midfoot landings on mud ground to avoid shin splints.',
            exercises: [
              { exId: 'R1', prescription: `${runMins} easy conversational running (RPE 3–4)`, rest: '3 min water break before strength', targetMetric: 'time' },
              { exId: 'S1', prescription: `${squatReps} controlled bodyweight squats`, rest: '60 sec', targetMetric: 'sets' },
              { exId: 'S2', prescription: `${lungeReps} reverse lunges`, rest: '60 sec', targetMetric: 'sets' },
              { exId: 'S3', prescription: '3 sets × 15 glute bridges (2-sec squeeze)', rest: '45 sec', targetMetric: 'sets' },
              { exId: 'S4', prescription: '3 sets × 18 slow calf raises', rest: '45 sec', targetMetric: 'sets' },
              { exId: 'S6', prescription: `${plankSec} front forearm plank`, rest: '45 sec', targetMetric: 'sets' }
            ]
          };
          break;
        }
        case 2: {
          // Slot 2 (Tuesday Structure): 1600m Endurance / Interval Training
          if (isWeekA) {
            const reps400 = tier === 1 ? '4 × 400m' : tier === 2 ? '5 × 400m' : tier === 3 ? '6 × 400m' : '5 × 400m (race pace)';
            const target400 = tier === 1 ? '1:30–1:34/lap' : tier === 2 ? '1:26–1:30/lap' : tier === 3 ? '1:22–1:26/lap' : '1:20–1:24/lap';
            session = {
              title: `1600m Pace Intervals — 400m Repeats (${phaseObj.name})`,
              slotLabel: 'Cycle Day 2 • Tue Focus',
              category: '1600m Intervals',
              rpe: '7–8',
              duration: '50 mins',
              warmup: ['W1: 6 min easy jog', 'W2: Leg Swings', 'W3: High Knees (2×20m)', 'W4: A-Skips (2×20m)', 'W7: 3×60m strides'],
              cooldown: ['6 min slow walk/jog', 'Calf, hamstring & glute static stretches'],
              mudWarning: 'Check track curves for loose dirt before running fast 400m corners.',
              exercises: [
                { exId: 'W7', prescription: '3 × 60m build-up strides at 80%', rest: '60 sec walk', targetMetric: 'reps' },
                { exId: 'R2', prescription: `${reps400} (Target: ${target400})`, rest: '90–120 sec slow walk/jog', targetMetric: 'time' }
              ]
            };
          } else {
            const reps600 = tier === 1 ? '3 × 600m' : tier === 2 ? '3 × 600m' : tier === 3 ? '4 × 600m' : '3 × 600m (strong)';
            const reps200 = tier === 1 ? '2 × 200m' : tier === 2 ? '3 × 200m' : tier === 3 ? '3 × 200m' : '4 × 200m';
            session = {
              title: `1600m Stamina — 600m + 200m Combo (${phaseObj.name})`,
              slotLabel: 'Cycle Day 2 • Tue Focus',
              category: '1600m Endurance',
              rpe: '7–8',
              duration: '55 mins',
              warmup: ['W1: 6 min easy jog', 'W2: Leg Swings', 'W3: High Knees (2×20m)', 'W4: A-Skips (2×20m)', 'W7: 3×60m strides'],
              cooldown: ['6 min slow walk', 'Deep breathing & lower-body stretching'],
              mudWarning: 'Pace the 600m intervals evenly—save speed for the closing 200m reps.',
              exercises: [
                { exId: 'R3', prescription: `${reps600} at controlled 1600m endurance effort (RPE 7–8)`, rest: '2.5 min walk recovery', targetMetric: 'time' },
                { exId: 'R4', prescription: `${reps200} at 85% closing kick pace`, rest: '90 sec walk-back', targetMetric: 'time' }
              ]
            };
          }
          break;
        }
        case 3: {
          // Slot 3 (Wednesday Structure): Active Recovery & Mobility
          session = {
            title: `Active Recovery & Joint Mobility (${phaseObj.name})`,
            slotLabel: 'Cycle Day 3 • Wed Focus',
            category: 'Active Recovery',
            rpe: '2–3',
            duration: '35 mins',
            warmup: ['3 min relaxed walking'],
            cooldown: ['5 min diaphragmatic breathing & foam/self calf massage'],
            mudWarning: 'Keep intensity strictly light (RPE 2–3). This session absorbs Tuesday’s interval load.',
            exercises: [
              { exId: 'W1', prescription: '12–15 minutes very light conversational jog (RPE 2–3)', rest: 'None', targetMetric: 'time' },
              { exId: 'W2', prescription: '2 sets × 12 leg swings (front/back & side/side)', rest: '20 sec', targetMetric: 'sets' },
              { exId: 'W5', prescription: '2 sets × 10 controlled walking lunges', rest: '30 sec', targetMetric: 'sets' },
              { exId: 'W6', prescription: '2 sets × 10 ankle mobility pulses each side', rest: '15 sec', targetMetric: 'sets' },
              { exId: 'S8', prescription: '3 sets × 8 slow bird dogs per side', rest: '30 sec', targetMetric: 'sets' },
              { exId: 'S7', prescription: '2 sets × 25 sec side plank per side', rest: '30 sec', targetMetric: 'sets' }
            ]
          };
          break;
        }
        case 4: {
          // Slot 4 (Thursday Structure): 100m Sprint + Shot Put Technique
          const accelReps = tier <= 2 ? '4 × 30m' : '5 × 40m';
          const sprintDist = isWeekA
            ? (tier === 1 ? '3 × 60m' : tier === 2 ? '4 × 60m' : tier === 3 ? '4 × 80m' : '3 × 80m')
            : (tier === 1 ? '4 × 200m (85%)' : tier === 2 ? '4 × 150m (88%)' : '3 × 60m + 2 × 100m (90%)');
          const throwCount = tier === 1 ? '6 throws' : tier === 2 ? '8 throws' : tier === 3 ? '8–10 throws' : '6–8 crisp throws';
          session = {
            title: `100m Sprint Mechanics + Shot Put Technique (${phaseObj.name})`,
            slotLabel: 'Cycle Day 4 • Thu Focus',
            category: 'Sprint + Shot Put',
            rpe: '7–8',
            duration: '60 mins',
            warmup: ['W1: 5 min jog', 'W2: Leg Swings', 'W3: High Knees', 'W4: A-Skips', 'W5: Walking Lunges', 'W7: 3×50m strides'],
            cooldown: ['5 min walk', 'Hamstring, hip flexor, chest & shoulder stretches'],
            mudWarning: 'CHECK GROUND TRACTION: If mud is wet/slippery, replace R5/R6 sprints with W7 Relaxed Strides and dry P1/P2 shot drills.',
            exercises: [
              { exId: 'R5', prescription: `${accelReps} sprint accelerations from standing 2-point start`, rest: '2 min full walk-back', targetMetric: 'time' },
              { exId: isWeekA ? 'R6' : 'R4', prescription: `${sprintDist} crisp sprint repetitions`, rest: '2.5–3 min full rest', targetMetric: 'time' },
              { exId: 'P1', prescription: '2 sets × 5 shot put grip & neck-set checks (7.50 kg)', rest: '45 sec', targetMetric: 'sets' },
              { exId: 'P2', prescription: '2 sets × 5 hip-drive & front-leg block footwork drills', rest: '45 sec', targetMetric: 'sets' },
              { exId: 'P3', prescription: `${throwCount} controlled technical throws (40° launch)`, rest: '90 sec between throws', targetMetric: 'distance' }
            ]
          };
          break;
        }
        case 5: {
          // Slot 5 (Friday Structure): Aerobic Endurance + Light Conditioning
          const aeroTime = tier === 1 ? '25 mins' : tier === 2 ? '30 mins' : tier === 3 ? '35 mins' : '28 mins';
          session = {
            title: `Aerobic Endurance + Core Conditioning (${phaseObj.name})`,
            slotLabel: 'Cycle Day 5 • Fri Focus',
            category: 'Endurance + Core',
            rpe: '5–6',
            duration: '50 mins',
            warmup: ['W1: 4 min walk-to-jog', 'W6: Ankle Mobility (2×10)', 'W2: Leg Swings (1×12)'],
            cooldown: ['5 min walk', 'Full lower-body & torso stretching'],
            mudWarning: 'Keep running rhythm conversational (RPE 4) so legs stay fresh for Saturday Shot Put.',
            exercises: [
              { exId: 'R1', prescription: `${aeroTime} steady conversational aerobic run (RPE 4)`, rest: '3 min water & breath recovery', targetMetric: 'time' },
              { exId: 'S3', prescription: '3 sets × 15 glute bridges', rest: '45 sec', targetMetric: 'sets' },
              { exId: 'S5', prescription: '3 sets × 10–14 controlled push-ups', rest: '60 sec', targetMetric: 'sets' },
              { exId: 'S6', prescription: '3 sets × 35–45 sec front plank', rest: '45 sec', targetMetric: 'sets' },
              { exId: 'S8', prescription: '3 sets × 10 bird dogs per side', rest: '30 sec', targetMetric: 'sets' }
            ]
          };
          break;
        }
        case 6: {
          // Slot 6 (Saturday Structure): Shot Put + Upper-Body / Core Strength
          const throwsSat = tier === 1 ? '6–8 throws' : tier === 2 ? '8–10 throws' : tier === 3 ? '8–10 throws' : '6–8 competition throws';
          const pushReps = tier === 1 ? '3 × 10–12' : tier === 2 ? '3 × 12–15' : tier === 3 ? '4 × 12–15' : '3 × 12 explosive';
          session = {
            title: `Shot Put Power + Upper-Body & Core Strength (${phaseObj.name})`,
            slotLabel: 'Cycle Day 6 • Sat Focus',
            category: 'Shot Put + Strength',
            rpe: '6–7',
            duration: '55 mins',
            warmup: ['W1: 5 min easy jog', 'Arm swings, torso twists & wrist warm-up', 'W5: Walking Lunges (2×8)'],
            cooldown: ['5 min walk', 'Chest, triceps, forearm & lower-back stretching'],
            mudWarning: 'Keep 7.50 kg shot clean and dry. Ensure entire throwing sector is clear before every throw.',
            exercises: [
              { exId: 'P1', prescription: '3 sets × 4 shot put grip & starting stance setups', rest: '30 sec', targetMetric: 'sets' },
              { exId: 'P2', prescription: '3 sets × 5 footwork & rotational hip-drive drills', rest: '45 sec', targetMetric: 'sets' },
              { exId: 'P3', prescription: `${throwsSat} controlled technical throws (7.50 kg)`, rest: '90 sec between throws', targetMetric: 'distance' },
              { exId: 'S5', prescription: `${pushReps} push-ups (explosive press up)`, rest: '60 sec', targetMetric: 'sets' },
              { exId: 'S1', prescription: '3 sets × 12 explosive-up bodyweight squats', rest: '60 sec', targetMetric: 'sets' },
              { exId: 'S7', prescription: '3 sets × 30 sec side plank per side', rest: '30 sec', targetMetric: 'sets' },
              { exId: 'S6', prescription: '2 sets × 45 sec front plank', rest: '45 sec', targetMetric: 'sets' }
            ]
          };
          break;
        }
        case 7:
        default: {
          // Slot 7 (Sunday Structure): Complete Rest
          session = {
            title: `Complete Rest & Muscle Supercompensation (${phaseObj.name})`,
            slotLabel: 'Cycle Day 7 • Sun Rest',
            category: 'Complete Rest',
            rpe: '1',
            duration: 'Rest Day',
            warmup: ['No structured training today'],
            cooldown: ['Optional 10–15 min gentle evening walk & 8–9 hours sleep'],
            mudWarning: 'Rest is when your tendons, muscles, and nervous system grow stronger. Avoid hard physical labor or pickup sports.',
            exercises: []
          };
          break;
        }
      }
    }

    schedule.push({
      day: dayNum,
      dateISO,
      weekdayName,
      week: weekNum,
      phase: phaseObj.name,
      variant: phaseObj.variant,
      phaseFocus: phaseObj.focus,
      ...session
    });
  }

  return schedule;
}

// ============================================================================
// 3. AFFORDABLE INDIAN NUTRITION PLAN DATA
// ============================================================================
const NUTRITION_TARGETS = {
  calories: 2600, // 2,500–2,700 kcal
  protein: 115,   // 110–120 g
  carbs: 335,     // 320–350 g
  fat: 70,        // 65–75 g
  waterLitres: 3.5,
  sleepHours: 8
};

const DAILY_MEAL_PLAN = [
  {
    id: 'meal_pre',
    time: '5:30 AM',
    name: 'Pre-Ground Fuel',
    items: '1 medium banana + 1 handful (30g) overnight soaked kala chana + 5 soaked almonds/peanuts + 300ml water',
    calories: 240,
    protein: 8,
    carbs: 42,
    fat: 5,
    tip: 'Light, fast-digesting energy 25–30 mins before running without stomach heaviness.'
  },
  {
    id: 'meal_bfast',
    time: '8:15 AM',
    name: 'Post-Workout Breakfast',
    items: '3 boiled eggs (or 50g boiled soy chunks bhurji) + 1 large bowl thick Poha/Upma with peanuts + 250ml toned milk',
    calories: 560,
    protein: 29,
    carbs: 64,
    fat: 19,
    tip: 'High-protein recovery window within 45 mins of finishing ground training.'
  },
  {
    id: 'meal_mid',
    time: '11:00 AM',
    name: 'Mid-Morning Snack',
    items: '1 bowl curd (dahi, 200g) + 1 seasonal fruit (guava/papaya/orange) + 20g roasted chana',
    calories: 260,
    protein: 12,
    carbs: 38,
    fat: 6,
    tip: 'Probiotics from curd aid digestion and prevent heat fatigue.'
  },
  {
    id: 'meal_lunch',
    time: '1:30 PM',
    name: 'Balanced Maharashtrian Lunch',
    items: '3 whole-wheat chapatis + 1 cup steamed rice + 1 large bowl thick tur/moong dal + seasonal green sabzi + cucumber/onion salad',
    calories: 680,
    protein: 23,
    carbs: 112,
    fat: 14,
    tip: 'Dal + rice + chapati forms a complete amino acid profile for muscle repair.'
  },
  {
    id: 'meal_eve',
    time: '5:00 PM',
    name: 'Evening Pre-Conditioning Snack',
    items: '40g boiled soy chunks chaat (with onion, tomato, lemon) OR 2 boiled eggs + 25g roasted peanuts',
    calories: 310,
    protein: 22,
    carbs: 22,
    fat: 13,
    tip: 'Soy chunks give 52g protein per 100g at very low cost—soak, squeeze, and sauté lightly.'
  },
  {
    id: 'meal_dinner',
    time: '8:15 PM',
    name: 'Recovery Dinner',
    items: '2–3 whole-wheat chapatis + 1 bowl matki/moong usal or 75g paneer bhurji + light vegetable sabzi',
    calories: 440,
    protein: 16,
    carbs: 52,
    fat: 11,
    tip: 'Keep dinner balanced and finish at least 90 mins before sleep.'
  },
  {
    id: 'meal_bed',
    time: '10:00 PM',
    name: 'Optional Bedtime Recovery Milk',
    items: '200ml warm toned milk with a pinch of turmeric (haldi)',
    calories: 130,
    protein: 7,
    carbs: 10,
    fat: 6,
    tip: 'Slow-digesting casein protein supports overnight tendon and muscle recovery.'
  }
];

// ============================================================================
// 4. DEFAULT STATE & STORAGE HELPERS
// ============================================================================
const STORAGE_KEY = 'police_bharti_tracker_v1';

const DEFAULT_PROFILE = {
  goal: 'Maharashtra Police Bharti Physical Test',
  startDate: '2026-12-17',
  endDate: '2027-02-14',
  surface: 'Mud / Dirt Ground',
  shotWeight: '7.50 kg',
  baseline1600m: '6:15', // 6:00 - 6:30 range midpoint
  baseline100m: '14.0',  // 13 - 15s range midpoint
  baselineShot: '6.50',  // 6 - 7m range midpoint
  target1600m: '5:10',
  target100m: '11.5',
  targetShot: '8.50'
};

const INITIAL_APP_STATE = {
  profile: DEFAULT_PROFILE,
  simulatedDate: null, // null = use live device date; or 'YYYY-MM-DD'
  scheduleOffsetDays: 0, // used if user chooses safe schedule shift on missed days
  workoutLogs: {}, // { [dayNum]: { exercises: { [idx]: { status, actualSets, actualMetric, notes } }, completedAt, adjustedMode } }
  readinessLogs: {}, // { [dateISO]: { sleepQ, energy, soreness, readiness, symptoms: [], status: 'green'|'yellow'|'red', sleepHours, waterLitres } }
  nutritionLogs: {}, // { [dateISO]: { checkedMeals: ['meal_pre', ...] } }
  benchmarks: [
    {
      id: 'baseline_day1',
      label: 'Day 1 Baseline',
      day: 1,
      date: '2026-12-17',
      time1600mSec: 375, // 6:15
      time100mSec: 14.0,
      shotDistM: 6.50,
      notes: 'Starting baseline profile (6:00–6:30 1600m, 13–15s 100m, 6–7m 7.50kg shot)'
    }
  ]
};

function timeStrToSeconds(str) {
  if (!str) return null;
  const clean = String(str).trim();
  if (clean.includes(':')) {
    const [m, s] = clean.split(':').map(Number);
    if (isNaN(m) || isNaN(s)) return null;
    return m * 60 + s;
  }
  const val = parseFloat(clean);
  return isNaN(val) ? null : val;
}

function secondsToMinSec(sec) {
  if (sec == null || isNaN(sec)) return '--:--';
  const m = Math.floor(sec / 60);
  const s = Math.round(sec % 60);
  return `${m}:${String(s).padStart(2, '0')}`;
}

// ============================================================================
// 5. CUSTOM RESPONSIVE SVG CHARTS (ZERO EXTERNAL CHART DEPENDENCIES)
// ============================================================================
function TrendLineChart({ title, subtitle, dataPoints, valueFormatter, lowerIsBetter = false, color = '#10b981', emptyMessage }) {
  if (!dataPoints || dataPoints.length === 0) {
    return (
      <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-4">
        <div className="mb-2">
          <h4 className="text-sm font-semibold text-slate-100">{title}</h4>
          <p className="text-xs text-slate-400">{subtitle}</p>
        </div>
        <div className="h-36 flex items-center justify-center border border-dashed border-slate-800 rounded-xl text-xs text-slate-500 text-center px-4">
          {emptyMessage || 'Log new assessment entries to visualize your progress trend.'}
        </div>
      </div>
    );
  }

  const width = 420;
  const height = 165;
  const padL = 44;
  const padR = 20;
  const padT = 22;
  const padB = 30;

  const vals = dataPoints.map(d => d.value);
  const minVal = Math.min(...vals);
  const maxVal = Math.max(...vals);
  const span = maxVal - minVal || 1;
  const yMin = minVal - span * 0.15;
  const yMax = maxVal + span * 0.15;

  const points = dataPoints.map((d, idx) => {
    const x = dataPoints.length === 1
      ? width / 2
      : padL + (idx / (dataPoints.length - 1)) * (width - padL - padR);
    const ratio = (d.value - yMin) / (yMax - yMin || 1);
    const y = height - padB - ratio * (height - padT - padB);
    return { ...d, x, y };
  });

  const polylineStr = points.map(p => `${p.x},${p.y}`).join(' ');

  return (
    <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-4">
      <div className="flex items-start justify-between mb-2">
        <div>
          <h4 className="text-sm font-semibold text-slate-100">{title}</h4>
          <p className="text-xs text-slate-400">{subtitle}</p>
        </div>
        <span className="text-[11px] px-2 py-0.5 rounded-full bg-slate-800 text-slate-300">
          {lowerIsBetter ? 'Lower = Faster' : 'Higher = Better'}
        </span>
      </div>
      <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-40 overflow-visible">
        {/* Horizontal grid lines */}
        {[0, 0.5, 1].map((t, i) => {
          const y = padT + t * (height - padT - padB);
          const v = yMax - t * (yMax - yMin);
          return (
            <g key={i}>
              <line x1={padL} y1={y} x2={width - padR} y2={y} stroke="#1e293b" strokeWidth="1" strokeDasharray="3 3" />
              <text x={padL - 6} y={y + 4} textAnchor="end" fill="#64748b" fontSize="10">
                {valueFormatter(v)}
              </text>
            </g>
          );
        })}

        {/* Line path */}
        {points.length > 1 && (
          <polyline
            fill="none"
            stroke={color}
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            points={polylineStr}
          />
        )}

        {/* Data points & labels */}
        {points.map((p, i) => (
          <g key={i}>
            <circle cx={p.x} cy={p.y} r="4.5" fill="#0f172a" stroke={color} strokeWidth="2.5" />
            <text x={p.x} y={p.y - 9} textAnchor="middle" fill="#f8fafc" fontSize="10" fontWeight="600">
              {valueFormatter(p.value)}
            </text>
            <text x={p.x} y={height - 8} textAnchor="middle" fill="#94a3b8" fontSize="9.5">
              {p.label}
            </text>
          </g>
        ))}
      </svg>
    </div>
  );
}

// ============================================================================
// 6. EXERCISE DETAIL MODAL (ALL 11 REQUIRED SECTIONS)
// ============================================================================
function ExerciseDetailModal({ exerciseId, customPrescription, onClose }) {
  const ex = EXERCISES[exerciseId];
  if (!ex) return null;

  const isShotPut = exerciseId.startsWith('P');
  const isSprint = exerciseId === 'R5' || exerciseId === 'R6';

  return (
    <div
      className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4"
      onClick={onClose}
    >
      <div
        className="bg-slate-900 border border-slate-700 w-full sm:max-w-2xl max-h-[90vh] rounded-t-3xl sm:rounded-2xl overflow-hidden flex flex-col shadow-2xl"
        onClick={e => e.stopPropagation()}
      >
        {/* Sticky Header */}
        <div className="px-5 py-4 bg-slate-950 border-b border-slate-800 flex items-center justify-between gap-3">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="px-2.5 py-0.5 text-xs font-bold rounded-md bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                {ex.id}
              </span>
              <span className="text-xs font-medium text-slate-400">{ex.category}</span>
            </div>
            <h3 className="text-lg sm:text-xl font-bold text-white">{ex.name}</h3>
          </div>
          <button
            onClick={onClose}
            className="p-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 transition"
            aria-label="Close exercise details"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable 11-Point Guide */}
        <div className="p-5 overflow-y-auto space-y-4 text-sm">
          {(isShotPut || isSprint) && (
            <div className="p-3.5 rounded-xl bg-amber-500/15 border border-amber-500/40 text-amber-200 flex gap-3">
              <AlertTriangle className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
              <div className="text-xs leading-relaxed">
                {isShotPut ? (
                  <>
                    <strong className="block text-amber-300 mb-0.5">7.50 kg Shot Put Safety & Coach Supervision:</strong>
                    Always check that the entire landing sector is clear before lifting the shot. Qualified coach supervision is strongly recommended to verify elbow-up, neck-tucked throwing mechanics and prevent shoulder/elbow strain.
                  </>
                ) : (
                  <>
                    <strong className="block text-amber-300 mb-0.5">Mud/Dirt Surface Sprint Caution:</strong>
                    Inspect the entire sprint lane for wet mud, loose gravel, or ruts before accelerating. Never perform maximal 90–95% sprints on slippery or uneven ground.
                  </>
                )}
              </div>
            </div>
          )}

          {/* 1 & 2. Purpose */}
          <div className="bg-slate-950/70 border border-slate-800 rounded-xl p-3.5">
            <div className="text-xs font-semibold uppercase tracking-wider text-emerald-400 mb-1">
              1–2. Purpose & Fitness Component
            </div>
            <p className="text-slate-200 leading-relaxed">{ex.purpose}</p>
          </div>

          {/* 3. Starting Position */}
          <div className="bg-slate-950/70 border border-slate-800 rounded-xl p-3.5">
            <div className="text-xs font-semibold uppercase tracking-wider text-sky-400 mb-1">
              3. Starting Position
            </div>
            <p className="text-slate-200 leading-relaxed">{ex.startingPosition}</p>
          </div>

          {/* 4. Step-by-step Procedure */}
          <div className="bg-slate-950/70 border border-slate-800 rounded-xl p-3.5">
            <div className="text-xs font-semibold uppercase tracking-wider text-indigo-400 mb-2">
              4. Step-by-Step Procedure
            </div>
            <ol className="space-y-2 list-decimal list-inside text-slate-200">
              {ex.steps.map((step, i) => (
                <li key={i} className="leading-relaxed">{step}</li>
              ))}
            </ol>
          </div>

          {/* 5 & 6. Posture & Breathing */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="bg-slate-950/70 border border-slate-800 rounded-xl p-3.5">
              <div className="text-xs font-semibold uppercase tracking-wider text-teal-400 mb-1">
                5. Correct Posture & Alignment
              </div>
              <p className="text-slate-200 text-xs leading-relaxed">{ex.posture}</p>
            </div>
            <div className="bg-slate-950/70 border border-slate-800 rounded-xl p-3.5">
              <div className="text-xs font-semibold uppercase tracking-wider text-cyan-400 mb-1">
                6. Breathing Instructions
              </div>
              <p className="text-slate-200 text-xs leading-relaxed">{ex.breathing}</p>
            </div>
          </div>

          {/* 7 & 8. Prescription & Rest */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="bg-emerald-950/30 border border-emerald-800/40 rounded-xl p-3.5">
              <div className="text-xs font-semibold uppercase tracking-wider text-emerald-400 mb-1">
                7. Sets / Reps / Distance
              </div>
              <p className="text-emerald-100 font-medium text-xs leading-relaxed">
                {customPrescription || ex.defaultPrescription}
              </p>
            </div>
            <div className="bg-slate-950/70 border border-slate-800 rounded-xl p-3.5">
              <div className="text-xs font-semibold uppercase tracking-wider text-amber-400 mb-1">
                8. Rest Period
              </div>
              <p className="text-slate-200 text-xs leading-relaxed">{ex.restPeriod}</p>
            </div>
          </div>

          {/* 9. Common Mistakes */}
          <div className="bg-slate-950/70 border border-slate-800 rounded-xl p-3.5">
            <div className="text-xs font-semibold uppercase tracking-wider text-rose-400 mb-1.5">
              9. Common Mistakes to Avoid
            </div>
            <ul className="space-y-1.5 list-disc list-inside text-slate-300 text-xs">
              {ex.commonMistakes.map((m, i) => (
                <li key={i}>{m}</li>
              ))}
            </ul>
          </div>

          {/* 10. Safety Precautions */}
          <div className="bg-rose-950/25 border border-rose-800/40 rounded-xl p-3.5">
            <div className="text-xs font-semibold uppercase tracking-wider text-rose-300 mb-1.5">
              10. Safety Precautions
            </div>
            <ul className="space-y-1.5 list-disc list-inside text-rose-100/90 text-xs">
              {ex.safetyPrecautions.map((s, i) => (
                <li key={i}>{s}</li>
              ))}
            </ul>
          </div>

          {/* 11. Easier Modification */}
          <div className="bg-slate-950/70 border border-slate-800 rounded-xl p-3.5">
            <div className="text-xs font-semibold uppercase tracking-wider text-purple-400 mb-1">
              11. Easier Modification
            </div>
            <p className="text-slate-200 text-xs leading-relaxed">{ex.modification}</p>
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 bg-slate-950 border-t border-slate-800">
          <button
            onClick={onClose}
            className="w-full py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-sm transition"
          >
            Got It — Back to Training
          </button>
        </div>
      </div>
    </div>
  );
}

// ============================================================================
// 7. MAIN APPLICATION COMPONENT
// ============================================================================
export default function App() {
  const [appState, setAppState] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        return {
          ...INITIAL_APP_STATE,
          ...parsed,
          profile: { ...DEFAULT_PROFILE, ...(parsed.profile || {}) }
        };
      }
    } catch (e) {
      console.error('Failed to load state:', e);
    }
    return INITIAL_APP_STATE;
  });

  const [activeTab, setActiveTab] = useState('dashboard');
  const [selectedWorkoutDay, setSelectedWorkoutDay] = useState(null); // null = follows active today day
  const [modalExercise, setModalExercise] = useState(null); // { id, prescription }
  const [libraryFilter, setLibraryFilter] = useState('All');
  const [librarySearch, setLibrarySearch] = useState('');
  const [calendarPhaseFilter, setCalendarPhaseFilter] = useState('All');
  const [toastMsg, setToastMsg] = useState(null);
  const [showResetConfirm, setShowResetConfirm] = useState(false);
  const [assessmentSplitMode, setAssessmentSplitMode] = useState(true);

  // Benchmark manual entry state
  const [newBench, setNewBench] = useState({
    label: '',
    day: '',
    time1600m: '',
    time100m: '',
    shotDist: '',
    notes: ''
  });

  // Persist to localStorage automatically
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(appState));
    } catch (e) {
      console.error('Failed to save state:', e);
    }
  }, [appState]);

  const showToast = (msg) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(null), 3200);
  };

  // Build full 60-day schedule
  const schedule = useMemo(() => {
    return build60DaySchedule(appState.profile.startDate || '2026-12-17');
  }, [appState.profile.startDate]);

  // Effective current date (real device date unless simulatedDate is set)
  const effectiveTodayISO = useMemo(() => {
    if (appState.simulatedDate) return appState.simulatedDate;
    return formatDateISO(new Date());
  }, [appState.simulatedDate]);

  // Calculate exact programme day status
  const dateStatus = useMemo(() => {
    const todayDt = parseISODate(effectiveTodayISO);
    const startDt = parseISODate(appState.profile.startDate);
    const endDt = parseISODate(appState.profile.endDate);

    const diffMs = todayDt.getTime() - startDt.getTime();
    const rawDayDiff = Math.floor(diffMs / (1000 * 60 * 60 * 24));
    const adjustedDayNum = rawDayDiff + 1 - (appState.scheduleOffsetDays || 0);

    if (todayDt < startDt) {
      const daysUntil = Math.ceil((startDt.getTime() - todayDt.getTime()) / (1000 * 60 * 60 * 24));
      return { status: 'BEFORE_START', daysUntil, activeDayNum: 1 };
    }
    if (todayDt > endDt && adjustedDayNum > 60) {
      return { status: 'COMPLETED', activeDayNum: 60 };
    }
    const clampedDay = Math.max(1, Math.min(60, adjustedDayNum));
    return { status: 'ACTIVE', activeDayNum: clampedDay };
  }, [effectiveTodayISO, appState.profile.startDate, appState.profile.endDate, appState.scheduleOffsetDays]);

  const activeWorkoutDayNum = selectedWorkoutDay || dateStatus.activeDayNum;
  const activeDayPlan = schedule[activeWorkoutDayNum - 1] || schedule[0];
  const todayPlan = schedule[dateStatus.activeDayNum - 1] || schedule[0];

  // Detect missed training days prior to today (when programme is active)
  const missedPriorDays = useMemo(() => {
    if (dateStatus.status !== 'ACTIVE' || dateStatus.activeDayNum <= 1) return [];
    const missed = [];
    for (let d = 1; d < dateStatus.activeDayNum; d++) {
      const plan = schedule[d - 1];
      if (!plan || plan.exercises.length === 0) continue; // skip rest days
      const log = appState.workoutLogs[d];
      const hasAnyProgress = log && Object.values(log.exercises || {}).some(e => e.status === 'completed' || e.status === 'modified' || e.status === 'skipped');
      if (!hasAnyProgress && !log?.acknowledgedMissed) {
        missed.push(plan);
      }
    }
    return missed;
  }, [dateStatus, schedule, appState.workoutLogs]);

  // Helper: get readiness for a date
  const todayReadiness = appState.readinessLogs[effectiveTodayISO] || {
    sleepQ: 4,
    energy: 4,
    soreness: 2,
    readiness: 4,
    symptoms: [],
    status: 'green',
    sleepHours: 7.5,
    waterLitres: 1.5,
    checkedIn: false
  };

  // Helper: get nutrition for today
  const todayNutrition = appState.nutritionLogs[effectiveTodayISO] || {
    checkedMeals: []
  };

  // Calculate daily workout completion %
  const getDayCompletion = (dayNum) => {
    const plan = schedule[dayNum - 1];
    if (!plan) return 0;
    if (plan.exercises.length === 0) {
      return appState.workoutLogs[dayNum]?.restCompleted ? 100 : 0;
    }
    const log = appState.workoutLogs[dayNum]?.exercises || {};
    let doneCount = 0;
    plan.exercises.forEach((_, idx) => {
      const st = log[idx]?.status;
      if (st === 'completed' || st === 'modified') doneCount += 1;
      else if (st === 'skipped') doneCount += 0.5;
    });
    return Math.round((doneCount / plan.exercises.length) * 100);
  };

  // Weekly and overall consistency stats
  const consistencyStats = useMemo(() => {
    let completedSessions = 0;
    let totalTrackableSoFar = 0;
    const limitDay = dateStatus.status === 'BEFORE_START' ? 0 : dateStatus.activeDayNum;

    for (let d = 1; d <= limitDay; d++) {
      const plan = schedule[d - 1];
      if (plan.exercises.length > 0) {
        totalTrackableSoFar++;
        if (getDayCompletion(d) >= 70) completedSessions++;
      }
    }

    const weeklyBreakdown = PHASES.map(p => {
      let total = 0;
      let done = 0;
      for (let d = p.startDay; d <= p.endDay; d++) {
        const plan = schedule[d - 1];
        if (plan.exercises.length > 0) {
          total++;
          if (getDayCompletion(d) >= 70) done++;
        }
      }
      return {
        label: `W${p.week}`,
        name: p.name,
        value: total > 0 ? Math.round((done / total) * 100) : 0,
        done,
        total
      };
    });

    return {
      completedSessions,
      totalTrackableSoFar,
      rate: totalTrackableSoFar > 0 ? Math.round((completedSessions / totalTrackableSoFar) * 100) : 0,
      weeklyBreakdown
    };
  }, [schedule, appState.workoutLogs, dateStatus]);

  // Update Readiness Check-in
  const saveReadinessCheckin = (updates) => {
    setAppState(prev => {
      const current = prev.readinessLogs[effectiveTodayISO] || {
        sleepQ: 4,
        energy: 4,
        soreness: 2,
        readiness: 4,
        symptoms: [],
        sleepHours: 7.5,
        waterLitres: 1.5
      };
      const merged = { ...current, ...updates };

      // Traffic light logic
      const redFlags = ['Sharp pain', 'Limping', 'Dizziness', 'Fever', 'Unusual breathlessness'];
      const hasRedFlag = (merged.symptoms || []).some(s => redFlags.includes(s));
      const hasSlipperyMud = (merged.symptoms || []).includes('Wet/slippery mud ground');

      let status = 'green';
      if (hasRedFlag || merged.readiness <= 2 || merged.sleepQ <= 1 || merged.soreness >= 5) {
        status = 'red';
      } else if (
        hasSlipperyMud ||
        merged.readiness === 3 ||
        merged.sleepQ <= 2 ||
        merged.energy <= 2 ||
        merged.soreness >= 4
      ) {
        status = 'yellow';
      }

      return {
        ...prev,
        readinessLogs: {
          ...prev.readinessLogs,
          [effectiveTodayISO]: { ...merged, status, checkedIn: true }
        }
      };
    });
  };

  // Log individual exercise progress
  const updateExerciseLog = (dayNum, exIdx, field, value) => {
    setAppState(prev => {
      const dayLog = prev.workoutLogs[dayNum] || { exercises: {} };
      const exLog = dayLog.exercises[exIdx] || { status: 'pending', actualSets: '', actualMetric: '', notes: '' };
      return {
        ...prev,
        workoutLogs: {
          ...prev.workoutLogs,
          [dayNum]: {
            ...dayLog,
            exercises: {
              ...dayLog.exercises,
              [exIdx]: {
                ...exLog,
                [field]: value
              }
            }
          }
        }
      };
    });
  };

  // Mark complete rest day acknowledged
  const toggleRestDayComplete = (dayNum) => {
    setAppState(prev => {
      const dayLog = prev.workoutLogs[dayNum] || { exercises: {} };
      return {
        ...prev,
        workoutLogs: {
          ...prev.workoutLogs,
          [dayNum]: {
            ...dayLog,
            restCompleted: !dayLog.restCompleted
          }
        }
      };
    });
    showToast('Rest & recovery day logged!');
  };

  // Safe Missed-Day Recovery Actions
  const handleMissedDayAction = (mode) => {
    if (mode === 'resume_safe') {
      // Acknowledge prior missed days and set today's workout to 70% safe volume cap
      setAppState(prev => {
        const updatedLogs = { ...prev.workoutLogs };
        missedPriorDays.forEach(p => {
          updatedLogs[p.day] = { ...(updatedLogs[p.day] || {}), acknowledgedMissed: true };
        });
        updatedLogs[dateStatus.activeDayNum] = {
          ...(updatedLogs[dateStatus.activeDayNum] || { exercises: {} }),
          adjustedMode: 'SAFE_70_PERCENT'
        };
        return { ...prev, workoutLogs: updatedLogs };
      });
      showToast('Safe Recovery Mode activated: Today capped at 70% volume, no max sprints/throws.');
    } else if (mode === 'shift_forward') {
      setAppState(prev => ({
        ...prev,
        scheduleOffsetDays: (prev.scheduleOffsetDays || 0) + 1
      }));
      showToast('Schedule shifted safely by +1 day so you never double up workouts.');
    }
  };

  // Toggle nutrition meal
  const toggleMeal = (mealId) => {
    setAppState(prev => {
      const cur = prev.nutritionLogs[effectiveTodayISO]?.checkedMeals || [];
      const exists = cur.includes(mealId);
      const nextMeals = exists ? cur.filter(id => id !== mealId) : [...cur, mealId];
      return {
        ...prev,
        nutritionLogs: {
          ...prev.nutritionLogs,
          [effectiveTodayISO]: { checkedMeals: nextMeals }
        }
      };
    });
  };

  // Consumed macros calculation
  const consumedMacros = useMemo(() => {
    return DAILY_MEAL_PLAN.reduce(
      (acc, meal) => {
        if (todayNutrition.checkedMeals.includes(meal.id)) {
          acc.calories += meal.calories;
          acc.protein += meal.protein;
          acc.carbs += meal.carbs;
          acc.fat += meal.fat;
        }
        return acc;
      },
      { calories: 0, protein: 0, carbs: 0, fat: 0 }
    );
  }, [todayNutrition]);

  // Add new performance benchmark
  const handleAddBenchmark = (e) => {
    e.preventDefault();
    const sec1600 = timeStrToSeconds(newBench.time1600m);
    const sec100 = timeStrToSeconds(newBench.time100m);
    const distShot = parseFloat(newBench.shotDist);

    if (!sec1600 && !sec100 && isNaN(distShot)) {
      showToast('Enter at least one performance result (1600m, 100m, or Shot Put).');
      return;
    }

    const dayVal = parseInt(newBench.day, 10) || dateStatus.activeDayNum;
    const entry = {
      id: `bench_${Date.now()}`,
      label: newBench.label.trim() || `Day ${dayVal} Check`,
      day: dayVal,
      date: effectiveTodayISO,
      time1600mSec: sec1600,
      time100mSec: sec100,
      shotDistM: isNaN(distShot) ? null : distShot,
      notes: newBench.notes.trim()
    };

    setAppState(prev => ({
      ...prev,
      benchmarks: [...prev.benchmarks, entry]
    }));

    setNewBench({ label: '', day: '', time1600m: '', time100m: '', shotDist: '', notes: '' });
    showToast('Performance record saved to Progress Tracker!');
  };

  // Export JSON
  const handleExportJSON = () => {
    const blob = new Blob([JSON.stringify(appState, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `police-bharti-tracker-${effectiveTodayISO}.json`;
    a.click();
    URL.revokeObjectURL(url);
    showToast('Training backup downloaded (JSON).');
  };

  // Import JSON
  const handleImportJSON = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      try {
        const imported = JSON.parse(ev.target.result);
        if (imported && imported.profile) {
          setAppState({ ...INITIAL_APP_STATE, ...imported });
          showToast('Training data restored successfully!');
        } else {
          showToast('Invalid backup file format.');
        }
      } catch {
        showToast('Could not parse JSON file.');
      }
    };
    reader.readAsText(file);
  };

  // Navigation items (all 8 sections)
  const NAV_ITEMS = [
    { id: 'dashboard', label: 'Dashboard', icon: Home },
    { id: 'workout', label: "Today's Workout", icon: Flame },
    { id: 'calendar', label: '60-Day Plan', icon: CalendarIcon },
    { id: 'library', label: 'Exercises', icon: BookOpen },
    { id: 'progress', label: 'Progress', icon: TrendingUp },
    { id: 'nutrition', label: 'Nutrition', icon: Utensils },
    { id: 'recovery', label: 'Recovery', icon: HeartPulse },
    { id: 'settings', label: 'Settings', icon: SettingsIcon }
  ];

  // Filtered Exercise Library
  const filteredExercises = useMemo(() => {
    return Object.values(EXERCISES).filter(ex => {
      const matchesCat = libraryFilter === 'All' || ex.category === libraryFilter;
      const q = librarySearch.toLowerCase();
      const matchesSearch =
        !q ||
        ex.name.toLowerCase().includes(q) ||
        ex.id.toLowerCase().includes(q) ||
        ex.purpose.toLowerCase().includes(q);
      return matchesCat && matchesSearch;
    });
  }, [libraryFilter, librarySearch]);

  // ============================================================================
  // RENDER VIEWS
  // ============================================================================
  return (
    <div className="min-h-screen bg-[#0B0F19] text-slate-100 pb-24 lg:pb-10 font-sans selection:bg-emerald-500/30">
      {/* Toast Notification */}
      {toastMsg && (
        <div className="fixed top-4 right-4 left-4 sm:left-auto sm:w-96 z-50 bg-slate-900 border border-emerald-500/50 text-emerald-200 px-4 py-3 rounded-xl shadow-2xl flex items-center gap-2.5 text-xs font-medium">
          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>{toastMsg}</span>
        </div>
      )}

      {/* Top Sticky Command Header */}
      <header className="sticky top-0 z-30 bg-[#0B0F19]/95 backdrop-blur-md border-b border-slate-800/90">
        <div className="max-w-6xl mx-auto px-4 py-3 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-700 flex items-center justify-center shadow-lg shadow-emerald-950/50">
              <Award className="w-5 h-5 text-white" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-sm sm:text-base font-bold tracking-tight text-white">
                  Police Bharti 60-Day Tracker
                </h1>
                <span className="hidden sm:inline-block px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider rounded bg-amber-500/15 text-amber-300 border border-amber-500/30">
                  Maharashtra Physical Prep
                </span>
              </div>
              <p className="text-xs text-slate-400">
                {formatDisplayDate(effectiveTodayISO)} •{' '}
                {dateStatus.status === 'BEFORE_START' ? (
                  <span className="text-amber-300 font-medium">Starts in {dateStatus.daysUntil} day(s)</span>
                ) : dateStatus.status === 'COMPLETED' ? (
                  <span className="text-emerald-400 font-medium">60-Day Cycle Complete</span>
                ) : (
                  <span className="text-emerald-400 font-semibold">
                    Day {dateStatus.activeDayNum} of 60 • Week {todayPlan.week} ({todayPlan.phase})
                  </span>
                )}
              </p>
            </div>
          </div>

          {/* Quick Day / Date Simulator Control */}
          <div className="flex items-center gap-2">
            <div className="flex items-center bg-slate-900 border border-slate-800 rounded-xl px-2.5 py-1.5 text-xs">
              <Eye className="w-3.5 h-3.5 text-slate-400 mr-1.5" />
              <select
                aria-label="Date Simulator"
                value={appState.simulatedDate || 'LIVE'}
                onChange={(e) => {
                  const val = e.target.value;
                  setSelectedWorkoutDay(null);
                  setAppState(prev => ({
                    ...prev,
                    simulatedDate: val === 'LIVE' ? null : val
                  }));
                }}
                className="bg-transparent text-slate-200 font-medium focus:outline-none cursor-pointer"
              >
                <option value="LIVE" className="bg-slate-900">Live Date ({formatDateISO(new Date())})</option>
                <option value="2026-12-17" className="bg-slate-900">Day 1 • Dec 17 (Foundation A)</option>
                <option value="2026-12-18" className="bg-slate-900">Day 2 • Dec 18 (400m Intervals)</option>
                <option value="2026-12-20" className="bg-slate-900">Day 4 • Dec 20 (100m + Shot Put)</option>
                <option value="2026-12-25" className="bg-slate-900">Day 9 • Dec 25 (Foundation B 600m)</option>
                <option value="2027-01-15" className="bg-slate-900">Day 30 • Jan 15 (Mid-Point Benchmark)</option>
                <option value="2027-02-11" className="bg-slate-900">Day 57 • Feb 11 (Taper Run)</option>
                <option value="2027-02-12" className="bg-slate-900">Day 58 • Feb 12 (Taper Shot Put)</option>
                <option value="2027-02-13" className="bg-slate-900">Day 59 • Feb 13 (Taper Recovery)</option>
                <option value="2027-02-14" className="bg-slate-900">Day 60 • Feb 14 (Final Bharti Test)</option>
              </select>
            </div>
          </div>
        </div>

        {/* Desktop Top Navigation Tabs */}
        <nav className="hidden lg:block border-t border-slate-800/70 bg-slate-950/60">
          <div className="max-w-6xl mx-auto px-4 flex items-center gap-1 overflow-x-auto">
            {NAV_ITEMS.map(item => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab(item.id)}
                  className={`flex items-center gap-2 px-4 py-3 text-xs font-semibold border-b-2 transition whitespace-nowrap ${
                    isActive
                      ? 'border-emerald-500 text-emerald-400 bg-emerald-500/5'
                      : 'border-transparent text-slate-400 hover:text-slate-200'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  {item.label}
                </button>
              );
            })}
          </div>
        </nav>
      </header>

      {/* MAIN CONTENT CONTAINER */}
      <main className="max-w-6xl mx-auto px-4 pt-5 space-y-5">

        {/* ====================================================================
            VIEW 1: AUTOMATIC TODAY'S DASHBOARD
        ==================================================================== */}
        {activeTab === 'dashboard' && (
          <div className="space-y-5">
            {/* Countdown Banner if before Dec 17, 2026 */}
            {dateStatus.status === 'BEFORE_START' && (
              <div className="bg-gradient-to-r from-amber-950/60 via-slate-900 to-slate-900 border border-amber-500/40 rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="space-y-1">
                  <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-amber-500/20 text-amber-300 text-xs font-semibold">
                    <Clock className="w-3.5 h-3.5" />
                    Programme Starts 17 December 2026 ({dateStatus.daysUntil} Day{dateStatus.daysUntil > 1 ? 's' : ''} Away)
                  </div>
                  <h2 className="text-base sm:text-lg font-bold text-white">
                    Prepare Your Ground Gear & Baseline Measurements
                  </h2>
                  <p className="text-xs text-slate-300 max-w-2xl leading-relaxed">
                    Below is your Day 1 Foundation A preview so you can inspect every exercise and meal ahead of launch. You can also test any day using the Date Simulator in the top bar.
                  </p>
                </div>
                <button
                  onClick={() => {
                    setAppState(prev => ({ ...prev, simulatedDate: appState.profile.startDate }));
                    showToast('Switched preview to Day 1 (17 Dec 2026)');
                  }}
                  className="px-4 py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs shrink-0 transition"
                >
                  Simulate Day 1 Live
                </button>
              </div>
            )}

            {/* Missed-Day Safe Recovery Banner */}
            {missedPriorDays.length > 0 && (
              <div className="bg-rose-950/35 border border-rose-500/40 rounded-2xl p-4 sm:p-5 space-y-3">
                <div className="flex items-start gap-3">
                  <ShieldAlert className="w-5 h-5 text-rose-400 shrink-0 mt-0.5" />
                  <div>
                    <h3 className="text-sm font-bold text-rose-200">
                      Missed Workout Recovery Guard ({missedPriorDays.length} prior session{missedPriorDays.length > 1 ? 's' : ''} unlogged)
                    </h3>
                    <p className="text-xs text-rose-200/80 mt-0.5 leading-relaxed">
                      Never double up missed workouts or jump straight into high-volume intervals/throws after time off. Choose a safe adjustment:
                    </p>
                  </div>
                </div>
                <div className="flex flex-wrap gap-2.5">
                  <button
                    onClick={() => handleMissedDayAction('resume_safe')}
                    className="px-3.5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold transition"
                  >
                    A) Resume Safely Today (70% Volume Cap, No Max Sprints)
                  </button>
                  <button
                    onClick={() => handleMissedDayAction('shift_forward')}
                    className="px-3.5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 text-xs font-semibold transition"
                  >
                    B) Shift Schedule +1 Day Forward
                  </button>
                </div>
              </div>
            )}

            {/* Hero Today's Workout Card */}
            <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-xl">
              <div className="p-5 sm:p-6 bg-gradient-to-br from-slate-900 via-slate-900 to-emerald-950/30 border-b border-slate-800">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="px-3 py-1 rounded-lg bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-xs font-bold">
                      DAY {todayPlan.day} OF 60
                    </span>
                    <span className="px-3 py-1 rounded-lg bg-slate-800 text-slate-200 text-xs font-semibold">
                      Week {todayPlan.week} • {todayPlan.phase}
                    </span>
                    <span className="px-2.5 py-1 rounded-lg bg-sky-500/15 text-sky-300 text-xs font-medium">
                      {todayPlan.slotLabel}
                    </span>
                  </div>
                  <div className="flex items-center gap-3 text-xs text-slate-300">
                    <span className="inline-flex items-center gap-1 bg-slate-800/90 px-2.5 py-1 rounded-lg">
                      <Flame className="w-3.5 h-3.5 text-amber-400" />
                      RPE {todayPlan.rpe}/10
                    </span>
                    <span className="inline-flex items-center gap-1 bg-slate-800/90 px-2.5 py-1 rounded-lg">
                      <Clock className="w-3.5 h-3.5 text-emerald-400" />
                      {todayPlan.duration}
                    </span>
                  </div>
                </div>

                <h2 className="text-xl sm:text-2xl font-bold text-white mb-1.5">{todayPlan.title}</h2>
                <p className="text-xs text-slate-400 mb-4">{todayPlan.phaseFocus}</p>

                {/* Readiness Traffic-Light Quick Strip */}
                <div className="flex flex-wrap items-center justify-between gap-3 p-3.5 rounded-xl bg-slate-950/80 border border-slate-800 mb-4">
                  <div className="flex items-center gap-3">
                    <span
                      className={`w-3.5 h-3.5 rounded-full shrink-0 ${
                        todayReadiness.status === 'green'
                          ? 'bg-emerald-500 shadow-[0_0_10px_#10b981]'
                          : todayReadiness.status === 'yellow'
                          ? 'bg-amber-400 shadow-[0_0_10px_#f59e0b]'
                          : 'bg-rose-500 shadow-[0_0_10px_#f43f5e]'
                      }`}
                    />
                    <div className="text-xs">
                      <span className="font-semibold text-slate-200">
                        Readiness Status:{' '}
                        <span className="uppercase">
                          {todayReadiness.status === 'green'
                            ? 'GREEN — Ready for Full Session'
                            : todayReadiness.status === 'yellow'
                            ? 'YELLOW — Scale Volume 30–50%'
                            : 'RED — Rest / Medical Caution'}
                        </span>
                      </span>
                      <p className="text-slate-400 text-[11px]">
                        {todayReadiness.checkedIn
                          ? `Logged today (Sleep ${todayReadiness.sleepHours}h, Water ${todayReadiness.waterLitres}L)`
                          : 'Complete your 30-second readiness check before starting ground training.'}
                      </p>
                    </div>
                  </div>
                  <button
                    onClick={() => setActiveTab('recovery')}
                    className="px-3 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-slate-200 transition"
                  >
                    {todayReadiness.checkedIn ? 'Update Check-in' : 'Rate Readiness'}
                  </button>
                </div>

                {/* Primary CTA */}
                <div className="flex flex-col sm:flex-row gap-3">
                  <button
                    onClick={() => {
                      setSelectedWorkoutDay(todayPlan.day);
                      setActiveTab('workout');
                    }}
                    className="flex-1 py-3.5 px-5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm flex items-center justify-center gap-2 shadow-lg shadow-emerald-950/50 transition"
                  >
                    <Play className="w-4 h-4 fill-current" />
                    Start Today&apos;s Workout ({getDayCompletion(todayPlan.day)}% Complete)
                  </button>
                  <button
                    onClick={() => setActiveTab('calendar')}
                    className="py-3.5 px-4 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold text-xs flex items-center justify-center gap-2 transition"
                  >
                    <CalendarIcon className="w-4 h-4" />
                    Full 60-Day Schedule
                  </button>
                </div>
              </div>

              {/* Warmup, Prescribed Exercises & Cooldown Summary */}
              <div className="p-5 grid grid-cols-1 lg:grid-cols-3 gap-4">
                {/* Warm-up & Cooldown Column */}
                <div className="space-y-3">
                  <div className="bg-slate-950/70 border border-slate-800 rounded-xl p-3.5">
                    <h3 className="text-xs font-bold uppercase tracking-wider text-amber-400 mb-2">
                      Mandatory Warm-Up (10–12 min)
                    </h3>
                    <ul className="space-y-1.5 text-xs text-slate-300">
                      {todayPlan.warmup.map((w, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <span className="text-amber-400">•</span>
                          <span>{w}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="bg-slate-950/70 border border-slate-800 rounded-xl p-3.5">
                    <h3 className="text-xs font-bold uppercase tracking-wider text-sky-400 mb-2">
                      Cooldown & Recovery (5–8 min)
                    </h3>
                    <ul className="space-y-1.5 text-xs text-slate-300">
                      {todayPlan.cooldown.map((c, i) => (
                        <li key={i} className="flex items-start gap-2">
                          <span className="text-sky-400">•</span>
                          <span>{c}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Today's Exercises List (Clickable to open 11-point Modal) */}
                <div className="lg:col-span-2 bg-slate-950/70 border border-slate-800 rounded-xl p-4">
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="text-xs font-bold uppercase tracking-wider text-emerald-400">
                      Today&apos;s Prescribed Exercises (Tap Any for Technique Guide)
                    </h3>
                    <span className="text-[11px] text-slate-400">
                      {todayPlan.exercises.length} drills
                    </span>
                  </div>

                  {todayPlan.exercises.length === 0 ? (
                    <div className="p-6 rounded-xl bg-slate-900/80 border border-slate-800 text-center space-y-2">
                      <Moon className="w-7 h-7 text-indigo-400 mx-auto" />
                      <h4 className="text-sm font-bold text-white">Complete Rest & Tissue Repair Day</h4>
                      <p className="text-xs text-slate-400 max-w-md mx-auto">
                        No running or throwing today. Focus on 3.0–3.5L water intake, full protein meals, and 8+ hours of quality sleep.
                      </p>
                    </div>
                  ) : (
                    <div className="space-y-2.5">
                      {todayPlan.exercises.map((item, idx) => {
                        const ex = EXERCISES[item.exId];
                        const status = appState.workoutLogs[todayPlan.day]?.exercises?.[idx]?.status;
                        return (
                          <button
                            key={idx}
                            onClick={() => setModalExercise({ id: item.exId, prescription: item.prescription })}
                            className="w-full text-left p-3 rounded-xl bg-slate-900 hover:bg-slate-800/90 border border-slate-800 hover:border-emerald-500/40 transition flex items-center justify-between gap-3 group"
                          >
                            <div className="flex items-start gap-3">
                              <span className="px-2 py-1 rounded-md bg-slate-800 text-emerald-300 font-bold text-xs shrink-0 mt-0.5">
                                {ex.id}
                              </span>
                              <div>
                                <div className="flex items-center gap-2">
                                  <span className="font-semibold text-sm text-white group-hover:text-emerald-300 transition">
                                    {ex.name}
                                  </span>
                                  {status === 'completed' && (
                                    <span className="px-1.5 py-0.5 text-[10px] rounded bg-emerald-500/20 text-emerald-300 font-semibold">
                                      Done
                                    </span>
                                  )}
                                </div>
                                <p className="text-xs text-slate-300 mt-0.5">{item.prescription}</p>
                                <p className="text-[11px] text-slate-400 mt-0.5">Rest: {item.rest}</p>
                              </div>
                            </div>
                            <span className="text-xs text-slate-400 group-hover:text-emerald-400 flex items-center gap-1 shrink-0">
                              Guide <ChevronRight className="w-4 h-4" />
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  )}

                  {/* Mud-ground safety footer note */}
                  <div className="mt-3 p-2.5 rounded-lg bg-amber-500/10 border border-amber-500/25 text-[11px] text-amber-200/90 flex items-center gap-2">
                    <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0" />
                    <span>{todayPlan.mudWarning}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom 3 Summary Cards: Nutrition, Baselines, Consistency */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {/* Today's Nutrition & Hydration */}
              <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 flex flex-col justify-between space-y-3">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-bold uppercase tracking-wider text-emerald-400 flex items-center gap-1.5">
                      <Utensils className="w-3.5 h-3.5" /> Today&apos;s Nutrition & Water
                    </span>
                    <button
                      onClick={() => setActiveTab('nutrition')}
                      className="text-xs text-emerald-400 hover:underline font-medium"
                    >
                      Meal Plan →
                    </button>
                  </div>
                  <div className="grid grid-cols-2 gap-2 text-xs">
                    <div className="p-2.5 rounded-xl bg-slate-950 border border-slate-800">
                      <div className="text-slate-400 text-[11px]">Calories</div>
                      <div className="font-bold text-white text-sm mt-0.5">
                        {consumedMacros.calories} <span className="text-slate-500 font-normal">/ 2600</span>
                      </div>
                    </div>
                    <div className="p-2.5 rounded-xl bg-slate-950 border border-slate-800">
                      <div className="text-slate-400 text-[11px]">Protein</div>
                      <div className="font-bold text-emerald-400 text-sm mt-0.5">
                        {consumedMacros.protein}g <span className="text-slate-500 font-normal">/ 115g</span>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="flex items-center justify-between pt-2 border-t border-slate-800 text-xs">
                  <span className="text-slate-300 flex items-center gap-1.5">
                    <Droplets className="w-4 h-4 text-sky-400" />
                    Water: <strong>{todayReadiness.waterLitres}L</strong> / 3.5L
                  </span>
                  <button
                    onClick={() => saveReadinessCheckin({ waterLitres: Math.min(5, +(todayReadiness.waterLitres + 0.5).toFixed(1)) })}
                    className="px-2.5 py-1.5 rounded-lg bg-sky-500/20 hover:bg-sky-500/30 text-sky-300 font-semibold transition"
                  >
                    +500 ml
                  </button>
                </div>
              </div>

              {/* Bharti Event Benchmarks */}
              <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 flex flex-col justify-between space-y-3">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-bold uppercase tracking-wider text-amber-400 flex items-center gap-1.5">
                      <Target className="w-3.5 h-3.5" /> Bharti Event Targets
                    </span>
                    <button
                      onClick={() => setActiveTab('progress')}
                      className="text-xs text-amber-400 hover:underline font-medium"
                    >
                      Log Test →
                    </button>
                  </div>
                  <div className="space-y-1.5 text-xs">
                    <div className="flex justify-between p-2 rounded-lg bg-slate-950 border border-slate-800">
                      <span className="text-slate-400">1600m Run</span>
                      <span className="text-white font-semibold">
                        Base {appState.profile.baseline1600m} → Goal &lt;{appState.profile.target1600m}
                      </span>
                    </div>
                    <div className="flex justify-between p-2 rounded-lg bg-slate-950 border border-slate-800">
                      <span className="text-slate-400">100m Sprint</span>
                      <span className="text-white font-semibold">
                        Base {appState.profile.baseline100m}s → Goal &lt;{appState.profile.target100m}s
                      </span>
                    </div>
                    <div className="flex justify-between p-2 rounded-lg bg-slate-950 border border-slate-800">
                      <span className="text-slate-400">Shot Put (7.50kg)</span>
                      <span className="text-white font-semibold">
                        Base {appState.profile.baselineShot}m → Goal {appState.profile.targetShot}m+
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Programme Consistency */}
              <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 flex flex-col justify-between space-y-3">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-bold uppercase tracking-wider text-indigo-400 flex items-center gap-1.5">
                      <Activity className="w-3.5 h-3.5" /> Training Consistency
                    </span>
                    <span className="text-xs font-bold text-white">{consistencyStats.rate}%</span>
                  </div>
                  <div className="w-full h-2.5 bg-slate-950 rounded-full overflow-hidden border border-slate-800 mb-2">
                    <div
                      className="h-full bg-gradient-to-r from-emerald-500 to-teal-400 transition-all"
                      style={{ width: `${consistencyStats.rate}%` }}
                    />
                  </div>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    {consistencyStats.completedSessions} of {consistencyStats.totalTrackableSoFar} scheduled sessions completed up to Day {dateStatus.activeDayNum}.
                  </p>
                </div>
                <div className="text-[11px] text-slate-400 pt-2 border-t border-slate-800">
                  Surface: <strong className="text-slate-200">{appState.profile.surface}</strong> • 5–6 days/wk
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ====================================================================
            VIEW 2: TODAY'S WORKOUT & INTERACTIVE SESSION LOGGER
        ==================================================================== */}
        {activeTab === 'workout' && (
          <div className="space-y-5">
            {/* Day Selector Header */}
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className="px-2.5 py-0.5 rounded bg-emerald-500/20 text-emerald-300 text-xs font-bold">
                    Day {activeDayPlan.day} / 60
                  </span>
                  <span className="text-xs text-slate-400">{formatDisplayDate(activeDayPlan.dateISO)}</span>
                  <span className="text-xs text-amber-300 font-medium">• {activeDayPlan.phase}</span>
                </div>
                <h2 className="text-lg sm:text-xl font-bold text-white">{activeDayPlan.title}</h2>
                <p className="text-xs text-slate-400 mt-0.5">
                  Target Intensity: <strong className="text-slate-200">RPE {activeDayPlan.rpe}/10</strong> • Est. Duration: <strong className="text-slate-200">{activeDayPlan.duration}</strong>
                </p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  disabled={activeDayPlan.day <= 1}
                  onClick={() => setSelectedWorkoutDay(Math.max(1, activeDayPlan.day - 1))}
                  className="p-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 disabled:opacity-40 text-slate-200"
                  aria-label="Previous day"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setSelectedWorkoutDay(null)}
                  className="px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-emerald-300"
                >
                  Jump to Today (Day {dateStatus.activeDayNum})
                </button>
                <button
                  disabled={activeDayPlan.day >= 60}
                  onClick={() => setSelectedWorkoutDay(Math.min(60, activeDayPlan.day + 1))}
                  className="p-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 disabled:opacity-40 text-slate-200"
                  aria-label="Next day"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Readiness Gate Warning if Yellow or Red */}
            {todayReadiness.status !== 'green' && (
              <div
                className={`p-4 rounded-2xl border flex items-start gap-3 ${
                  todayReadiness.status === 'red'
                    ? 'bg-rose-950/40 border-rose-500/50 text-rose-200'
                    : 'bg-amber-950/40 border-amber-500/50 text-amber-200'
                }`}
              >
                <AlertOctagon className="w-5 h-5 shrink-0 mt-0.5" />
                <div className="text-xs leading-relaxed">
                  {todayReadiness.status === 'red' ? (
                    <>
                      <strong className="block text-sm text-rose-300 mb-0.5">
                        RED READINESS ALERT — Do Not Train Through Pain or Illness
                      </strong>
                      Your check-in indicates high fatigue, soreness, or red-flag symptoms. Rest today and consult a doctor if pain, fever, limping, or dizziness persists.
                    </>
                  ) : (
                    <>
                      <strong className="block text-sm text-amber-300 mb-0.5">
                        YELLOW READINESS ADJUSTMENT — Reduce Volume by 30–50%
                      </strong>
                      Cut interval/strength sets by 30–50% today and avoid maximum 100m sprints or heavy 7.50 kg throws (especially if mud ground is wet/slippery).
                    </>
                  )}
                </div>
              </div>
            )}

            {/* Day 60 Split-Session Advisory */}
            {activeDayPlan.day === 60 && (
              <div className="bg-indigo-950/40 border border-indigo-500/40 rounded-2xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="text-xs text-indigo-200 leading-relaxed">
                  <strong className="block text-sm text-white mb-0.5">
                    Smart Final Assessment Scheduling (Prevent Fatigue Interference)
                  </strong>
                  {assessmentSplitMode
                    ? 'Split-Session Mode ON: Test 100m Sprint & 7.50 kg Shot Put in the Morning session, and 1600m Run in the Evening session (or after 45–60 min recovery).'
                    : 'Single-Session Mode: Always run 100m Sprint first while fresh, Shot Put second, and 1600m Run last with full rest between events.'}
                </div>
                <button
                  onClick={() => setAssessmentSplitMode(!assessmentSplitMode)}
                  className="px-3.5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold shrink-0"
                >
                  {assessmentSplitMode ? 'Switch to Single Session' : 'Use Split Morning/Evening'}
                </button>
              </div>
            )}

            {/* Daily Completion Progress Bar */}
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4">
              <div className="flex items-center justify-between text-xs mb-2">
                <span className="font-semibold text-slate-300">Session Completion</span>
                <span className="font-bold text-emerald-400">{getDayCompletion(activeDayPlan.day)}%</span>
              </div>
              <div className="w-full h-3 bg-slate-950 rounded-full overflow-hidden border border-slate-800">
                <div
                  className="h-full bg-emerald-500 transition-all duration-300"
                  style={{ width: `${getDayCompletion(activeDayPlan.day)}%` }}
                />
              </div>
            </div>

            {/* Warmup & Cooldown Instructions */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4">
                <h3 className="text-xs font-bold uppercase tracking-wider text-amber-400 mb-2">
                  Step 1: Warm-Up Protocol
                </h3>
                <ul className="space-y-1.5 text-xs text-slate-300">
                  {activeDayPlan.warmup.map((w, i) => (
                    <li key={i}>• {w}</li>
                  ))}
                </ul>
              </div>
              <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4">
                <h3 className="text-xs font-bold uppercase tracking-wider text-sky-400 mb-2">
                  Step 3: Cooldown Protocol
                </h3>
                <ul className="space-y-1.5 text-xs text-slate-300">
                  {activeDayPlan.cooldown.map((c, i) => (
                    <li key={i}>• {c}</li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Main Interactive Exercise Cards */}
            {activeDayPlan.exercises.length === 0 ? (
              <div className="bg-slate-900 border border-slate-800 rounded-2xl p-8 text-center space-y-3">
                <Moon className="w-10 h-10 text-indigo-400 mx-auto" />
                <h3 className="text-lg font-bold text-white">Complete Rest Day</h3>
                <p className="text-xs text-slate-400 max-w-md mx-auto leading-relaxed">
                  {activeDayPlan.mudWarning}
                </p>
                <button
                  onClick={() => toggleRestDayComplete(activeDayPlan.day)}
                  className={`px-5 py-3 rounded-xl font-bold text-xs transition ${
                    appState.workoutLogs[activeDayPlan.day]?.restCompleted
                      ? 'bg-emerald-600 text-white'
                      : 'bg-slate-800 hover:bg-slate-700 text-slate-200'
                  }`}
                >
                  {appState.workoutLogs[activeDayPlan.day]?.restCompleted
                    ? '✓ Rest & Recovery Logged'
                    : 'Mark Rest Day Completed'}
                </button>
              </div>
            ) : (
              <div className="space-y-4">
                {activeDayPlan.exercises.map((item, idx) => {
                  const ex = EXERCISES[item.exId];
                  const log = appState.workoutLogs[activeDayPlan.day]?.exercises?.[idx] || {
                    status: 'pending',
                    actualSets: '',
                    actualMetric: '',
                    notes: ''
                  };

                  return (
                    <div
                      key={idx}
                      className={`bg-slate-900 border rounded-2xl p-4 sm:p-5 transition ${
                        log.status === 'completed'
                          ? 'border-emerald-500/50'
                          : log.status === 'modified'
                          ? 'border-amber-500/50'
                          : log.status === 'skipped'
                          ? 'border-rose-500/40 opacity-75'
                          : 'border-slate-800'
                      }`}
                    >
                      <div className="flex flex-wrap items-start justify-between gap-3 mb-3">
                        <div>
                          <div className="flex items-center gap-2 mb-1">
                            <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 text-xs font-bold">
                              {ex.id}
                            </span>
                            <span className="text-xs text-slate-400">{ex.category}</span>
                          </div>
                          <h4 className="text-base font-bold text-white">{ex.name}</h4>
                          <p className="text-xs text-emerald-300 font-medium mt-1">
                            Target: {item.prescription}
                          </p>
                          <p className="text-xs text-slate-400 mt-0.5">Rest: {item.rest}</p>
                        </div>

                        <button
                          onClick={() => setModalExercise({ id: item.exId, prescription: item.prescription })}
                          className="px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-sky-300 text-xs font-semibold flex items-center gap-1.5 transition"
                        >
                          <Info className="w-4 h-4" />
                          How to Perform
                        </button>
                      </div>

                      {/* Status Action Buttons */}
                      <div className="grid grid-cols-3 gap-2 mb-3">
                        <button
                          onClick={() => updateExerciseLog(activeDayPlan.day, idx, 'status', 'completed')}
                          className={`py-2.5 px-3 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 border transition ${
                            log.status === 'completed'
                              ? 'bg-emerald-600 border-emerald-500 text-white'
                              : 'bg-slate-950 border-slate-800 text-slate-300 hover:border-slate-700'
                          }`}
                        >
                          <Check className="w-4 h-4" /> Completed
                        </button>
                        <button
                          onClick={() => updateExerciseLog(activeDayPlan.day, idx, 'status', 'modified')}
                          className={`py-2.5 px-3 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 border transition ${
                            log.status === 'modified'
                              ? 'bg-amber-600 border-amber-500 text-white'
                              : 'bg-slate-950 border-slate-800 text-slate-300 hover:border-slate-700'
                          }`}
                        >
                          <Sliders className="w-4 h-4" /> Modified
                        </button>
                        <button
                          onClick={() => updateExerciseLog(activeDayPlan.day, idx, 'status', 'skipped')}
                          className={`py-2.5 px-3 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 border transition ${
                            log.status === 'skipped'
                              ? 'bg-rose-600 border-rose-500 text-white'
                              : 'bg-slate-950 border-slate-800 text-slate-300 hover:border-slate-700'
                          }`}
                        >
                          <X className="w-4 h-4" /> Skipped
                        </button>
                      </div>

                      {/* Actual Performance Inputs */}
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                        <input
                          type="text"
                          placeholder="Actual sets / reps (e.g., 3x12)"
                          value={log.actualSets || ''}
                          onChange={(e) => updateExerciseLog(activeDayPlan.day, idx, 'actualSets', e.target.value)}
                          className="bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500"
                        />
                        <input
                          type="text"
                          placeholder={
                            item.targetMetric === 'distance'
                              ? 'Shot distance (e.g., 6.85m)'
                              : item.targetMetric === 'time'
                              ? 'Timing (e.g., 1:26 / 6:02)'
                              : 'Distance / pace notes'
                          }
                          value={log.actualMetric || ''}
                          onChange={(e) => updateExerciseLog(activeDayPlan.day, idx, 'actualMetric', e.target.value)}
                          className="bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500"
                        />
                        <input
                          type="text"
                          placeholder="Ground / form notes..."
                          value={log.notes || ''}
                          onChange={(e) => updateExerciseLog(activeDayPlan.day, idx, 'notes', e.target.value)}
                          className="bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500"
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {/* ====================================================================
            VIEW 3: COMPLETE 60-DAY CALENDAR & PHASE SCHEDULE
        ==================================================================== */}
        {activeTab === 'calendar' && (
          <div className="space-y-5">
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 sm:p-5 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h2 className="text-lg font-bold text-white">Complete 60-Day Training Calendar</h2>
                  <p className="text-xs text-slate-400">
                    17 December 2026 – 14 February 2027 • Alternating Week A / Week B + Taper
                  </p>
                </div>
                <select
                  value={calendarPhaseFilter}
                  onChange={(e) => setCalendarPhaseFilter(e.target.value)}
                  className="bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-200"
                >
                  <option value="All">All 9 Phases (Days 1–60)</option>
                  {PHASES.map(p => (
                    <option key={p.week} value={p.name}>
                      Week {p.week}: {p.name} (Days {p.startDay}–{p.endDay})
                    </option>
                  ))}
                </select>
              </div>

              {/* Phase Legend */}
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2 pt-2">
                {PHASES.map(p => (
                  <button
                    key={p.week}
                    onClick={() => setCalendarPhaseFilter(calendarPhaseFilter === p.name ? 'All' : p.name)}
                    className={`p-2 rounded-xl border text-left transition ${
                      calendarPhaseFilter === p.name
                        ? 'bg-emerald-500/20 border-emerald-500/50 text-emerald-200'
                        : 'bg-slate-950/80 border-slate-800 text-slate-300 hover:border-slate-700'
                    }`}
                  >
                    <div className="text-[10px] font-bold uppercase text-emerald-400">
                      {p.week <= 8 ? `Week ${p.week}` : 'Days 57–60'}
                    </div>
                    <div className="text-xs font-semibold truncate">{p.name}</div>
                    <div className="text-[10px] text-slate-400">Days {p.startDay}–{p.endDay}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* Day Cards Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
              {schedule
                .filter(d => calendarPhaseFilter === 'All' || d.phase === calendarPhaseFilter)
                .map(dayPlan => {
                  const pct = getDayCompletion(dayPlan.day);
                  const isToday = dayPlan.day === dateStatus.activeDayNum;
                  return (
                    <div
                      key={dayPlan.day}
                      className={`bg-slate-900 border rounded-2xl p-4 flex flex-col justify-between transition ${
                        isToday
                          ? 'border-emerald-500 ring-1 ring-emerald-500/40'
                          : pct === 100
                          ? 'border-emerald-800/60'
                          : 'border-slate-800'
                      }`}
                    >
                      <div>
                        <div className="flex items-center justify-between gap-2 mb-1.5">
                          <span className="px-2 py-0.5 rounded bg-slate-800 text-emerald-300 text-xs font-bold">
                            Day {dayPlan.day}
                          </span>
                          <span className="text-[11px] text-slate-400">{formatDisplayDate(dayPlan.dateISO)}</span>
                        </div>

                        <div className="flex items-center gap-1.5 mb-2">
                          <span className="text-[11px] font-semibold text-amber-300">{dayPlan.phase}</span>
                          <span className="text-[11px] text-slate-500">• RPE {dayPlan.rpe}</span>
                          {isToday && (
                            <span className="px-1.5 py-0.5 rounded bg-emerald-500 text-slate-950 text-[10px] font-bold">
                              TODAY
                            </span>
                          )}
                        </div>

                        <h3 className="text-sm font-bold text-white mb-2 leading-snug">{dayPlan.title}</h3>

                        {/* Exercise ID chips */}
                        {dayPlan.exercises.length > 0 ? (
                          <div className="flex flex-wrap gap-1.5 mb-3">
                            {dayPlan.exercises.map((exItem, i) => (
                              <button
                                key={i}
                                onClick={() => setModalExercise({ id: exItem.exId, prescription: exItem.prescription })}
                                className="px-2 py-0.5 rounded bg-slate-950 hover:bg-slate-800 border border-slate-800 text-[11px] text-slate-300"
                              >
                                {exItem.exId}: {EXERCISES[exItem.exId].name.split(' ')[0]}
                              </button>
                            ))}
                          </div>
                        ) : (
                          <p className="text-xs text-slate-400 mb-3">Complete Rest & Recovery</p>
                        )}
                      </div>

                      <div className="pt-2.5 border-t border-slate-800 flex items-center justify-between">
                        <span className="text-[11px] text-slate-400">
                          Status: <strong className={pct === 100 ? 'text-emerald-400' : 'text-slate-200'}>{pct}%</strong>
                        </span>
                        <button
                          onClick={() => {
                            setSelectedWorkoutDay(dayPlan.day);
                            setActiveTab('workout');
                          }}
                          className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-emerald-600 text-xs font-semibold text-white transition"
                        >
                          Open Workout
                        </button>
                      </div>
                    </div>
                  );
                })}
            </div>
          </div>
        )}

        {/* ====================================================================
            VIEW 4: INTERACTIVE EXERCISE LIBRARY (ALL 24 EXERCISES)
        ==================================================================== */}
        {activeTab === 'library' && (
          <div className="space-y-5">
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 sm:p-5 space-y-4">
              <div>
                <h2 className="text-lg font-bold text-white">Bharti Exercise & Technique Library</h2>
                <p className="text-xs text-slate-400">
                  Tap any exercise card to view its 11-point step-by-step guide, posture cues, breathing, safety precautions, and modifications.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-3">
                <div className="relative flex-1">
                  <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
                  <input
                    type="text"
                    placeholder="Search exercise name, ID (e.g., R2, P3, S1), or muscle..."
                    value={librarySearch}
                    onChange={(e) => setLibrarySearch(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-10 pr-4 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500"
                  />
                </div>
                <div className="flex gap-1.5 overflow-x-auto pb-1">
                  {['All', 'Warm-up & Mobility', 'Strength & Core', 'Running', 'Shot Put (7.50 kg)'].map(cat => (
                    <button
                      key={cat}
                      onClick={() => setLibraryFilter(cat)}
                      className={`px-3 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition ${
                        libraryFilter === cat
                          ? 'bg-emerald-600 text-white'
                          : 'bg-slate-950 text-slate-300 border border-slate-800 hover:border-slate-700'
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredExercises.map(ex => (
                <button
                  key={ex.id}
                  onClick={() => setModalExercise({ id: ex.id })}
                  className="text-left bg-slate-900 hover:bg-slate-800/90 border border-slate-800 hover:border-emerald-500/40 rounded-2xl p-4 flex flex-col justify-between transition group"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <span className="px-2.5 py-0.5 rounded bg-emerald-500/20 text-emerald-300 text-xs font-bold">
                        {ex.id}
                      </span>
                      <span className="text-[11px] text-slate-400">{ex.category}</span>
                    </div>
                    <h3 className="text-base font-bold text-white group-hover:text-emerald-300 transition mb-1.5">
                      {ex.name}
                    </h3>
                    <p className="text-xs text-slate-400 line-clamp-2 leading-relaxed mb-3">
                      {ex.purpose}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-slate-800 flex items-center justify-between text-xs">
                    <span className="text-slate-300 truncate max-w-[70%]">{ex.defaultPrescription}</span>
                    <span className="text-emerald-400 font-semibold flex items-center gap-0.5 shrink-0">
                      Details <ChevronRight className="w-4 h-4" />
                    </span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        )}

        {/* ====================================================================
            VIEW 5: PROGRESS CHARTS & DAY 1 / 30 / 60 ASSESSMENT
        ==================================================================== */}
        {activeTab === 'progress' && (
          <div className="space-y-5">
            {/* Day 1 vs Day 30 vs Day 60 Milestone Cards */}
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 sm:p-5">
              <h2 className="text-lg font-bold text-white mb-1">Bharti Performance Milestones</h2>
              <p className="text-xs text-slate-400 mb-4">
                Compare your Day 1 baseline against Day 30 mid-point and Day 60 final assessment. No synthetic data is generated—only your real logged tests appear.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {[
                  { label: 'Day 1 Baseline', dayTarget: 1, entry: appState.benchmarks[0] },
                  {
                    label: 'Day 30 Mid-Point Check',
                    dayTarget: 30,
                    entry: appState.benchmarks.find(b => b.day >= 25 && b.day <= 35 && b.id !== 'baseline_day1')
                  },
                  {
                    label: 'Day 60 Final Assessment',
                    dayTarget: 60,
                    entry: appState.benchmarks.find(b => b.day >= 56 && b.id !== 'baseline_day1')
                  }
                ].map((slot, idx) => (
                  <div key={idx} className="bg-slate-950 border border-slate-800 rounded-xl p-4">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs font-bold text-emerald-400">{slot.label}</span>
                      <span className="text-[11px] text-slate-500">
                        {slot.entry ? slot.entry.date : 'Pending'}
                      </span>
                    </div>
                    {slot.entry ? (
                      <div className="space-y-1.5 text-xs">
                        <div className="flex justify-between">
                          <span className="text-slate-400">1600m Run:</span>
                          <strong className="text-white">
                            {slot.entry.time1600mSec ? secondsToMinSec(slot.entry.time1600mSec) : '—'}
                          </strong>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-slate-400">100m Sprint:</span>
                          <strong className="text-white">
                            {slot.entry.time100mSec ? `${slot.entry.time100mSec}s` : '—'}
                          </strong>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-slate-400">Shot Put (7.50kg):</span>
                          <strong className="text-white">
                            {slot.entry.shotDistM ? `${slot.entry.shotDistM.toFixed(2)}m` : '—'}
                          </strong>
                        </div>
                      </div>
                    ) : (
                      <p className="text-xs text-slate-500 py-3">
                        Not yet tested. Use the form below on Day {slot.dayTarget} to record your real timing & distance.
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Manual Entry Form for New Performance Result */}
            <form onSubmit={handleAddBenchmark} className="bg-slate-900 border border-slate-800 rounded-2xl p-4 sm:p-5 space-y-4">
              <h3 className="text-sm font-bold text-white">Log New Performance Trial</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
                <input
                  type="text"
                  placeholder="Label (e.g., Day 30 Trial)"
                  value={newBench.label}
                  onChange={e => setNewBench({ ...newBench, label: e.target.value })}
                  className="bg-slate-950 border border-slate-800 rounded-xl px-3 py-2.5 text-xs text-white placeholder-slate-500"
                />
                <input
                  type="number"
                  min="1"
                  max="60"
                  placeholder={`Day # (Default ${dateStatus.activeDayNum})`}
                  value={newBench.day}
                  onChange={e => setNewBench({ ...newBench, day: e.target.value })}
                  className="bg-slate-950 border border-slate-800 rounded-xl px-3 py-2.5 text-xs text-white placeholder-slate-500"
                />
                <input
                  type="text"
                  placeholder="1600m Time (e.g., 5:48)"
                  value={newBench.time1600m}
                  onChange={e => setNewBench({ ...newBench, time1600m: e.target.value })}
                  className="bg-slate-950 border border-slate-800 rounded-xl px-3 py-2.5 text-xs text-white placeholder-slate-500"
                />
                <input
                  type="text"
                  placeholder="100m Time sec (e.g., 12.8)"
                  value={newBench.time100m}
                  onChange={e => setNewBench({ ...newBench, time100m: e.target.value })}
                  className="bg-slate-950 border border-slate-800 rounded-xl px-3 py-2.5 text-xs text-white placeholder-slate-500"
                />
                <input
                  type="number"
                  step="0.01"
                  placeholder="Shot Put m (e.g., 7.35)"
                  value={newBench.shotDist}
                  onChange={e => setNewBench({ ...newBench, shotDist: e.target.value })}
                  className="bg-slate-950 border border-slate-800 rounded-xl px-3 py-2.5 text-xs text-white placeholder-slate-500"
                />
              </div>
              <div className="flex flex-col sm:flex-row gap-3">
                <input
                  type="text"
                  placeholder="Optional ground condition & recovery notes..."
                  value={newBench.notes}
                  onChange={e => setNewBench({ ...newBench, notes: e.target.value })}
                  className="flex-1 bg-slate-950 border border-slate-800 rounded-xl px-3 py-2.5 text-xs text-white placeholder-slate-500"
                />
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs transition"
                >
                  Save Result
                </button>
              </div>
            </form>

            {/* 4 Visual Progress Charts */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <TrendLineChart
                title="1600m Running Time Trend"
                subtitle="Baseline 6:15 → Target < 5:10"
                lowerIsBetter={true}
                color="#10b981"
                valueFormatter={secondsToMinSec}
                dataPoints={appState.benchmarks
                  .filter(b => b.time1600mSec != null)
                  .map(b => ({ label: `D${b.day}`, value: b.time1600mSec }))}
              />
              <TrendLineChart
                title="100m Sprint Time Trend"
                subtitle="Baseline 14.0s → Target < 11.5s"
                lowerIsBetter={true}
                color="#38bdf8"
                valueFormatter={(v) => `${Number(v).toFixed(1)}s`}
                dataPoints={appState.benchmarks
                  .filter(b => b.time100mSec != null)
                  .map(b => ({ label: `D${b.day}`, value: b.time100mSec }))}
              />
              <TrendLineChart
                title="Shot Put Distance Trend (7.50 kg)"
                subtitle="Baseline 6.50m → Target 8.50m+"
                lowerIsBetter={false}
                color="#f59e0b"
                valueFormatter={(v) => `${Number(v).toFixed(2)}m`}
                dataPoints={appState.benchmarks
                  .filter(b => b.shotDistM != null)
                  .map(b => ({ label: `D${b.day}`, value: b.shotDistM }))}
              />
              <TrendLineChart
                title="Weekly Workout Completion (%)"
                subtitle="Consistency across Weeks 1–9"
                lowerIsBetter={false}
                color="#a855f7"
                valueFormatter={(v) => `${Math.round(v)}%`}
                dataPoints={consistencyStats.weeklyBreakdown.map(w => ({
                  label: w.label,
                  value: w.value
                }))}
              />
            </div>

            {/* Workout History Log Summary */}
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 sm:p-5">
              <h3 className="text-sm font-bold text-white mb-3">Logged Workout History</h3>
              {Object.keys(appState.workoutLogs).length === 0 ? (
                <p className="text-xs text-slate-400">
                  No workouts logged yet. Open Today&apos;s Workout to mark exercises completed and record your splits.
                </p>
              ) : (
                <div className="space-y-2">
                  {Object.entries(appState.workoutLogs).map(([dStr, logData]) => {
                    const dNum = Number(dStr);
                    const plan = schedule[dNum - 1];
                    if (!plan) return null;
                    return (
                      <div
                        key={dStr}
                        className="p-3 rounded-xl bg-slate-950 border border-slate-800 flex items-center justify-between gap-3 text-xs"
                      >
                        <div>
                          <span className="font-bold text-emerald-400 mr-2">Day {dNum}</span>
                          <span className="text-white font-medium">{plan.title}</span>
                          <span className="text-slate-500 ml-2">({formatDisplayDate(plan.dateISO)})</span>
                        </div>
                        <div className="flex items-center gap-3">
                          <span className="font-bold text-slate-200">{getDayCompletion(dNum)}%</span>
                          <button
                            onClick={() => {
                              setSelectedWorkoutDay(dNum);
                              setActiveTab('workout');
                            }}
                            className="text-emerald-400 hover:underline"
                          >
                            View
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        )}

        {/* ====================================================================
            VIEW 6: AFFORDABLE INDIAN NUTRITION & HYDRATION DASHBOARD
        ==================================================================== */}
        {activeTab === 'nutrition' && (
          <div className="space-y-5">
            {/* Macro Targets & Progress Bars */}
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 sm:p-5 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h2 className="text-lg font-bold text-white">Indian Bharti Diet & Hydration Plan</h2>
                  <p className="text-xs text-slate-400">
                    Affordable, locally available Indian foods — zero expensive supplements required.
                  </p>
                </div>
                <span className="px-3 py-1 rounded-lg bg-emerald-500/15 text-emerald-300 text-xs font-semibold">
                  {todayNutrition.checkedMeals.length} / {DAILY_MEAL_PLAN.length} Meals Checked
                </span>
              </div>

              <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
                {[
                  { label: 'Calories', cur: consumedMacros.calories, target: NUTRITION_TARGETS.calories, unit: 'kcal', color: 'bg-emerald-500' },
                  { label: 'Protein', cur: consumedMacros.protein, target: NUTRITION_TARGETS.protein, unit: 'g', color: 'bg-sky-500' },
                  { label: 'Carbs', cur: consumedMacros.carbs, target: NUTRITION_TARGETS.carbs, unit: 'g', color: 'bg-amber-500' },
                  { label: 'Healthy Fats', cur: consumedMacros.fat, target: NUTRITION_TARGETS.fat, unit: 'g', color: 'bg-purple-500' }
                ].map((m, i) => {
                  const pct = Math.min(100, Math.round((m.cur / m.target) * 100));
                  return (
                    <div key={i} className="bg-slate-950 border border-slate-800 rounded-xl p-3.5">
                      <div className="flex justify-between text-xs mb-1">
                        <span className="text-slate-400">{m.label}</span>
                        <span className="font-bold text-white">{pct}%</span>
                      </div>
                      <div className="text-sm font-bold text-white mb-2">
                        {m.cur} <span className="text-xs font-normal text-slate-400">/ {m.target} {m.unit}</span>
                      </div>
                      <div className="w-full h-2 bg-slate-900 rounded-full overflow-hidden">
                        <div className={`h-full ${m.color} transition-all`} style={{ width: `${pct}%` }} />
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Hydration Quick Controls */}
              <div className="p-3.5 rounded-xl bg-sky-950/30 border border-sky-500/30 flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2.5 text-xs">
                  <Droplets className="w-5 h-5 text-sky-400" />
                  <div>
                    <strong className="text-white block">
                      Daily Water Intake: {todayReadiness.waterLitres} L / 3.0–3.5 L
                    </strong>
                    <span className="text-sky-200/80">
                      Add +0.5 L on hot afternoons or heavy sweat sessions (add pinch of salt + lemon).
                    </span>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => saveReadinessCheckin({ waterLitres: Math.max(0, +(todayReadiness.waterLitres - 0.25).toFixed(2)) })}
                    className="px-3 py-2 rounded-lg bg-slate-800 text-slate-200 text-xs font-bold"
                  >
                    -250ml
                  </button>
                  <button
                    onClick={() => saveReadinessCheckin({ waterLitres: Math.min(6, +(todayReadiness.waterLitres + 0.25).toFixed(2)) })}
                    className="px-3 py-2 rounded-lg bg-sky-600 hover:bg-sky-500 text-white text-xs font-bold"
                  >
                    +250ml
                  </button>
                  <button
                    onClick={() => saveReadinessCheckin({ waterLitres: Math.min(6, +(todayReadiness.waterLitres + 0.5).toFixed(2)) })}
                    className="px-3 py-2 rounded-lg bg-sky-500 hover:bg-sky-400 text-slate-950 text-xs font-bold"
                  >
                    +500ml
                  </button>
                </div>
              </div>
            </div>

            {/* 7 Interactive Meal Cards */}
            <div className="space-y-3">
              {DAILY_MEAL_PLAN.map(meal => {
                const checked = todayNutrition.checkedMeals.includes(meal.id);
                return (
                  <button
                    key={meal.id}
                    onClick={() => toggleMeal(meal.id)}
                    className={`w-full text-left p-4 rounded-2xl border transition flex items-start gap-3.5 ${
                      checked
                        ? 'bg-emerald-950/25 border-emerald-500/50'
                        : 'bg-slate-900 border-slate-800 hover:border-slate-700'
                    }`}
                  >
                    <div className="mt-0.5">
                      {checked ? (
                        <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                      ) : (
                        <Circle className="w-5 h-5 text-slate-500" />
                      )}
                    </div>
                    <div className="flex-1">
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-bold text-amber-400">{meal.time}</span>
                          <h3 className={`text-sm font-bold ${checked ? 'text-emerald-200 line-through' : 'text-white'}`}>
                            {meal.name}
                          </h3>
                        </div>
                        <div className="flex flex-wrap gap-2 text-[11px] font-medium">
                          <span className="px-2 py-0.5 rounded bg-slate-950 text-slate-200">{meal.calories} kcal</span>
                          <span className="px-2 py-0.5 rounded bg-slate-950 text-sky-300">{meal.protein}g P</span>
                          <span className="px-2 py-0.5 rounded bg-slate-950 text-amber-300">{meal.carbs}g C</span>
                          <span className="px-2 py-0.5 rounded bg-slate-950 text-purple-300">{meal.fat}g F</span>
                        </div>
                      </div>
                      <p className="text-xs text-slate-200 leading-relaxed mb-1">{meal.items}</p>
                      <p className="text-[11px] text-slate-400">{meal.tip}</p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        )}

        {/* ====================================================================
            VIEW 7: RECOVERY, READINESS TRAFFIC-LIGHT & SAFETY SYSTEM
        ==================================================================== */}
        {activeTab === 'recovery' && (
          <div className="space-y-5">
            {/* Traffic Light Banner */}
            <div
              className={`p-5 rounded-2xl border ${
                todayReadiness.status === 'green'
                  ? 'bg-emerald-950/35 border-emerald-500/50'
                  : todayReadiness.status === 'yellow'
                  ? 'bg-amber-950/35 border-amber-500/50'
                  : 'bg-rose-950/40 border-rose-500/50'
              }`}
            >
              <div className="flex items-center gap-3 mb-2">
                <span
                  className={`w-4 h-4 rounded-full ${
                    todayReadiness.status === 'green'
                      ? 'bg-emerald-500'
                      : todayReadiness.status === 'yellow'
                      ? 'bg-amber-400'
                      : 'bg-rose-500'
                  }`}
                />
                <h2 className="text-lg font-bold text-white uppercase">
                  {todayReadiness.status === 'green'
                    ? 'GREEN LIGHT: Cleared for Planned Workout'
                    : todayReadiness.status === 'yellow'
                    ? 'YELLOW LIGHT: Reduce Volume 30–50%'
                    : 'RED LIGHT: Complete Rest / Medical Caution'}
                </h2>
              </div>
              <p className="text-xs text-slate-200 leading-relaxed">
                {todayReadiness.status === 'green'
                  ? 'Your sleep, energy, and ground conditions look good. Follow proper warm-up (W1–W7) and maintain smooth technical form.'
                  : todayReadiness.status === 'yellow'
                  ? 'Cut sets/reps by 30–50% today. Avoid maximal 100m sprints and heavy 7.50 kg throws until energy and ground footing recover.'
                  : 'Never train through sharp pain, limping, fever, dizziness, or unusual breathlessness. Take a full rest day or seek medical evaluation.'}
              </p>
            </div>

            {/* Interactive Readiness Rating Form */}
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 sm:p-5 space-y-5">
              <h3 className="text-sm font-bold text-white">Pre-Session Readiness & Symptom Check</h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  { key: 'sleepQ', label: 'Sleep Quality (1 = Very Poor, 5 = Deep & Rested)' },
                  { key: 'energy', label: 'Energy Level (1 = Exhausted, 5 = High Energy)' },
                  { key: 'soreness', label: 'Muscle Soreness (1 = Fresh, 5 = Severe Pain/Stiffness)' },
                  { key: 'readiness', label: 'Overall Readiness (1 = Need Rest, 5 = Peak Ready)' }
                ].map(item => (
                  <div key={item.key} className="bg-slate-950 border border-slate-800 rounded-xl p-3.5">
                    <div className="flex justify-between text-xs mb-2">
                      <span className="text-slate-300 font-medium">{item.label}</span>
                      <span className="font-bold text-emerald-400">{todayReadiness[item.key]} / 5</span>
                    </div>
                    <div className="grid grid-cols-5 gap-1.5">
                      {[1, 2, 3, 4, 5].map(val => (
                        <button
                          key={val}
                          onClick={() => saveReadinessCheckin({ [item.key]: val })}
                          className={`py-2 rounded-lg text-xs font-bold transition ${
                            todayReadiness[item.key] === val
                              ? 'bg-emerald-600 text-white'
                              : 'bg-slate-900 text-slate-400 hover:bg-slate-800'
                          }`}
                        >
                          {val}
                        </button>
                      ))}
                    </div>
                  </div>
                ))}
              </div>

              {/* Sleep Hours & Water Log */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="bg-slate-950 border border-slate-800 rounded-xl p-3.5 flex items-center justify-between">
                  <div className="text-xs">
                    <span className="text-slate-400 block">Last Night&apos;s Sleep (Target: 7–9 hrs)</span>
                    <strong className="text-base text-white">{todayReadiness.sleepHours} hours</strong>
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => saveReadinessCheckin({ sleepHours: Math.max(3, +(todayReadiness.sleepHours - 0.5).toFixed(1)) })}
                      className="px-3 py-2 rounded-lg bg-slate-800 text-xs font-bold"
                    >
                      -0.5h
                    </button>
                    <button
                      onClick={() => saveReadinessCheckin({ sleepHours: Math.min(12, +(todayReadiness.sleepHours + 0.5).toFixed(1)) })}
                      className="px-3 py-2 rounded-lg bg-indigo-600 text-white text-xs font-bold"
                    >
                      +0.5h
                    </button>
                  </div>
                </div>

                <div className="bg-slate-950 border border-slate-800 rounded-xl p-3.5 flex items-center justify-between">
                  <div className="text-xs">
                    <span className="text-slate-400 block">Today&apos;s Hydration (Target: 3.0–3.5 L)</span>
                    <strong className="text-base text-sky-400">{todayReadiness.waterLitres} Litres</strong>
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => saveReadinessCheckin({ waterLitres: Math.min(6, +(todayReadiness.waterLitres + 0.5).toFixed(1)) })}
                      className="px-3 py-2 rounded-lg bg-sky-600 text-white text-xs font-bold"
                    >
                      +0.5 L
                    </button>
                  </div>
                </div>
              </div>

              {/* Red Flag Symptoms & Mud Ground Condition Checkboxes */}
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-rose-400 mb-2.5">
                  Red-Flag Symptoms & Ground Safety Check (Tick Any That Apply)
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                  {[
                    'Sharp pain',
                    'Limping',
                    'Dizziness',
                    'Fever',
                    'Unusual breathlessness',
                    'Wet/slippery mud ground'
                  ].map(sym => {
                    const active = (todayReadiness.symptoms || []).includes(sym);
                    return (
                      <button
                        key={sym}
                        onClick={() => {
                          const cur = todayReadiness.symptoms || [];
                          const next = active ? cur.filter(s => s !== sym) : [...cur, sym];
                          saveReadinessCheckin({ symptoms: next });
                        }}
                        className={`p-3 rounded-xl border text-left text-xs font-semibold flex items-center justify-between transition ${
                          active
                            ? 'bg-rose-600/25 border-rose-500 text-rose-200'
                            : 'bg-slate-950 border-slate-800 text-slate-300 hover:border-slate-700'
                        }`}
                      >
                        <span>{sym}</span>
                        {active ? <CheckSquare className="w-4 h-4 text-rose-400" /> : <Circle className="w-4 h-4 text-slate-600" />}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ====================================================================
            VIEW 8: SETTINGS, PROFILE, BACKUP EXPORT/IMPORT & RESET
        ==================================================================== */}
        {activeTab === 'settings' && (
          <div className="space-y-5">
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 sm:p-5 space-y-4">
              <h2 className="text-lg font-bold text-white">Training Profile & Schedule Settings</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 text-xs">
                <div>
                  <label className="block text-slate-400 mb-1">Programme Start Date</label>
                  <input
                    type="date"
                    value={appState.profile.startDate}
                    onChange={(e) => {
                      const newStart = e.target.value;
                      if (!newStart) return;
                      const dt = parseISODate(newStart);
                      dt.setDate(dt.getDate() + 59);
                      setAppState(prev => ({
                        ...prev,
                        profile: { ...prev.profile, startDate: newStart, endDate: formatDateISO(dt) }
                      }));
                      showToast('60-day schedule dates recalculated!');
                    }}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2.5 text-white"
                  />
                </div>
                <div>
                  <label className="block text-slate-400 mb-1">Baseline 1600m Timing</label>
                  <input
                    type="text"
                    value={appState.profile.baseline1600m}
                    onChange={(e) =>
                      setAppState(prev => ({ ...prev, profile: { ...prev.profile, baseline1600m: e.target.value } }))
                    }
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2.5 text-white"
                  />
                </div>
                <div>
                  <label className="block text-slate-400 mb-1">Baseline 100m Timing (sec)</label>
                  <input
                    type="text"
                    value={appState.profile.baseline100m}
                    onChange={(e) =>
                      setAppState(prev => ({ ...prev, profile: { ...prev.profile, baseline100m: e.target.value } }))
                    }
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2.5 text-white"
                  />
                </div>
                <div>
                  <label className="block text-slate-400 mb-1">Baseline Shot Put 7.50 kg (m)</label>
                  <input
                    type="text"
                    value={appState.profile.baselineShot}
                    onChange={(e) =>
                      setAppState(prev => ({ ...prev, profile: { ...prev.profile, baselineShot: e.target.value } }))
                    }
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2.5 text-white"
                  />
                </div>
                <div>
                  <label className="block text-slate-400 mb-1">Training Surface</label>
                  <input
                    type="text"
                    value={appState.profile.surface}
                    onChange={(e) =>
                      setAppState(prev => ({ ...prev, profile: { ...prev.profile, surface: e.target.value } }))
                    }
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2.5 text-white"
                  />
                </div>
                <div>
                  <label className="block text-slate-400 mb-1">Schedule Offset Adjustment</label>
                  <div className="flex items-center gap-2">
                    <span className="px-3 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-slate-200 flex-1">
                      +{appState.scheduleOffsetDays || 0} day(s) shifted
                    </span>
                    {appState.scheduleOffsetDays > 0 && (
                      <button
                        onClick={() => setAppState(prev => ({ ...prev, scheduleOffsetDays: 0 }))}
                        className="px-3 py-2.5 rounded-xl bg-slate-800 text-slate-200 font-semibold"
                      >
                        Reset
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Data Backup, Import & Reset */}
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 sm:p-5 space-y-4">
              <h3 className="text-sm font-bold text-white">Backup, Restore & Reset Training Data</h3>
              <p className="text-xs text-slate-400">
                All workout logs, benchmarks, nutrition check-offs, and recovery ratings are saved automatically on this device. Export a JSON backup anytime.
              </p>

              <div className="flex flex-wrap gap-3">
                <button
                  onClick={handleExportJSON}
                  className="px-4 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold flex items-center gap-2 transition"
                >
                  <Download className="w-4 h-4" /> Export Data (JSON)
                </button>

                <label className="px-4 py-3 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold flex items-center gap-2 cursor-pointer transition">
                  <Upload className="w-4 h-4" /> Import Backup (JSON)
                  <input type="file" accept=".json" onChange={handleImportJSON} className="hidden" />
                </label>

                <button
                  onClick={() => setShowResetConfirm(true)}
                  className="px-4 py-3 rounded-xl bg-rose-950/60 hover:bg-rose-900/60 border border-rose-500/40 text-rose-300 text-xs font-bold flex items-center gap-2 transition"
                >
                  <Trash2 className="w-4 h-4" /> Reset All Data
                </button>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Mobile Bottom Navigation Bar (Android Friendly Touch Targets) */}
      <nav className="lg:hidden fixed bottom-0 inset-x-0 z-30 bg-[#0B0F19]/95 backdrop-blur-md border-t border-slate-800 px-1 py-1.5">
        <div className="grid grid-cols-8 gap-0.5">
          {NAV_ITEMS.map(item => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`flex flex-col items-center justify-center py-1.5 px-0.5 rounded-lg transition ${
                  isActive ? 'text-emerald-400 bg-emerald-500/10' : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                <Icon className="w-4 h-4 mb-0.5" />
                <span className="text-[9px] font-medium truncate max-w-full">
                  {item.id === 'workout' ? 'Workout' : item.id === 'calendar' ? '60-Day' : item.label}
                </span>
              </button>
            );
          })}
        </div>
      </nav>

      {/* Exercise 11-Point Detail Modal */}
      {modalExercise && (
        <ExerciseDetailModal
          exerciseId={modalExercise.id}
          customPrescription={modalExercise.prescription}
          onClose={() => setModalExercise(null)}
        />
      )}

      {/* Reset Confirmation Modal (No browser confirm()) */}
      {showResetConfirm && (
        <div className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-700 rounded-2xl p-5 max-w-sm w-full space-y-4">
            <h3 className="text-base font-bold text-white">Reset All Training Logs?</h3>
            <p className="text-xs text-slate-300 leading-relaxed">
              This will clear all logged workouts, nutrition check-offs, readiness scores, and custom benchmarks back to your Day 1 Maharashtra Police Bharti profile.
            </p>
            <div className="flex gap-2.5">
              <button
                onClick={() => setShowResetConfirm(false)}
                className="flex-1 py-2.5 rounded-xl bg-slate-800 text-slate-200 text-xs font-semibold"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  setAppState(INITIAL_APP_STATE);
                  setShowResetConfirm(false);
                  showToast('All data reset to Day 1 default profile.');
                }}
                className="flex-1 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-500 text-white text-xs font-bold"
              >
                Confirm Reset
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
