// Rigorous Level-Wise NCC Examination Question Bank & Remedial Engine
// Standardized to Ministry of Defence Revised 2025 Syllabus (Certificate A, B & C Standards)

export const TOPIC_REMEDIAL_KNOWLEDGE = {
  // ═══ DRILL TOPICS ═══
  savdhan_stance: {
    topicTitle: 'Savdhan (Attention) Geometry & Body Alignment',
    doctrine: 'The Savdhan stance is the foundational building block of military bearing and discipline. In Savdhan, the cadet achieves complete bodily alertness with zero fidgeting or involuntary motion. The heels must be firmly clicked together in one straight transverse alignment, while the toes are opened outward equally at an angle of exactly 30 degrees. The weight of the entire body rests equally upon the balls and heels of both feet. Knees are straight but never rigidly locked to prevent syncope (fainting). The torso is held erect, chest lifted naturally without straining, shoulders drawn evenly back and down, and arms pinned straight down along the trouser side seams with fingers curled lightly into a loose fist, thumb pointing straight down along the center line of the seam. Eyes are fixed dead ahead on a level horizon 100 yards away.',
    keySpecs: [
      'Heel contact: Both heels touching firmly on the ground in a straight line',
      'Foot angle: Feet turned outwards equally at exactly 30 degrees (15° each side of center)',
      'Arm posture: Arms hanging straight, thumb pointing downward along outer trouser seam',
      'Head & Eyes: Head erect, neck filling collar, eyes looking 100 yards dead ahead'
    ],
    commonPitfalls: 'Cadets frequently turn feet to 45° or 60°, leaving a gap between heels, or tense their shoulders upward.',
    memoryRule: '🎯 "Rule of 30 & Seams": Heels touching, toes 30°, thumbs down the seams, eyes at 100 yards.',
    practiceVariant: {
      id: 'var_dr_savdhan',
      topic: 'savdhan_stance',
      topicTitle: 'Savdhan (Attention) Geometry & Body Alignment',
      question: 'During a ceremonial parade inspection, a drill instructor corrects a cadet whose feet are at 45 degrees. What is the strictly authorized angle between feet in Savdhan?',
      options: ['15 degrees', '30 degrees', '45 degrees', '60 degrees'],
      answer: '30 degrees',
      explanation: 'Official NCC Drill Regulations specify that feet must be opened equally outward to form an angle of exactly 30 degrees with heels touching.'
    }
  },

  vishram_stance: {
    topicTitle: 'Vishram (Stand at Ease) Foot Separation Distance',
    doctrine: 'Vishram is the relaxed alertness posture ordered from Savdhan. On the executive command "Vish-RAM", the cadet smartly raises their left leg 6 inches off the ground (bending at the knee) and drives the foot down firmly 12 inches away from the right heel. Both heels must remain in the same transverse line. Simultaneously, both arms are brought behind the back to the full extent of the reach; the back of the right hand rests flat against the palm of the left hand, with the right thumb locked over the left thumb. Weight remains equally balanced between both feet.',
    keySpecs: [
      'Step distance: Left foot lifted 6 inches and planted exactly 12 inches from right heel',
      'Hand position: Behind back, right hand palm over left hand palm, thumbs interlocked',
      'Body balance: Weight evenly distributed on both feet, shoulders squared'
    ],
    commonPitfalls: 'Lifting the right foot instead of the left, planting feet at 18 inches, or failing to interlock thumbs.',
    memoryRule: '🎯 "Left 6-12 Rule": Left leg up 6 inches, down 12 inches away. Right hand holds left behind.',
    practiceVariant: {
      id: 'var_dr_vishram',
      topic: 'vishram_stance',
      topicTitle: 'Vishram (Stand at Ease) Foot Separation Distance',
      question: 'When transitioning from Savdhan to Vishram on the parade ground, how many inches apart must the heels be placed?',
      options: ['6 inches', '10 inches', '12 inches', '18 inches'],
      answer: '12 inches',
      explanation: 'In Vishram, the left foot is placed exactly 12 inches away from the right heel, measured from inside heel to inside heel.'
    }
  },

  word_of_command: {
    topicTitle: 'Word of Command Division: Cautionary & Executive',
    doctrine: 'A military word of command is the precise auditory signal that coordinates squad movement. Every standard word of command consists of two distinct segments: the Cautionary Command (Chetavani) and the Executive Command (Karyavahi). The Cautionary command is given in a drawn-out, rising pitch to alert the squad and indicate which direction or movement is about to occur (e.g. "Squad, Dahine..."). This is followed by a deliberate pause of 4 marching beats. Then, the Executive command is barked sharply and loudly (e.g. "...MUD!"), demanding instantaneous, simultaneous execution across all squad members.',
    keySpecs: [
      'Division: 1. Cautionary (Chetavani) + 2. Executive (Karyavahi)',
      'Timing: A standard 4-beat pause between Cautionary and Executive on the march',
      'Pitch: Rising tone for Cautionary; sharp, decisive staccato for Executive'
    ],
    commonPitfalls: 'Merging both parts into one blurred sound or giving the executive command on the wrong marching foot.',
    memoryRule: '🎯 "Alert then Strike": Cautionary alerts the mind; Executive snaps the body into action.',
    practiceVariant: {
      id: 'var_dr_command',
      topic: 'word_of_command',
      topicTitle: 'Word of Command Division: Cautionary & Executive',
      question: 'Which of the following correctly pairs the two mandatory components of any formal military word of command?',
      options: [
        'Warning Phase and Movement Phase',
        'Cautionary Command and Executive Command',
        'Signal Command and Confirmation Command',
        'Directional Command and Speed Command'
      ],
      answer: 'Cautionary Command and Executive Command',
      explanation: 'A word of command is strictly split into Cautionary (giving squad advance notice) and Executive (triggering the physical movement).'
    }
  },

  piche_mud_turn: {
    topicTitle: 'Piche Mud (About Turn) Direction & Angular Rotation',
    doctrine: 'The "Piche Mud" (About Turn) reverses the direction of the squad by a full 180 degrees. Military doctrine dictates that About Turn is ALWAYS executed by turning via the right side (clockwise). Turning via the left side is a grave drill violation and disrupts platoon cohesion. At the halt, the cadet pivots 90 degrees on the right heel and left toe, completes the remaining 90 degrees, raises the left knee 6 inches, and drives the left foot smartly into Savdhan beside the right foot.',
    keySpecs: [
      'Direction: Clockwise via the right shoulder (Right side only)',
      'Degrees of rotation: Exactly 180 degrees',
      'Final posture: Snapped back into strict Savdhan with 30° toe separation'
    ],
    commonPitfalls: 'Turning over the left shoulder (anticlockwise) or swaying the arms away from the body.',
    memoryRule: '🎯 "Always Right About": Clockwise 180° via the right side, every single time.',
    practiceVariant: {
      id: 'var_dr_piche_mud',
      topic: 'piche_mud_turn',
      topicTitle: 'Piche Mud (About Turn) Direction & Angular Rotation',
      question: 'On the executive command "Piche Mud", through which side and by what angle must the cadet turn?',
      options: [
        '180 degrees via the right side',
        '180 degrees via the left side',
        '90 degrees via the right side',
        '360 degrees complete turn'
      ],
      answer: '180 degrees via the right side',
      explanation: 'About Turn is invariably executed 180 degrees clockwise via the right shoulder in Indian Armed Forces drill.'
    }
  },

  cadence_marching: {
    topicTitle: 'Marching Cadences: Tej Chal & SW Regulations',
    doctrine: 'Marching cadence refers to the number of paces taken per minute during drill. In Tej Chal (Quick March), standard Indian Army infantry marches at 120 paces per minute. However, NCC regulations establish tailored cadences: Senior Division (SD) boy cadets march at 116 paces per minute, Senior Wing (SW) girl cadets march at 110 paces per minute, while Rifle Regiments (such as Rajputana Rifles) march at a rapid assault pace of 140 paces per minute. Slow March (Dhire Chal) is maintained at 70 paces per minute.',
    keySpecs: [
      'NCC SW Girl Cadets: 110 paces per minute (30-inch pace length)',
      'NCC SD Boy Cadets: 116 paces per minute',
      'Regular Infantry Army: 120 paces per minute',
      'Rifle Regiments: 140 paces per minute',
      'Slow March (Dhire Chal): 70 paces per minute'
    ],
    commonPitfalls: 'Confusing the SW cadence (110 bpm) with standard infantry (120 bpm) or SD (116 bpm).',
    memoryRule: '🎯 "Cadence Ladder": Slow=70, SW=110, SD=116, Army=120, Rifles=140.',
    practiceVariant: {
      id: 'var_dr_cadence',
      topic: 'cadence_marching',
      topicTitle: 'Marching Cadences: Tej Chal & SW Regulations',
      question: 'What is the prescribed pace rate per minute for NCC Senior Wing (SW) girl cadets in Quick March (Tej Chal)?',
      options: ['100 paces/min', '110 paces/min', '116 paces/min', '120 paces/min'],
      answer: '110 paces/min',
      explanation: 'By official NCC Directorate regulations, SW Cadets march at 110 paces per minute, while SD Cadets march at 116.'
    }
  },

  khuli_line_chal: {
    topicTitle: 'Khuli Line Chal (Open Order) Rank Shifting Distance',
    doctrine: 'Khuli Line Chal is ordered prior to ceremonial inspection to open up space between the three ranks of a squad. The front rank advances forward while the rear rank steps backward; the center rank remains stationary. The movement consists of two steps: one full marching pace of 30 inches, followed by one half-step of 15 inches, bringing the total distance moved by the front and rear ranks to exactly 45 inches. This expands the interval between ranks to 60 inches, allowing inspecting dignitaries to walk freely between them.',
    keySpecs: [
      'Front Rank Movement: One 30-inch pace forward + one 15-inch pace = 45 inches total',
      'Rear Rank Movement: One 30-inch pace backward + one 15-inch pace = 45 inches total',
      'Center Rank: Remains strictly stationary',
      'Resulting interval between ranks: 60 inches'
    ],
    commonPitfalls: 'Assuming the step is 30 inches only, or moving the center rank.',
    memoryRule: '🎯 "45-Inch Shift": 30 + 15 = 45 inches total movement per moving rank.',
    practiceVariant: {
      id: 'var_dr_khuli_line',
      topic: 'khuli_line_chal',
      topicTitle: 'Khuli Line Chal (Open Order) Rank Shifting Distance',
      question: 'What total ground distance does the front rank cover when executing the command "Khuli Line Chal"?',
      options: ['30 inches', '45 inches', '60 inches', '75 inches'],
      answer: '45 inches',
      explanation: 'Khuli Line Chal involves taking 1 full step (30 in) plus 1 half step (15 in), totaling 45 inches.'
    }
  },

  tham_command_foot: {
    topicTitle: 'Halt (Tham) Executive Command Foot Placement',
    doctrine: 'In military drill, the word of command to Halt ("THAM") must be delivered at the precise moment to ensure squad uniformity. The executive command "THAM" is ALWAYS called as the left foot strikes the ground. Upon hearing "THAM", the cadet takes one full check pace forward with the right foot (completing the pace), brings the left foot smartly into Savdhan without heel scuffing, and freezes all movement.',
    keySpecs: [
      'Command Foot: Executive command "THAM" is given on the LEFT foot',
      'Check Pace: Right foot completes its 30-inch pace',
      'Final Action: Left foot lifted 6 inches and stamped beside right foot into Savdhan'
    ],
    commonPitfalls: 'Calling "THAM" on the right foot, which causes stumbling and ragged halts.',
    memoryRule: '🎯 "Left Foot Tham": Call on the Left, check with the Right, slam the Left.',
    practiceVariant: {
      id: 'var_dr_tham',
      topic: 'tham_command_foot',
      topicTitle: 'Halt (Tham) Executive Command Foot Placement',
      question: 'During quick march on the parade ground, on which foot must the executive command "THAM" be given?',
      options: [
        'On the left foot as it touches ground',
        'On the right foot as it touches ground',
        'On either foot alternately',
        'While both feet are airborne'
      ],
      answer: 'On the left foot as it touches ground',
      explanation: 'The command "THAM" is timed precisely as the left foot hits the ground, allowing a 1-2 check halt.'
    }
  },

  salute_marching_paces: {
    topicTitle: 'Saluting on the March: Pace Holding Count',
    doctrine: 'Saluting while marching (Samne Salute, Dahine Salute, Bayen Salute) requires rigid timing. The executive command is called on the left foot. The cadet takes one check pace with the right foot, raises the right hand smartly to the forehead in the salute position on the next left foot, and maintains the salute held firmly for exactly two full marching paces. On the third pace, the arm is snapped smartly down to the side seam, immediately resuming the normal arm swing.',
    keySpecs: [
      'Salute Duration: Held firmly for exactly 2 paces',
      'Hand Position: Tip of right forefinger 1 inch above right eyebrow',
      'Arm Swing: Resumes immediately on the third pace'
    ],
    commonPitfalls: 'Holding the salute for 3 or 4 paces, or dropping the hand lazily.',
    memoryRule: '🎯 "Two-Pace Salute": Up, hold for two full paces, snap down.',
    practiceVariant: {
      id: 'var_dr_salute',
      topic: 'salute_marching_paces',
      topicTitle: 'Saluting on the March: Pace Holding Count',
      question: 'When performing a salute to the front on the march (Samne Salute), for how many full paces is the salute held?',
      options: ['1 pace', '2 paces', '3 paces', '4 paces'],
      answer: '2 paces',
      explanation: 'In marching drill, the salute is snapped up and held rigidly for two full paces before returning to the arm swing.'
    }
  },

  // ═══ WEAPON TRAINING TOPICS ═══
  deluxe_rifle_specs: {
    topicTitle: '.22 Deluxe Rifle Specifications & Calibre',
    doctrine: 'The .22 Deluxe Rifle is the standard precision rimfire training arm of the National Cadet Corps. It fires standard .22 Long Rifle (LR) rimfire ammunition with a bullet diameter of .22 inch (5.58 mm). It has an overall length of 43 inches and a barrel length of 24.5 inches. Its internal box magazine holds 5 rounds. The effective tactical training range is 25 yards, with a maximum range of approximately 1,700 yards at 33 degrees elevation. Muzzle velocity is approximately 1,030 feet per second.',
    keySpecs: [
      'Calibre: .22 inch (5.58 mm rimfire)',
      'Overall Length: 43 inches (Deluxe model)',
      'Magazine Capacity: 5 rounds',
      'Effective Range: 25 yards',
      'Muzzle Velocity: 1,030 ft/sec'
    ],
    commonPitfalls: 'Confusing the .22 Deluxe (5 rounds, 43 in) with the .22 Mk IV (10 rounds, 45 in), or assuming effective range is 100 yds.',
    memoryRule: '🎯 "Deluxe 5-43-25": 5 rounds, 43 inches length, 25 yards effective range.',
    practiceVariant: {
      id: 'var_wt_deluxe',
      topic: 'deluxe_rifle_specs',
      topicTitle: '.22 Deluxe Rifle Specifications & Calibre',
      question: 'What is the standard magazine capacity and effective range of the NCC .22 Deluxe Rifle?',
      options: [
        '5 rounds, 25 yards',
        '10 rounds, 50 yards',
        '20 rounds, 100 yards',
        '5 rounds, 100 yards'
      ],
      answer: '5 rounds, 25 yards',
      explanation: 'The .22 Deluxe Rifle has an internal box magazine holding 5 rounds, with an effective zeroing range of 25 yards.'
    }
  },

  shooting_fundamentals_hat: {
    topicTitle: 'Fundamental Marksmanship Trinity: HAT Rule',
    doctrine: 'Precision marksmanship rests upon the unbreakable military trinity known by the acronym HAT: Hold, Aim, and Trigger Operation. 1. Hold (Majboot Pakad): The rifle must be held firmly with both hands, butt pressed securely into the shoulder hollow, cheek welded comfortably to the comb without straining. 2. Aim (Durust Shisht): Alignment of the firer’s eye, center of the backsight U/notch, and tip of the foresight blade on the target aiming mark. 3. Trigger Operation (Durust Trigger Dabav): Smooth, continuous rearward pressure using the index finger pad without jerking or flinching.',
    keySpecs: [
      'H - Good Hold: Firm grip, natural point of aim, consistent shoulder weld',
      'A - Good Aim: Eye through backsight notch to foresight tip on point of aim',
      'T - Good Trigger Operation: Gentle, progressive squeeze without snatching'
    ],
    commonPitfalls: 'Jerking the trigger at the moment of firing, or blinking eyes before bullet departure.',
    memoryRule: '🎯 "HAT - Hold, Aim, Trigger": Without all three in harmony, precision grouping is impossible.',
    practiceVariant: {
      id: 'var_wt_hat',
      topic: 'shooting_fundamentals_hat',
      topicTitle: 'Fundamental Marksmanship Trinity: HAT Rule',
      question: 'In NCC marksmanship doctrine, what does the fundamental acronym "HAT" represent?',
      options: [
        'Good Hold, Good Aim, Good Trigger Operation',
        'High Altitude Training',
        'Head Alignment, Arm Tension, Target Lock',
        'Heavy Artillery Tactics'
      ],
      answer: 'Good Hold, Good Aim, Good Trigger Operation',
      explanation: 'HAT summarizes the three essentials of shooting: Hold firmly, Aim correctly, and Operate the trigger smoothly.'
    }
  },

  mpi_zeroing: {
    topicTitle: 'Mean Point of Impact (MPI) & Grouping Analysis',
    doctrine: 'The Mean Point of Impact (MPI) is the calculated mathematical center of a shot group fired at a target. In zeroing practice, a cadet fires 5 deliberate rounds at a 25-yard target. To determine MPI, draw a horizontal line between the two highest and two lowest shots, and a vertical line between the two leftmost and two rightmost shots. The intersection of these lines is the MPI. If the MPI is offset from the target bullseye, sight adjustments (windage and elevation) are applied to align the sights to the weapon barrel.',
    keySpecs: [
      'Definition: The central point of a cluster of fired shots',
      'Calculation: Intersection of horizontal and vertical median axes across the shot group',
      'Marksman Standard: 5-shot grouping within a 1-inch circle at 25 yards'
    ],
    commonPitfalls: 'Confusing MPI with the single best bullseye hit or individual shot coordinates.',
    memoryRule: '🎯 "MPI = Geometric Center": The intersecting midpoint of your 5-shot grouping.',
    practiceVariant: {
      id: 'var_wt_mpi',
      topic: 'mpi_zeroing',
      topicTitle: 'Mean Point of Impact (MPI) & Grouping Analysis',
      question: 'When zeroing a rifle on the firing range, how is the Mean Point of Impact (MPI) defined?',
      options: [
        'The exact mathematical center point of a group of fired shots',
        'The highest bullet hole on the target paper',
        'The total distance between extreme bullet holes',
        'The first shot fired from a cold barrel'
      ],
      answer: 'The exact mathematical center point of a group of fired shots',
      explanation: 'MPI represents the center of the shot group, used to adjust weapon sights to true center.'
    }
  },

  canting_rifle_effect: {
    topicTitle: 'Rifle Canting & Ballistic Trajectory Deviation',
    doctrine: 'Canting occurs when the shooter tilts the rifle sideways along its longitudinal axis rather than keeping the sight blade vertical. Canting introduces serious ballistic errors: because the sight is no longer directly above the bore axis, gravity and muzzle elevation combine to pull the bullet downward and in the direction of the tilt. If a firer cants the rifle to the right, the bullet strikes LOW and RIGHT. If canted to the left, the bullet strikes LOW and LEFT.',
    keySpecs: [
      'Cant Right: Bullet impact shifts LOW and RIGHT',
      'Cant Left: Bullet impact shifts LOW and LEFT',
      'Prevention: Keep foresight blade perpendicular to horizontal horizon'
    ],
    commonPitfalls: 'Believing that canting causes the bullet to rise, or that it only causes horizontal deflection.',
    memoryRule: '🎯 "Cant Pulls Down and Toward": Tilted to the right = strikes low and right.',
    practiceVariant: {
      id: 'var_wt_canting',
      topic: 'canting_rifle_effect',
      topicTitle: 'Rifle Canting & Ballistic Trajectory Deviation',
      question: 'What happens to the point of impact on the target when a firer accidentally cants the rifle to the right?',
      options: [
        'Bullet strikes low and right',
        'Bullet strikes high and right',
        'Bullet strikes low and left',
        'Bullet continues to strike dead center'
      ],
      answer: 'Bullet strikes low and right',
      explanation: 'Canting causes the projectile to drop lower and drift directly toward the side of the tilt.'
    }
  },

  // ═══ MAP READING TOPICS ═══
  three_norths: {
    topicTitle: 'The Three Norths: True North, Magnetic North & Grid North',
    doctrine: 'In military topography and navigation, three separate North directions are recognized: 1. True North (TN): The direction to the geographical North Pole where all lines of longitude converge; it is permanent and unchangeable. 2. Magnetic North (MN): The direction indicated by the needle of a magnetic compass, directed toward the magnetic pole (which drifts annually). 3. Grid North (GN): The direction of the vertical grid lines running up a topographical map. The difference between True North and Magnetic North is Magnetic Declination; the difference between Grid North and Magnetic North is Magnetic Variation (MV).',
    keySpecs: [
      'True North (TN): Direction to Earth geographical North Pole',
      'Magnetic North (MN): Direction pointed to by compass needle',
      'Grid North (GN): Direction of vertical grid lines printed on the map'
    ],
    commonPitfalls: 'Believing compass needles point to True North or Grid North.',
    memoryRule: '🎯 "TMG Norths": True (Earth), Magnetic (Compass), Grid (Map Lines).',
    practiceVariant: {
      id: 'var_mr_norths',
      topic: 'three_norths',
      topicTitle: 'The Three Norths: True North, Magnetic North & Grid North',
      question: 'Which of the following represents the three distinct types of North utilized in military navigation?',
      options: [
        'True North, Magnetic North, Grid North',
        'Polar North, Solar North, Field North',
        'Axial North, Compass North, Terrain North',
        'Prime North, Auxiliary North, Local North'
      ],
      answer: 'True North, Magnetic North, Grid North',
      explanation: 'Military terrain navigation is based upon the triad of True North, Magnetic North, and Grid North.'
    }
  },

  back_bearing_calculation: {
    topicTitle: 'Back Bearing Formula & 180-Degree Reciprocal Rule',
    doctrine: 'Back Bearing (BB) is the exact opposite direction (reciprocal) of a Forward Bearing (FB). It represents the angle looking back along the same transit line. The military calculation rule is absolute: 1. If Forward Bearing is LESS than 180 degrees: ADD 180 degrees (BB = FB + 180°). 2. If Forward Bearing is GREATER than 180 degrees: SUBTRACT 180 degrees (BB = FB - 180°). Example: FB = 065° -> BB = 65 + 180 = 245°. Example: FB = 315° -> BB = 315 - 180 = 135°.',
    keySpecs: [
      'If FB < 180°: BB = FB + 180°',
      'If FB > 180°: BB = FB - 180°',
      'Difference between FB and BB is ALWAYS exactly 180°'
    ],
    commonPitfalls: 'Adding 180° when the bearing is already above 180°, resulting in invalid angles > 360°.',
    memoryRule: '🎯 "Under 180 ADD, Over 180 SUBTRACT": Always keep your bearing within 000° to 360°.',
    practiceVariant: {
      id: 'var_mr_back_bearing',
      topic: 'back_bearing_calculation',
      topicTitle: 'Back Bearing Formula & 180-Degree Reciprocal Rule',
      question: 'If a patrol compass reading records a Forward Bearing of 075 degrees, what is the correct Back Bearing?',
      options: ['150 degrees', '255 degrees', '195 degrees', '300 degrees'],
      answer: '255 degrees',
      explanation: 'Since 075° is less than 180°, add 180°: 075° + 180° = 255°.'
    }
  },

  resection_method: {
    topicTitle: 'Resection Method: Locating Unknown Position via Landmarks',
    doctrine: 'Resection is the military field method used by a commander or scout to determine their exact unknown position on a map. The observer selects two or three prominent, identifiable terrain features visible on both the ground and the map (e.g. temple spire, bridge, hill peak). Using a Prismatic Compass, magnetic bearings to these landmarks are measured and converted to grid bearings. Back bearings are then computed and drawn backward from the landmarks on the map. The point where the rays intersect is the observer’s exact position.',
    keySpecs: [
      'Purpose: Determine own unknown position on the map',
      'Requirement: 2 or 3 visible landmarks mapped on the sheet',
      'Method: Shoot bearings, calculate back-bearings, draw lines to find the intersection point'
    ],
    commonPitfalls: 'Confusing Resection (finding own position) with Intersection (finding an enemy position).',
    memoryRule: '🎯 "RE-section = RE-find YOURSELF": Back-bearings from known landmarks intersect on YOU.',
    practiceVariant: {
      id: 'var_mr_resection',
      topic: 'resection_method',
      topicTitle: 'Resection Method: Locating Unknown Position via Landmarks',
      question: 'What is the primary operational objective of the Resection method in field map reading?',
      options: [
        'Locating own unknown position on the map using compass back-bearings to known landmarks',
        'Determining enemy bunker locations through acoustic triangulation',
        'Measuring gradient elevation between two contour lines',
        'Calculating vehicle fuel consumption across rough terrain'
      ],
      answer: 'Locating own unknown position on the map using compass back-bearings to known landmarks',
      explanation: 'Resection shoots back-bearings from 2-3 prominent landmarks to intersect at the observer’s exact location.'
    }
  },

  six_figure_grid: {
    topicTitle: '6-Figure Grid Reference & 100-Meter Precision',
    doctrine: 'A military grid coordinate pinpoints physical locations on topographical maps. Maps are divided into 1 km squares by vertical Eastings and horizontal Northings. A 4-figure grid reference designates a 1,000 meter (1 km) square. To pinpoint a target within 100 meters, a 6-figure grid reference is used by mentally dividing each square into 10 tenths. The reading order is strictly: "Along the corridor and up the stairs" — Eastings first (3 digits), then Northings (3 digits).',
    keySpecs: [
      '4-figure reference: Locates within 1,000 meters (1 km² square)',
      '6-figure reference: Locates within 100 meters precision',
      'Reading order: Eastings (vertical lines read left to right), then Northings (horizontal lines read bottom to top)'
    ],
    commonPitfalls: 'Reading Northings before Eastings, or confusing 4-figure (1 km) with 6-figure (100 m) precision.',
    memoryRule: '🎯 "Corridor then Stairs": Eastings first, Northings second. 6 figures = 100 meters.',
    practiceVariant: {
      id: 'var_mr_grid_ref',
      topic: 'six_figure_grid',
      topicTitle: '6-Figure Grid Reference & 100-Meter Precision',
      question: 'A military 6-figure grid reference provides positional accuracy on the ground within:',
      options: ['1,000 meters', '500 meters', '100 meters', '10 meters'],
      answer: '100 meters',
      explanation: 'A 4-figure grid pinpoints a 1,000-meter square; adding two tenths digits narrows position to 100 meters.'
    }
  },

  // ═══ GENERAL NCC / LEADERSHIP / FIRST AID / FIELDCRAFT ═══
  fieldcraft_visibility: {
    topicTitle: 'Why Things Are Seen: The 6 "S" Factors of Camouflage',
    doctrine: 'In battlefield fieldcraft, understanding why objects become visible to enemy observation is essential for survival. Military doctrine groups the reasons objects are seen into the famous "6 S and 1 M" factors: Shape, Shine, Shadow, Silhouette, Spacing, Surface, and Movement. Movement is the single quickest giveaway to enemy eyes. Any reflection of sunlight from watch glasses, binoculars, or rifle barrels (Shine) reveals positions instantly. Straight lines and unnatural regularities (Shape) betray man-made positions against natural foliage.',
    keySpecs: [
      'Shape: Unnatural regular geometric outlines stand out against nature',
      'Shine: Light reflection from metal, glass, or oily skin',
      'Shadow: Deep unnatural shadows cast under harsh daylight',
      'Silhouette: Standing against open skyline or light background',
      'Spacing: Unnatural regular intervals between soldiers or vehicles',
      'Movement: Any sudden or rapid motion immediately catches the eye'
    ],
    commonPitfalls: 'Neglecting shine from polished boots, belt buckles, or spectacles on patrol.',
    memoryRule: '🎯 "6 S + Movement": Shape, Shine, Shadow, Silhouette, Spacing, Surface + Movement.',
    practiceVariant: {
      id: 'var_fc_visibility',
      topic: 'fieldcraft_visibility',
      topicTitle: 'Why Things Are Seen: The 6 "S" Factors of Camouflage',
      question: 'In NCC fieldcraft doctrine, which factor is considered the quickest to reveal a soldier’s concealed position?',
      options: ['Movement', 'Uniform color', 'Body temperature', 'Boots size'],
      answer: 'Movement',
      explanation: 'The human eye is genetically attuned to motion; sudden or jerky movement instantly breaks camouflage.'
    }
  },

  first_aid_cpr: {
    topicTitle: 'Cardiopulmonary Resuscitation (CPR) & Adult Protocols',
    doctrine: 'CPR is the critical life-support intervention for non-breathing cardiac arrest casualties. Current standardized military and civilian guidelines mandate a chest compression to rescue breath ratio of 30:2 for adult casualties. The rescuer places the heel of one hand in the center of the chest (lower half of sternum) with the other hand interlocked above it. Compressions are delivered at a rate of 100 to 120 compressions per minute to a depth of 2 to 2.4 inches (5 to 6 cm), allowing complete chest recoil between compressions.',
    keySpecs: [
      'Compression-to-breath ratio: 30 chest compressions followed by 2 rescue breaths (30:2)',
      'Rate: 100 to 120 compressions per minute',
      'Depth: 2 to 2.4 inches (5 to 6 cm) in adults',
      'Sequence: Check Danger, Response, Airway, Breathing (DRAB), then start compressions'
    ],
    commonPitfalls: 'Using obsolete 15:2 ratios for adults, compressing too slowly, or failing to allow full chest recoil.',
    memoryRule: '🎯 "30 compressions, 2 breaths": Push hard, push fast at 100-120 bpm to "Stayin\' Alive".',
    practiceVariant: {
      id: 'var_fa_cpr',
      topic: 'first_aid_cpr',
      topicTitle: 'Cardiopulmonary Resuscitation (CPR) & Adult Protocols',
      question: 'What is the universally recognized compression-to-ventilation ratio for adult CPR before medical evacuation?',
      options: ['15:2', '30:2', '50:5', '10:1'],
      answer: '30:2',
      explanation: 'Standard adult CPR guidelines dictate 30 chest compressions followed by 2 ventilations.'
    }
  },

  ncc_act_history: {
    topicTitle: 'National Cadet Corps Act 1948 & Kunzru Committee',
    doctrine: 'The National Cadet Corps was formally constituted under the National Cadet Corps Act XXXI of 1948, passed by the Indian Constituent Assembly on 15 July 1948. Its creation was the direct result of the recommendations of the Pandit H.N. Kunzru Committee, appointed in 1946 to conceptualize a nationwide youth organization to inculcate discipline and leadership. The NCC superseded the earlier University Officers Training Corps (UOTC). Its official motto "Unity and Discipline" (एकता और अनुशासन) was adopted on 23 December 1957.',
    keySpecs: [
      'Founding Act: National Cadet Corps Act XXXI of 1948',
      'Architect Committee: Pandit H.N. Kunzru Committee (1946)',
      'Official Inception: 15 July 1948',
      'Motto: "Unity and Discipline" (Adopted 23 December 1957)'
    ],
    commonPitfalls: 'Confusing the NCC Act of 1948 with the Army Act of 1950 or the Defense of India Act.',
    memoryRule: '🎯 "1948 Kunzru Act": Born in 1948 from the Kunzru Committee with Unity and Discipline.',
    practiceVariant: {
      id: 'var_ncc_act',
      topic: 'ncc_act_history',
      topicTitle: 'National Cadet Corps Act 1948 & Kunzru Committee',
      question: 'On whose committee recommendations was the National Cadet Corps established under the 1948 Act?',
      options: [
        'Pandit H.N. Kunzru Committee',
        'Kothari Commission',
        'Sardar Patel Defense Committee',
        'Radhakrishnan Commission'
      ],
      answer: 'Pandit H.N. Kunzru Committee',
      explanation: 'The Kunzru Committee formulated the blueprint that led directly to the enactment of the NCC Act of 1948.'
    }
  }
};

// ═══ MASTER LEVEL QUESTION BANK ═══
export const DOMAIN_LEVEL_QUESTIONS = {
  drill: {
    level1: [
      {
        id: 'dr_l1_1',
        topic: 'savdhan_stance',
        topicTitle: 'Savdhan Foot Geometry',
        question: 'What is the precise angle formed between the boots in the Savdhan (Attention) position?',
        options: ['15 degrees', '30 degrees', '45 degrees', '60 degrees'],
        answer: '30 degrees',
        explanation: 'In Savdhan, heels must be firmly joined together with feet turned outwards equally at an angle of 30 degrees.'
      },
      {
        id: 'dr_l1_2',
        topic: 'vishram_stance',
        topicTitle: 'Vishram Separation Distance',
        question: 'What is the heel-to-heel separation distance in the Vishram (At Ease) position?',
        options: ['6 inches', '10 inches', '12 inches', '18 inches'],
        answer: '12 inches',
        explanation: 'In Vishram, the left foot is lifted 6 inches and placed 12 inches away from the right heel.'
      },
      {
        id: 'dr_l1_3',
        topic: 'word_of_command',
        topicTitle: 'Command Structure',
        question: 'A military word of command is divided into which two critical parts?',
        options: [
          'Warning and Execution',
          'Cautionary Command and Executive Command',
          'Primary Signal and Secondary Movement',
          'Direction and Timing'
        ],
        answer: 'Cautionary Command and Executive Command',
        explanation: 'A word of command consists of the Cautionary (Shetavani) to alert the squad, and Executive (Karyavahi) to trigger instant execution.'
      },
      {
        id: 'dr_l1_4',
        topic: 'piche_mud_turn',
        topicTitle: 'Piche Mud Rotation',
        question: 'Through which side and how many degrees do you turn on the command "Piche Mud" (About Turn)?',
        options: [
          '180 degrees via the right side',
          '180 degrees via the left side',
          '90 degrees via the right side',
          '360 degrees full rotation'
        ],
        answer: '180 degrees via the right side',
        explanation: 'About turn (Piche Mud) is always executed 180 degrees clockwise via the right side.'
      },
      {
        id: 'dr_l1_5',
        topic: 'cadence_marching',
        topicTitle: 'SW Tej Chal Cadence',
        question: 'What is the marching cadence (pace per minute) for NCC SW (Senior Wing Girl Cadets) in Tej Chal?',
        options: ['100 bpm', '110 bpm', '116 bpm', '120 bpm'],
        answer: '110 bpm',
        explanation: 'NCC Senior Wing Girl Cadets march at 110 steps per minute; SD Boy Cadets march at 116 steps per minute.'
      }
    ],
    level2: [
      {
        id: 'dr_l2_1',
        topic: 'khuli_line_chal',
        topicTitle: 'Khuli Line Chal Distance',
        question: 'What total ground distance does the front rank shift during the "Khuli Line Chal" command?',
        options: ['30 inches', '45 inches', '60 inches', '75 inches'],
        answer: '45 inches',
        explanation: 'Khuli Line Chal involves taking one full step of 30 inches and one half step of 15 inches, totaling 45 inches.'
      },
      {
        id: 'dr_l2_2',
        topic: 'cadence_marching',
        topicTitle: 'Rifle Regiment Cadence',
        question: 'What is the step cadence of Rifle Regiments (e.g. Rajputana Rifles) in Quick March compared to regular infantry?',
        options: ['120 bpm vs 116 bpm', '140 bpm vs 120 bpm', '135 bpm vs 110 bpm', '150 bpm vs 130 bpm'],
        answer: '140 bpm vs 120 bpm',
        explanation: 'Rifle regiments march at a rapid assault cadence of 140 paces per minute, compared to 120 paces for regular infantry.'
      },
      {
        id: 'dr_l2_3',
        topic: 'tham_command_foot',
        topicTitle: 'Tham Command Placement',
        question: 'On which foot is the executive command "THAM" (Halt) given during Quick March?',
        options: ['On the right foot as it touches ground', 'On the left foot as it touches ground', 'Either foot', 'Between steps'],
        answer: 'On the left foot as it touches ground',
        explanation: 'The executive command "THAM" is called as the left foot strikes the ground, completing on the right foot check.'
      },
      {
        id: 'dr_l2_4',
        topic: 'cadence_marching',
        topicTitle: 'Slow March Cadence',
        question: 'What is the cadence of Dhire Chal (Slow March) in ceremonial military parades?',
        options: ['50 paces per minute', '60 paces per minute', '70 paces per minute', '80 paces per minute'],
        answer: '70 paces per minute',
        explanation: 'Ceremonial slow march (Dhire Chal) is executed at exactly 70 paces per minute with straight pointed toes.'
      },
      {
        id: 'dr_l2_5',
        topic: 'salute_marching_paces',
        topicTitle: 'Saluting Pace Count',
        question: 'During ceremonial parade salute to the front (Samne Salute), for how many paces is the salute held?',
        options: ['2 paces', '3 paces', '4 paces', '5 paces'],
        answer: '2 paces',
        explanation: 'During salute on the march, the salute is held firmly for two full marching paces before returning to the arm swing.'
      }
    ],
    level3: [
      {
        id: 'dr_l3_1',
        topic: 'salute_marching_paces',
        topicTitle: 'General Salute VIP Protocol',
        question: 'When a VIP of rank Major General or equivalent inspects a Guard of Honour, what salute is presented?',
        options: ['Rashtriya Salute', 'General Salute', 'Salami Shastra', 'Shok Shastra'],
        answer: 'General Salute',
        explanation: 'Major Generals and above are entitled to the General Salute with the bugle call or band accompaniment.'
      },
      {
        id: 'dr_l3_2',
        topic: 'khuli_line_chal',
        topicTitle: 'Squad Sizing Standards',
        question: 'In squad drill sizing, how are cadets arranged from right to left?',
        options: [
          'Tallest on the right, shortest in the center, second tallest on the left',
          'Shortest on the right to tallest on the left',
          'Equal height distribution across all ranks',
          'Alphabetical order'
        ],
        answer: 'Tallest on the right, shortest in the center, second tallest on the left',
        explanation: 'The military squad sizing rule places the tallest on the flanks (right and left) and the shortest cadets in the center.'
      },
      {
        id: 'dr_l3_3',
        topic: 'khuli_line_chal',
        topicTitle: 'Rank Interval Spacing',
        question: 'What is the required interval between three ranks when drawn up in Line (Khuli Line)?',
        options: ['30 inches', '60 inches', '45 inches', '75 inches'],
        answer: '60 inches',
        explanation: 'In Khuli Line, the spacing between front and rear ranks expands to 60 inches to allow inspection officers to march through.'
      },
      {
        id: 'dr_l3_4',
        topic: 'savdhan_stance',
        topicTitle: 'Bazu Shastra Order Arms',
        question: 'Under what tactical conditions is arms drill executed at "Bazu Shastra" (Order Arms)?',
        options: ['On parade ground inspection', 'At the halt when resting with rifle at the right side', 'While crossing obstacles', 'During sentry duty at night'],
        answer: 'At the halt when resting with rifle at the right side',
        explanation: 'Bazu Shastra is the standard position of the rifle at the halt corresponding to Savdhan.'
      },
      {
        id: 'dr_l3_5',
        topic: 'salute_marching_paces',
        topicTitle: 'Shok Shastra Funeral Drill',
        question: 'During ceremonial funeral drill (Shok Shastra), what is the direction of the rifle muzzle?',
        options: ['Pointing straight up', 'Reversed and pointing downwards resting on the left boot', 'Slung over the shoulder', 'Held horizontal at waist'],
        answer: 'Reversed and pointing downwards resting on the left boot',
        explanation: 'In Shok Shastra (Reverse Arms), the rifle muzzle points down towards the left boot with cadet heads bowed.'
      }
    ]
  },

  weapon_training: {
    level1: [
      {
        id: 'wt_l1_1',
        topic: 'deluxe_rifle_specs',
        topicTitle: '.22 Deluxe Rifle Calibre',
        question: 'What is the caliber of the standard NCC service training rifle (.22 Deluxe)?',
        options: ['5.56 mm', '.22 inch (5.58 mm)', '7.62 mm', '9 mm'],
        answer: '.22 inch (5.58 mm)',
        explanation: 'The standard NCC training rifle is caliber .22 inch (No. II Mk IV or Deluxe).'
      },
      {
        id: 'wt_l1_2',
        topic: 'deluxe_rifle_specs',
        topicTitle: '.22 Deluxe Effective Range',
        question: 'What is the effective range of the .22 Deluxe Rifle used in NCC marksmanship?',
        options: ['25 yards', '50 yards', '100 yards', '300 yards'],
        answer: '25 yards',
        explanation: 'The effective tactical target range of the .22 Deluxe rifle is 25 yards.'
      },
      {
        id: 'wt_l1_3',
        topic: 'shooting_fundamentals_hat',
        topicTitle: 'Marksmanship Trinity HAT',
        question: 'What are the three fundamental rules of good shooting (Marksmanship Trinity)?',
        options: [
          'Good Position, Rapid Loading, Fast Sighting',
          'Good Hold, Good Aim, Good Trigger Operation (HAT)',
          'Breath Holding, Quick Release, Double Tap',
          'Clean Barrel, New Ammo, Eye Blink'
        ],
        answer: 'Good Hold, Good Aim, Good Trigger Operation (HAT)',
        explanation: 'HAT: H - Holding firmly, A - Aiming correctly, T - Trigger operation smooth and progressive.'
      },
      {
        id: 'wt_l1_4',
        topic: 'deluxe_rifle_specs',
        topicTitle: '.22 Deluxe Magazine Capacity',
        question: 'What is the magazine capacity of the .22 Deluxe Rifle?',
        options: ['5 rounds', '10 rounds', '20 rounds', '30 rounds'],
        answer: '5 rounds',
        explanation: 'The .22 Deluxe Rifle features an internal box magazine holding 5 rounds (the .22 Mk IV holds 10 or single-shot).'
      },
      {
        id: 'wt_l1_5',
        topic: 'deluxe_rifle_specs',
        topicTitle: '.22 Deluxe Overall Length',
        question: 'What is the length of the .22 Deluxe Rifle?',
        options: ['38 inches', '43 inches', '48 inches', '52 inches'],
        answer: '43 inches',
        explanation: 'The standard .22 Deluxe Rifle measures 43 inches in total length.'
      }
    ],
    level2: [
      {
        id: 'wt_l2_1',
        topic: 'mpi_zeroing',
        topicTitle: 'Mean Point of Impact MPI',
        question: 'What is the Mean Point of Impact (MPI) in weapon zeroing?',
        options: [
          'The exact center point of a group of fired shots',
          'The first bullet to strike the target',
          'The maximum range point of the bullet',
          'The deflection caused by crosswind'
        ],
        answer: 'The exact center point of a group of fired shots',
        explanation: 'MPI is the central point of a shot grouping, calculated by finding the intersecting horizontal and vertical midpoints.'
      },
      {
        id: 'wt_l2_2',
        topic: 'shooting_fundamentals_hat',
        topicTitle: 'Trigger Pull Weight',
        question: 'What is the trigger pressure requirement for a correctly adjusted .22 rifle?',
        options: ['1 to 1.5 lbs', '3 to 3.5 lbs', '5 to 6 lbs', '8 to 10 lbs'],
        answer: '3 to 3.5 lbs',
        explanation: 'The first and second pull total trigger pressure for the .22 Deluxe is calibrated at 3 to 3.5 lbs.'
      },
      {
        id: 'wt_l2_3',
        topic: 'canting_rifle_effect',
        topicTitle: 'Rifle Canting Trajectory',
        question: 'What happens to the point of impact when a shooter cants (tilts) the rifle to the right?',
        options: [
          'Bullet strikes high and right',
          'Bullet strikes low and right',
          'Bullet strikes high and left',
          'No change in impact point'
        ],
        answer: 'Bullet strikes low and right',
        explanation: 'Canting causes the bullet trajectory to fall both low and towards the direction of the cant (low and right).'
      },
      {
        id: 'wt_l2_4',
        topic: 'mpi_zeroing',
        topicTitle: 'Marksman Classification Standards',
        question: 'What is the standard grouping size target standard at 25 yards for classification as Marksman?',
        options: ['1 inch group or less', '2 inch group', '3 inch group', '4 inch group'],
        answer: '1 inch group or less',
        explanation: 'A 5-shot grouping contained within a 1-inch diameter circle qualifies a cadet for the coveted Marksman Badge.'
      },
      {
        id: 'wt_l2_5',
        topic: 'deluxe_rifle_specs',
        topicTitle: '.22 Deluxe Muzzle Velocity',
        question: 'What is the muzzle velocity of the .22 Deluxe Rifle with standard ammunition?',
        options: ['1,030 ft/sec', '2,700 ft/sec', '3,200 ft/sec', '800 ft/sec'],
        answer: '1,030 ft/sec',
        explanation: 'Standard .22 rimfire ammunition generates a subsonic muzzle velocity of approximately 1,030 feet per second.'
      }
    ],
    level3: [
      {
        id: 'wt_l3_1',
        topic: 'shooting_fundamentals_hat',
        topicTitle: 'Misfire Immediate Action',
        question: 'What is the immediate action procedure (IA) in the event of a misfire on the firing line?',
        options: [
          'Instantly open the bolt and look down the barrel',
          'Keep rifle pointing at target, wait 5 seconds, cock action and inspect chamber',
          'Discard rifle and inform Range Safety Officer immediately',
          'Strike bolt handle with boot'
        ],
        answer: 'Keep rifle pointing at target, wait 5 seconds, cock action and inspect chamber',
        explanation: 'On a misfire (hangfire risk), keep muzzle pointed downrange for 5 seconds before gently cycling the bolt to extract.'
      },
      {
        id: 'wt_l3_2',
        topic: 'deluxe_rifle_specs',
        topicTitle: '7.62 mm SLR Combat Range',
        question: 'What is the calibre and effective range of the 7.62 mm SLR (Self Loading Rifle) used in senior training?',
        options: ['7.62 mm, 300 yards', '5.56 mm, 400 meters', '7.62 mm, 500 yards', '9 mm, 50 meters'],
        answer: '7.62 mm, 300 yards',
        explanation: 'The 7.62 mm 1A1 SLR has an effective combat range of 300 yards (275 meters).'
      },
      {
        id: 'wt_l3_3',
        topic: 'mpi_zeroing',
        topicTitle: 'Zeroing Practice Rounds Count',
        question: 'How many rounds are fired in a standard Zeroing Application practice in NCC firing competitions?',
        options: ['3 rounds', '5 rounds', '10 rounds', '15 rounds'],
        answer: '5 rounds',
        explanation: 'Zeroing is conducted with 5 single-round deliberate shots to plot the MPI and adjust foresight/backsight blades.'
      },
      {
        id: 'wt_l3_4',
        topic: 'deluxe_rifle_specs',
        topicTitle: 'Weapon Maintenance Oil OX-13',
        question: 'What cleaning oil is officially prescribed for weapon preservation in military armouries?',
        options: ['Diesel fuel', 'Oil Lubricating (OX-13 / Oil PX-4)', 'Vegetable oil', 'Brake fluid'],
        answer: 'Oil Lubricating (OX-13 / Oil PX-4)',
        explanation: 'Military weapons are maintained using standardized mineral preservative Oil Lubricating (OX-13/PX-4).'
      },
      {
        id: 'wt_l3_5',
        topic: 'shooting_fundamentals_hat',
        topicTitle: 'Khali Kar Safety Command',
        question: 'What safety clearance command must be issued by the Range Officer prior to inspecting weapons after firing?',
        options: ['"Khali Kar"', '"Fire"', '"Load"', '"Halt"'],
        answer: '"Khali Kar"',
        explanation: '"Khali Kar" (Clear Weapons) requires cadets to open bolt, remove magazine, and verify chamber is clear before review.'
      }
    ]
  },

  map_reading: {
    level1: [
      {
        id: 'mr_l1_1',
        topic: 'three_norths',
        topicTitle: 'The Three Norths',
        question: 'What are the three distinct kinds of North recognized in military navigation?',
        options: [
          'True North, Magnetic North, Grid North',
          'Polar North, Solar North, Ground North',
          'East North, West North, Center North',
          'Compass North, Sun North, Star North'
        ],
        answer: 'True North, Magnetic North, Grid North',
        explanation: 'The three military norths are True North (geographical pole), Magnetic North (compass needle), and Grid North (map grid lines).'
      },
      {
        id: 'mr_l1_2',
        topic: 'six_figure_grid',
        topicTitle: 'Survey Toposheet Scale',
        question: 'What is the scale of the standard Survey of India Topographical Map sheet used in NCC training?',
        options: ['1:10,000', '1:25,000', '1:50,000', '1:100,000'],
        answer: '1:50,000',
        explanation: 'Standard military toposheets are drawn at a scale of 1:50,000 (2 cm on map represents 1 km on ground).'
      },
      {
        id: 'mr_l1_3',
        topic: 'three_norths',
        topicTitle: 'Prismatic Compass Mk III A',
        question: 'What instrument is paired with the Service Protractor to measure and plot bearings on a map?',
        options: ['Theodolite', 'Liquid Prismatic Compass Mk III A', 'Clinometer', 'Speedometer'],
        answer: 'Liquid Prismatic Compass Mk III A',
        explanation: 'Military terrain navigation relies on the Liquid Prismatic Compass and the 6"x2" Service Protractor.'
      },
      {
        id: 'mr_l1_4',
        topic: 'six_figure_grid',
        topicTitle: 'Brown Contour Lines Meaning',
        question: 'What do brown contour lines on a topographical map connect?',
        options: [
          'Points of equal barometric pressure',
          'Points of equal elevation above Mean Sea Level',
          'Forest boundaries',
          'Water streams'
        ],
        answer: 'Points of equal elevation above Mean Sea Level',
        explanation: 'Contours are imaginary lines joining all points on the ground that have the exact same elevation above sea level.'
      },
      {
        id: 'mr_l1_5',
        topic: 'six_figure_grid',
        topicTitle: '6-Figure Grid Accuracy',
        question: 'A 6-figure grid reference pinpoints an exact location on the ground within an accuracy of:',
        options: ['1,000 meters', '500 meters', '100 meters', '10 meters'],
        answer: '100 meters',
        explanation: 'A 4-figure grid pinpoints a 1 km square; a 6-figure grid reference narrows position to an accuracy of 100 meters.'
      }
    ],
    level2: [
      {
        id: 'mr_l2_1',
        topic: 'back_bearing_calculation',
        topicTitle: 'Back Bearing Reciprocal Rule',
        question: 'What is the Back Bearing corresponding to a Forward Bearing of 065 degrees?',
        options: ['130 degrees', '245 degrees', '180 degrees', '335 degrees'],
        answer: '245 degrees',
        explanation: 'If Forward Bearing is less than 180°, add 180°: 065° + 180° = 245°.'
      },
      {
        id: 'mr_l2_2',
        topic: 'three_norths',
        topicTitle: 'Magnetic Variation Conversion',
        question: 'What is the formula to convert Magnetic Bearing (MB) to Grid Bearing (GB) when Magnetic Variation (MV) is 2° West?',
        options: ['GB = MB + MV', 'GB = MB - MV', 'GB = MB * MV', 'GB = 360° - MB'],
        answer: 'GB = MB - MV',
        explanation: 'Westerlies are subtracted: "West is best (add to MB for true), but for Grid from Magnetic with West MV: GB = MB - MV".'
      },
      {
        id: 'mr_l2_3',
        topic: 'six_figure_grid',
        topicTitle: 'Dead Ground Tactical Definition',
        question: 'What is "Dead Ground" in battlefield terrain analysis?',
        options: [
          'Swampy land where vehicles cannot move',
          'Ground hidden from an observer’s direct line of sight due to undulations or crests',
          'Cemetery areas on military maps',
          'Barren desert terrain'
        ],
        answer: 'Ground hidden from an observer’s direct line of sight due to undulations or crests',
        explanation: 'Dead ground is any dip or hollow in the terrain that cannot be seen or engaged with direct flat trajectory fire.'
      },
      {
        id: 'mr_l2_4',
        topic: 'six_figure_grid',
        topicTitle: 'Grid Reading Order Convention',
        question: 'What is the reading order when determining a 6-figure military grid reference?',
        options: [
          'Northings first, then Eastings',
          'Eastings first, then Northings ("Along the corridor and up the stairs")',
          'Highest contour first',
          'Clockwise from top left'
        ],
        answer: 'Eastings first, then Northings ("Along the corridor and up the stairs")',
        explanation: 'Military grid coordinates always read Eastings (vertical grid lines running left-to-right) first, followed by Northings.'
      },
      {
        id: 'mr_l2_5',
        topic: 'six_figure_grid',
        topicTitle: 'Map Distance Conversion',
        question: 'What physical distance does a 2 cm measurement on a 1:50,000 toposheet represent on the ground?',
        options: ['500 meters', '1 kilometer', '2 kilometers', '5 kilometers'],
        answer: '1 kilometer',
        explanation: 'At 1:50,000 scale: 1 cm = 50,000 cm = 500 meters. Therefore, 2 cm = 1,000 meters = 1 kilometer.'
      }
    ],
    level3: [
      {
        id: 'mr_l3_1',
        topic: 'resection_method',
        topicTitle: 'Resection Method Application',
        question: 'What is the Resection method used for in field map reading?',
        options: [
          'Calculating slope gradient using contours',
          'Locating own unknown position on the map by taking compass bearings to 2 or 3 known landmarks',
          'Measuring the width of an unfordable river',
          'Determining the speed of marching troops'
        ],
        answer: 'Locating own unknown position on the map by taking compass bearings to 2 or 3 known landmarks',
        explanation: 'Resection shoots back-bearings from two or more visible landmarks to intersect at the observer’s exact ground position.'
      },
      {
        id: 'mr_l3_2',
        topic: 'six_figure_grid',
        topicTitle: 'Convex vs Concave Slope Contours',
        question: 'How do you distinguish between a convex slope and a concave slope from map contour lines?',
        options: [
          'Contours close together at top and far at bottom = Convex; far at top and close at bottom = Concave',
          'Contours are circular on convex slopes',
          'No difference visible on map',
          'Convex slopes use green lines'
        ],
        answer: 'Contours close together at top and far at bottom = Convex; far at top and close at bottom = Concave',
        explanation: 'In convex slopes, contours are closely spaced near the summit and widen below, creating dead ground below the observer.'
      },
      {
        id: 'mr_l3_3',
        topic: 'three_norths',
        topicTitle: 'Night Marching Compass Radium Aid',
        question: 'What is the night marching aid used on a Liquid Prismatic Compass to navigate in zero visibility?',
        options: ['Luminous radium dot and Direction Indicator on brass ring', 'GPS screen backlight', 'Laser pointer', 'Infrared beam'],
        answer: 'Luminous radium dot and Direction Indicator on brass ring',
        explanation: 'The compass ring features tritium/radium luminous marks aligned to the preset bearing for silent night marching.'
      },
      {
        id: 'mr_l3_4',
        topic: 'six_figure_grid',
        topicTitle: 'Toposheet Conventional Yellow Wash',
        question: 'What is the conventional color used on Survey of India military maps to indicate cultivated arable land?',
        options: ['Green', 'Yellow', 'Brown', 'Blue'],
        answer: 'Yellow',
        explanation: 'On Survey of India toposheets, yellow wash indicates cultivated agricultural land, while green denotes vegetation/forests.'
      },
      {
        id: 'mr_l3_5',
        topic: 'back_bearing_calculation',
        topicTitle: 'Back Bearing Subtraction Rule',
        question: 'What is the Back Bearing for a Forward Bearing of 315 degrees?',
        options: ['045 degrees', '135 degrees', '225 degrees', '180 degrees'],
        answer: '135 degrees',
        explanation: 'Since Forward Bearing > 180°, subtract 180°: 315° - 180° = 135°.'
      }
    ]
  }
};

// Generic fallback generator for other domains (Leadership, First Aid, Disaster Mgmt, etc.)
export const getQuestionsForModuleLevel = (module, level = 'level1') => {
  const domain = module?.domainId || 'drill';
  if (DOMAIN_LEVEL_QUESTIONS[domain] && DOMAIN_LEVEL_QUESTIONS[domain][level]) {
    return DOMAIN_LEVEL_QUESTIONS[domain][level];
  }

  // High-yield syllabus questions for other subjects
  const fallbackBank = {
    level1: [
      {
        id: `${module?.id}_l1_1`,
        topic: 'ncc_act_history',
        topicTitle: 'NCC Educational Objectives',
        question: `What is the primary objective of studying ${module?.title || 'this topic'} in the NCC curriculum?`,
        options: [
          'Fostering discipline, operational capability, and national character',
          'Academic grading only',
          'Recreational sport',
          'Memorization without field application'
        ],
        answer: 'Fostering discipline, operational capability, and national character',
        explanation: 'NCC training integrates theoretical knowledge directly into military discipline, leadership, and national service.'
      },
      {
        id: `${module?.id}_l1_2`,
        topic: 'ncc_act_history',
        topicTitle: 'Official NCC Motto',
        question: 'What is the NCC motto enshrined across all units of the Indian Armed Forces?',
        options: ['Service Before Self', 'Unity and Discipline (एकता और अनुशासन)', 'Courage and Valour', 'Duty, Honour, Country'],
        answer: 'Unity and Discipline (एकता और अनुशासन)',
        explanation: 'Adopted on 23 December 1957, the official motto of the National Cadet Corps is "Unity and Discipline".'
      },
      {
        id: `${module?.id}_l1_3`,
        topic: 'first_aid_cpr',
        topicTitle: 'DRSABCD Survey Danger Assessment',
        question: 'In basic field first aid, what does the primary DRSABCD emergency survey sequence begin with?',
        options: ['Defibrillation', 'Danger (Assess scene safety)', 'Drugs', 'Diet'],
        answer: 'Danger (Assess scene safety)',
        explanation: 'Always ensure safety from Danger to rescuer, bystander, and casualty before approaching.'
      },
      {
        id: `${module?.id}_l1_4`,
        topic: 'ncc_act_history',
        topicTitle: '15 Officer Like Qualities OLQs',
        question: 'How many Officer-Like Qualities (OLQs) are assessed at Services Selection Boards (SSB)?',
        options: ['10 OLQs', '12 OLQs', '15 OLQs', '20 OLQs'],
        answer: '15 OLQs',
        explanation: 'The Services Selection Board evaluates candidates across 15 distinct Officer Like Qualities grouped into four factors.'
      },
      {
        id: `${module?.id}_l1_5`,
        topic: 'ncc_act_history',
        topicTitle: 'NCC Act XXXI of 1948',
        question: 'Under what authority was the National Cadet Corps formally established in 1948?',
        options: [
          'National Cadet Corps Act XXXI of 1948',
          'Defense of India Act 1971',
          'Army Act 1950',
          'Police Regulations Act'
        ],
        answer: 'National Cadet Corps Act XXXI of 1948',
        explanation: 'The NCC was created under the National Cadet Corps Act of 1948, following the recommendation of the Kunzru Committee.'
      }
    ],
    level2: [
      {
        id: `${module?.id}_l2_1`,
        topic: 'ncc_act_history',
        topicTitle: 'Certificate B Pass Criteria',
        question: `What is the standard examination passing percentage required for Certificate 'B' theory papers?`,
        options: ['40% in each subject, 50% aggregate', '33% aggregate', '60% in each subject', '75% aggregate'],
        answer: '40% in each subject, 50% aggregate',
        explanation: 'Certificate examinations require a minimum of 40% in each individual paper and a 50% overall aggregate to qualify.'
      },
      {
        id: `${module?.id}_l2_2`,
        topic: 'first_aid_cpr',
        topicTitle: 'Adult CPR 30:2 Protocol',
        question: 'What is the compression-to-breath ratio in standard Cardiopulmonary Resuscitation (CPR) for adult casualties?',
        options: ['15:2', '30:2', '50:5', '10:1'],
        answer: '30:2',
        explanation: 'Standard adult CPR delivers 30 continuous chest compressions followed by 2 rescue breaths at 100-120 compressions/min.'
      },
      {
        id: `${module?.id}_l2_3`,
        topic: 'ncc_act_history',
        topicTitle: 'Param Vir Chakra Highest Gallantry',
        question: 'Which of the following is considered the highest Gallantry Award in the Indian Armed Forces during wartime?',
        options: ['Param Vir Chakra (PVC)', 'Maha Vir Chakra', 'Ashoka Chakra', 'Sena Medal'],
        answer: 'Param Vir Chakra (PVC)',
        explanation: 'Param Vir Chakra is the nation’s highest military decoration awarded for conspicuous gallantry in the presence of the enemy.'
      },
      {
        id: `${module?.id}_l2_4`,
        topic: 'fieldcraft_visibility',
        topicTitle: '6 S Factors of Camouflage',
        question: 'In fieldcraft, what are the two main reasons objects become visible on the battlefield?',
        options: [
          'Personal negligence and loud noise',
          'Failure to apply camouflage rules (Shape, Shine, Shadow, Silhouette, Spacing, Movement)',
          'Daylight only',
          'Wearing uniform'
        ],
        answer: 'Failure to apply camouflage rules (Shape, Shine, Shadow, Silhouette, Spacing, Movement)',
        explanation: 'The 6 "S" factors: Shape, Shine, Shadow, Silhouette, Spacing, and Movement reveal a position to enemy observation.'
      },
      {
        id: `${module?.id}_l2_5`,
        topic: 'first_aid_cpr',
        topicTitle: 'Venous Bleeding Direct Pressure',
        question: 'What is the effective treatment for venous bleeding in a field casualty before evacuation?',
        options: ['Applying tourniquet immediately', 'Direct pressure with sterile dressing and elevation', 'Pouring cold water', 'Administering hot tea'],
        answer: 'Direct pressure with sterile dressing and elevation',
        explanation: 'Venous bleeding is controlled by direct wound pressure with sterile dressing and limb elevation above the heart.'
      }
    ],
    level3: [
      {
        id: `${module?.id}_l3_1`,
        topic: 'ncc_act_history',
        topicTitle: 'Section Commander Tactical Role',
        question: 'What is the tactical role of an Section Commander in an Infantry Platoon attack?',
        options: [
          'Commanding through fire control orders, coordinating fire and movement, and leading the assault',
          'Managing supplies only',
          'Staying in the base camp',
          'Driving the transport vehicle'
        ],
        answer: 'Commanding through fire control orders, coordinating fire and movement, and leading the assault',
        explanation: 'The Section Commander commands 10 men, directing the Bren/LMG gun group and rifle assault group under fire.'
      },
      {
        id: `${module?.id}_l3_2`,
        topic: 'ncc_act_history',
        topicTitle: 'Ashoka Chakra Peacetime Gallantry',
        question: 'What is the peacetime equivalent of the Param Vir Chakra for gallantry not in the face of the enemy?',
        options: ['Ashoka Chakra', 'Kirti Chakra', 'Shaurya Chakra', 'Ati Vishisht Seva Medal'],
        answer: 'Ashoka Chakra',
        explanation: 'The Ashoka Chakra is India’s highest peacetime military decoration for bravery and self-sacrifice.'
      },
      {
        id: `${module?.id}_l3_3`,
        topic: 'fieldcraft_visibility',
        topicTitle: 'GRIT Target Indication Order',
        question: 'In military communication, what does the phonetic acronym GRIT stand for in target indication?',
        options: [
          'Group, Range, Indication, Type of fire',
          'Gun, Rifle, Infantry, Tank',
          'Grid, Reference, Inspection, Target',
          'Guard, Readiness, Intelligence, Terrain'
        ],
        answer: 'Group, Range, Indication, Type of fire',
        explanation: 'GRIT standardizes quick target indication orders given by section commanders to direct squad fire.'
      },
      {
        id: `${module?.id}_l3_4`,
        topic: 'ncc_act_history',
        topicTitle: 'Aid to Civil Authority ACA',
        question: 'What is the legal mandate and deployment scope of the Armed Forces in Disaster Management under NDRF doctrine?',
        options: [
          'Sole executive authority',
          'Aid to Civil Authority (ACA) upon requisition by state administration',
          'Commercial logistics provider',
          'Only after international clearance'
        ],
        answer: 'Aid to Civil Authority (ACA) upon requisition by state administration',
        explanation: 'Armed Forces are deployed under the doctrine of Aid to Civil Authority (ACA) when local disaster resources are overwhelmed.'
      },
      {
        id: `${module?.id}_l3_5`,
        topic: 'first_aid_cpr',
        topicTitle: 'Arterial Tourniquet Protocol',
        question: 'What is the standard procedure when applying a military tourniquet to an arterial extremity hemorrhage?',
        options: [
          'Apply 2-3 inches above bleeding site, tighten until bleeding stops, mark time (T) on forehead',
          'Apply directly over the joint',
          'Loosen every 5 minutes',
          'Apply with loose bandage'
        ],
        answer: 'Apply 2-3 inches above bleeding site, tighten until bleeding stops, mark time (T) on forehead',
        explanation: 'Place 2-3 inches proximal to wound, tighten until distal pulse ceases, and write exact application time (T) on casualty.'
      }
    ]
  };

  return fallbackBank[level] || fallbackBank.level1;
};

// ══════════════════════════════════════════════════════════════════
// 🎯 REMEDIAL BRIEFING GENERATOR (Triggered on Test Failure)
// ══════════════════════════════════════════════════════════════════
export const generateRemedialNotes = (failedQuestions, selectedModule) => {
  if (!failedQuestions || failedQuestions.length === 0) return null;

  const moduleTitle = selectedModule?.title || 'NCC Cadet Study Module';
  const domainTitle = selectedModule?.domainTitle || selectedModule?.domainId || 'Tactical Military Sciences';

  const topicsList = failedQuestions.map(q => {
    const topicKey = q.topic;
    const doctrineData = TOPIC_REMEDIAL_KNOWLEDGE[topicKey];

    if (doctrineData) {
      return {
        topicKey,
        topicTitle: doctrineData.topicTitle || q.topicTitle || 'Tactical Concept',
        missedQuestion: q.question,
        correctAnswer: q.answer,
        officialExplanation: q.explanation,
        doctrine: doctrineData.doctrine,
        keySpecs: doctrineData.keySpecs || [],
        commonPitfalls: doctrineData.commonPitfalls,
        memoryRule: doctrineData.memoryRule,
        practiceVariant: doctrineData.practiceVariant
      };
    }

    // Dynamic fallback generation for unmapped topics
    return {
      topicKey: topicKey || 'general_doctrine',
      topicTitle: q.topicTitle || 'Core Regulatory Doctrine',
      missedQuestion: q.question,
      correctAnswer: q.answer,
      officialExplanation: q.explanation,
      doctrine: `In accordance with official Indian Armed Forces & NCC Training Manual standards, ${q.question} The verified doctrine confirms that "${q.answer}" is the only authorized procedure. Cadets must commit the fundamental principles of ${moduleTitle} to memory to prevent operational compromise on the parade ground or firing line.`,
      keySpecs: [
        `Official Authorized Answer: ${q.answer}`,
        `Operational Principle: ${q.explanation || 'Strict military compliance with service regulations'}`
      ],
      commonPitfalls: 'Hesitation or confusing secondary standards with authorized Ministry of Defence syllabus guidelines.',
      memoryRule: `🎯 Core Rule: Remember that for "${q.question.slice(0, 35)}...", the answer is strictly "${q.answer}".`,
      practiceVariant: null
    };
  });

  return {
    id: `remedial_${selectedModule?.id || 'mod'}_${Date.now()}`,
    moduleTitle,
    domainTitle,
    failedCount: failedQuestions.length,
    passScoreRequired: '4/5 (75%)',
    generatedTimestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    executiveDirective: `Targeted debrief activated for ${failedQuestions.length} identified weak area(s). Chapter certification is held until full concept mastery is achieved. Study the precision notes below and proceed to the Adaptive Retest.`,
    topics: topicsList
  };
};

// ══════════════════════════════════════════════════════════════════
// ⚡ ADAPTIVE RETEST GENERATOR (Prioritizing Failed Weak Areas)
// ══════════════════════════════════════════════════════════════════
export const generateAdaptiveRetest = (failedQuestions, selectedModule, level = 'level1') => {
  const regularBank = getQuestionsForModuleLevel(selectedModule, level);
  const prioritizedQuestions = [];
  const coveredTopics = new Set();

  // 1. First Priority: Inject targeted variant questions for each failed question's topic
  if (failedQuestions && failedQuestions.length > 0) {
    failedQuestions.forEach(fq => {
      const topicKey = fq.topic;
      coveredTopics.add(topicKey);
      const doctrineData = TOPIC_REMEDIAL_KNOWLEDGE[topicKey];

      if (doctrineData && doctrineData.practiceVariant) {
        prioritizedQuestions.push({
          ...doctrineData.practiceVariant,
          isWeakAreaPriority: true,
          priorityBadge: '🎯 Weak-Area Priority Drill'
        });
      } else {
        // If no pre-authored practiceVariant, clone the failed question with an adaptive flag
        prioritizedQuestions.push({
          ...fq,
          id: `adapt_${fq.id}_${Date.now()}`,
          isWeakAreaPriority: true,
          priorityBadge: '🎯 Weak-Area Review Question'
        });
      }
    });
  }

  // 2. Second Priority: Fill remaining slots up to 5 with regular questions that the cadet did NOT fail
  const failedIds = new Set((failedQuestions || []).map(q => q.id));
  const remainingRegular = regularBank.filter(q => !failedIds.has(q.id));

  for (const q of remainingRegular) {
    if (prioritizedQuestions.length >= 5) break;
    // Don't duplicate if already added
    if (!prioritizedQuestions.some(pq => pq.question === q.question)) {
      prioritizedQuestions.push({
        ...q,
        isWeakAreaPriority: false
      });
    }
  }

  // 3. Fallback: If still less than 5, pull from any regular bank items
  for (const q of regularBank) {
    if (prioritizedQuestions.length >= 5) break;
    if (!prioritizedQuestions.some(pq => pq.id === q.id || pq.question === q.question)) {
      prioritizedQuestions.push(q);
    }
  }

  return prioritizedQuestions.slice(0, 5);
};
