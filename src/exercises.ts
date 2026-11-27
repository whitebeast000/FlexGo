export type Level = 'Beginner' | 'Intermediate' | 'Advanced';

export type Exercise = {
  id: string;
  name: string;
  group: string;
  level: Level;
  type: 'reps' | 'time';
  sets: number;
  target: number; // reps per set, or seconds per set
  rest: number; // seconds
  muscles: string;
  met: number; // used for the calorie estimate
  needs?: string; // household items needed, if any
  steps: string[];
};

export const CATEGORIES = [
  { id: 'strength', title: 'Strength', desc: 'Push-ups, squats, planks' },
  { id: 'cardio', title: 'Cardio', desc: 'Jumping jacks, jump rope, burpees' },
  { id: 'flexibility', title: 'Flexibility', desc: 'Stretching and mobility' },
];

export const GROUPS = [
  { id: 'chest', category: 'strength', title: 'Chest', desc: 'Push-up variations' },
  { id: 'shoulders', category: 'strength', title: 'Shoulders', desc: 'Press and stability work' },
  { id: 'triceps', category: 'strength', title: 'Triceps', desc: 'Back of the arms' },
  { id: 'abs', category: 'strength', title: 'Abs and core', desc: 'Crunches, planks, leg raises' },
  { id: 'legs', category: 'strength', title: 'Legs and thighs', desc: 'Squats, lunges, bridges' },
  { id: 'back', category: 'strength', title: 'Back', desc: 'Posture and lower back' },
  { id: 'low-impact', category: 'cardio', title: 'Low impact', desc: 'Easy on the joints' },
  { id: 'high-impact', category: 'cardio', title: 'High intensity', desc: 'Get your heart rate up' },
  { id: 'upper-stretch', category: 'flexibility', title: 'Upper body', desc: 'Neck, shoulders, chest' },
  { id: 'lower-stretch', category: 'flexibility', title: 'Lower body', desc: 'Hips, thighs, calves' },
  { id: 'full-stretch', category: 'flexibility', title: 'Full body', desc: 'Back and spine mobility' },
];

const LEVELS = { b: 'Beginner', i: 'Intermediate', a: 'Advanced' } as const;

// id, name, group, level, type (r = reps, t = time), sets, target, rest, muscles, met, steps (split by |)
type Row = [string, string, string, 'b' | 'i' | 'a', 'r' | 't', number, number, number, string, number, string];

const rows: Row[] = [
  // Chest
  ['standard-pushup', 'Standard Push-up', 'chest', 'b', 'r', 3, 12, 60, 'Chest, triceps, shoulders', 3.8, 'Hands under shoulders, body in a straight line.|Lower your chest until elbows reach 90 degrees.|Press back up without sagging your hips.'],
  ['knee-pushup', 'Knee Push-up', 'chest', 'b', 'r', 3, 10, 45, 'Chest, triceps', 3.8, 'Kneel and place hands under shoulders.|Keep a straight line from head to knees.|Lower your chest, then press back up.'],
  ['incline-pushup', 'Incline Push-up', 'chest', 'b', 'r', 3, 12, 60, 'Lower chest, shoulders', 3.8, 'Place hands on a sturdy bench or table.|Keep your body in a straight line.|Lower your chest to the edge, then press up.'],
  ['wide-pushup', 'Wide Push-up', 'chest', 'i', 'r', 3, 10, 60, 'Chest, shoulders', 3.8, 'Place hands wider than your shoulders.|Lower your chest with a flat back.|Press up and squeeze your chest.'],
  ['decline-pushup', 'Decline Push-up', 'chest', 'a', 'r', 3, 10, 75, 'Upper chest, shoulders', 4.5, 'Put your feet on a sturdy bench.|Keep hands under shoulders and core tight.|Lower your chest, then press back up.'],
  // Shoulders
  ['pike-pushup', 'Pike Push-up', 'shoulders', 'i', 'r', 3, 10, 60, 'Shoulders, triceps', 4.0, 'Form an upside-down V with hips high.|Bend elbows and lower your head toward the floor.|Press back up to the V position.'],
  ['shoulder-taps', 'Shoulder Taps', 'shoulders', 'b', 'r', 3, 20, 45, 'Shoulders, core', 3.8, 'Start in a high plank with feet wide.|Tap your left shoulder with your right hand.|Switch sides without rocking your hips.'],
  ['arm-circles', 'Arm Circles', 'shoulders', 'b', 't', 3, 30, 30, 'Shoulders', 2.5, 'Stand tall with arms straight out to the sides.|Make small circles for half the time.|Reverse the direction for the rest.'],
  // Triceps
  ['diamond-pushup', 'Diamond Push-up', 'triceps', 'a', 'r', 3, 8, 75, 'Triceps, chest', 4.5, 'Make a diamond with your thumbs and fingers.|Lower your chest to your hands, elbows close.|Press back up with control.'],
  ['close-pushup', 'Close-grip Push-up', 'triceps', 'i', 'r', 3, 10, 60, 'Triceps, chest', 4.0, 'Place hands slightly narrower than shoulders.|Keep elbows tucked to your sides.|Lower and press back up.'],
  ['bench-dips', 'Bench Dips', 'triceps', 'i', 'r', 3, 12, 60, 'Triceps, shoulders', 4.0, 'Sit on a bench edge with hands beside your hips.|Slide off and bend elbows to 90 degrees.|Press up through your palms.'],
  // Abs and core
  ['crunches', 'Crunches', 'abs', 'b', 'r', 3, 15, 45, 'Abs', 3.8, 'Lie on your back with knees bent.|Cross arms on your chest and lift your shoulders.|Lower slowly without pulling your neck.'],
  ['plank', 'Plank', 'abs', 'b', 't', 3, 30, 45, 'Core, shoulders', 3.0, 'Rest on forearms with elbows under shoulders.|Keep your body in a straight line.|Tighten your core and hold.'],
  ['side-plank', 'Side Plank', 'abs', 'i', 't', 2, 30, 30, 'Obliques, core', 3.0, 'Lie on your side with elbow under shoulder.|Lift your hips into a straight line.|Hold, then switch sides halfway.'],
  ['leg-raises', 'Leg Raises', 'abs', 'i', 'r', 3, 12, 60, 'Lower abs, hip flexors', 3.8, 'Lie flat with legs straight.|Raise your legs to 90 degrees.|Lower slowly without touching the floor.'],
  ['bicycle-crunches', 'Bicycle Crunches', 'abs', 'i', 'r', 3, 20, 45, 'Abs, obliques', 3.8, 'Lie back with hands behind your head.|Bring your right elbow to your left knee.|Switch sides in a pedaling motion.'],
  // Legs
  ['squats', 'Bodyweight Squat', 'legs', 'b', 'r', 3, 15, 60, 'Quads, glutes, hamstrings', 5.0, 'Stand with feet shoulder-width apart.|Lower your hips back and down, chest up.|Push through your heels to stand.'],
  ['lunges', 'Lunges', 'legs', 'b', 'r', 3, 12, 60, 'Quads, glutes', 5.0, 'Step forward with one foot.|Lower until both knees reach 90 degrees.|Push back to start and switch legs.'],
  ['glute-bridge', 'Glute Bridge', 'legs', 'b', 'r', 3, 15, 45, 'Glutes, hamstrings', 3.5, 'Lie on your back with knees bent.|Push through your heels to lift your hips.|Squeeze your glutes, then lower.'],
  ['wall-sit', 'Wall Sit', 'legs', 'i', 't', 3, 30, 45, 'Quads, glutes', 4.0, 'Lean your back against a wall.|Slide down until your knees reach 90 degrees.|Hold with your weight in your heels.'],
  ['calf-raises', 'Calf Raises', 'legs', 'b', 'r', 3, 20, 30, 'Calves', 3.0, 'Stand tall with feet hip-width apart.|Rise onto your toes.|Lower slowly.'],
  // Back
  ['superman', 'Superman', 'back', 'b', 'r', 3, 12, 45, 'Lower back, glutes', 3.5, 'Lie face down with arms extended forward.|Lift arms, chest and legs together.|Hold for one second, then lower.'],
  ['reverse-snow-angels', 'Reverse Snow Angels', 'back', 'i', 'r', 3, 12, 45, 'Upper back, shoulders', 3.5, 'Lie face down with arms by your sides.|Lift your arms and sweep them overhead.|Return slowly, keeping your shoulders back.'],
  // Cardio: low impact
  ['march-in-place', 'March in Place', 'low-impact', 'b', 't', 3, 60, 30, 'Legs, heart', 3.5, 'Stand tall and lift your knees alternately.|Swing your arms naturally.|Keep a steady pace.'],
  ['shadow-boxing', 'Shadow Boxing', 'low-impact', 'b', 't', 3, 60, 30, 'Arms, shoulders, heart', 5.5, 'Stand with feet shoulder-width apart.|Throw light punches in the air.|Stay on your toes and keep moving.'],
  ['step-jacks', 'Step Jacks', 'low-impact', 'b', 't', 3, 45, 30, 'Full body, heart', 4.5, 'Step one foot out while raising your arms.|Bring your foot back and lower your arms.|Alternate sides at a steady pace.'],
  // Cardio: high intensity
  ['jumping-jacks', 'Jumping Jacks', 'high-impact', 'b', 't', 3, 45, 30, 'Full body, heart', 8.0, 'Stand with feet together and arms down.|Jump your feet apart while raising your arms overhead.|Jump back to the start and repeat.'],
  ['high-knees', 'High Knees', 'high-impact', 'i', 't', 3, 30, 30, 'Legs, core, heart', 8.0, 'Run in place, driving knees to hip height.|Pump your arms.|Land softly on the balls of your feet.'],
  ['jump-rope', 'Jump Rope', 'high-impact', 'i', 't', 3, 60, 30, 'Calves, shoulders, heart', 10.0, 'Hold the handles at hip height.|Jump with small hops, turning the rope with your wrists.|Land softly on your toes.'],
  ['mountain-climbers', 'Mountain Climbers', 'high-impact', 'i', 't', 3, 30, 30, 'Core, shoulders, legs', 8.0, 'Start in a high plank.|Drive one knee toward your chest.|Switch legs quickly.'],
  ['burpees', 'Burpees', 'high-impact', 'a', 'r', 3, 10, 60, 'Full body, heart', 8.0, 'Squat and place your hands on the floor.|Jump your feet back, do a push-up, jump forward.|Explode up into a jump.'],
  // Flexibility: upper body
  ['neck-rolls', 'Neck Rolls', 'upper-stretch', 'b', 't', 2, 30, 10, 'Neck', 2.3, 'Sit or stand tall.|Slowly roll your head in a half circle.|Keep your shoulders relaxed.'],
  ['shoulder-stretch', 'Cross-body Shoulder Stretch', 'upper-stretch', 'b', 't', 2, 30, 10, 'Shoulders', 2.3, 'Bring one arm across your chest.|Press it gently with your other arm.|Hold, then switch sides.'],
  ['triceps-stretch', 'Overhead Triceps Stretch', 'upper-stretch', 'b', 't', 2, 30, 10, 'Triceps', 2.3, 'Raise one arm and bend the elbow behind your head.|Press gently on the elbow.|Hold, then switch sides.'],
  ['chest-opener', 'Chest Opener', 'upper-stretch', 'b', 't', 2, 30, 10, 'Chest, shoulders', 2.3, 'Clasp your hands behind your back.|Straighten your arms and lift slightly.|Open your chest and breathe.'],
  // Flexibility: lower body
  ['hamstring-stretch', 'Hamstring Stretch', 'lower-stretch', 'b', 't', 2, 30, 10, 'Hamstrings', 2.3, 'Sit with one leg straight.|Reach toward your toes with a flat back.|Hold, then switch legs.'],
  ['quad-stretch', 'Standing Quad Stretch', 'lower-stretch', 'b', 't', 2, 30, 10, 'Quads', 2.3, 'Stand tall and hold a wall for balance.|Pull one heel toward your glutes.|Hold, then switch legs.'],
  ['hip-flexor-stretch', 'Hip Flexor Stretch', 'lower-stretch', 'b', 't', 2, 30, 10, 'Hip flexors', 2.3, 'Kneel on one knee with the other foot forward.|Push your hips gently forward.|Hold, then switch sides.'],
  ['butterfly-stretch', 'Butterfly Stretch', 'lower-stretch', 'b', 't', 2, 30, 10, 'Inner thighs, hips', 2.3, 'Sit with the soles of your feet together.|Hold your feet and sit tall.|Let your knees drop and breathe.'],
  ['calf-stretch', 'Calf Stretch', 'lower-stretch', 'b', 't', 2, 30, 10, 'Calves', 2.3, 'Place your hands on a wall with one foot back.|Press the back heel into the floor.|Hold, then switch legs.'],
  // Flexibility: full body
  ['cat-cow', 'Cat-Cow', 'full-stretch', 'b', 't', 2, 40, 10, 'Spine, core', 2.5, 'Start on hands and knees.|Arch your back and look up.|Round your back and tuck your chin, then repeat.'],
  ['childs-pose', "Child's Pose", 'full-stretch', 'b', 't', 2, 45, 10, 'Back, hips', 2.0, 'Kneel and sit back on your heels.|Reach your arms forward on the floor.|Rest your forehead down and breathe.'],
  ['cobra-stretch', 'Cobra Stretch', 'full-stretch', 'b', 't', 2, 30, 10, 'Abs, spine', 2.3, 'Lie face down with hands under shoulders.|Press up, lifting your chest.|Keep your hips down and relax your shoulders.'],
];

const NEEDS: Record<string, string> = {
  'incline-pushup': 'A sturdy table, bench or sofa edge',
  'decline-pushup': 'A sturdy chair or bench',
  'bench-dips': 'A sturdy chair or bench',
  'wall-sit': 'A free wall',
  'jump-rope': 'A jump rope (or mime the motion)',
  'quad-stretch': 'A wall or chair for balance',
  'calf-stretch': 'A wall',
};

export const EXERCISES: Exercise[] = rows.map(
  ([id, name, group, lv, ty, sets, target, rest, muscles, met, steps]) => ({
    id,
    name,
    group,
    level: LEVELS[lv],
    type: ty === 'r' ? 'reps' : 'time',
    sets,
    target,
    rest,
    muscles,
    met,
    needs: NEEDS[id],
    steps: steps.split('|'),
  }),
);

export const getExercise = (id: string) => EXERCISES.find(e => e.id === id);
export const getGroup = (id: string) => GROUPS.find(g => g.id === id);
export const groupsOf = (category: string) => GROUPS.filter(g => g.category === category);
export const exercisesOf = (group: string) => EXERCISES.filter(e => e.group === group);
