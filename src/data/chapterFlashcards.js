// Authoritative Chapter Flashcard Repository
// Derived directly from the Official Ministry of Defence NCC Training Manuals (Revised 2025 Syllabus)

export const CHAPTER_FLASHCARDS = {
  drill: [
    {
      id: 'fc_dr_1',
      question: 'What is the precise angle between feet in the Savdhan (Attention) stance?',
      answer: '30 degrees with heels firmly joined together in a straight line.',
      keySpec: 'Feet turned outwards equally at 30° (15° each side). Hands pinned to trouser seams.',
      mnemonic: '🎯 "Rule of 30 & Seams": Zero heel gap, 30° toe spread, eyes 100 yards ahead.'
    },
    {
      id: 'fc_dr_2',
      question: 'What is the exact foot separation distance in Vishram (Stand at Ease)?',
      answer: '12 inches measured between heels.',
      keySpec: 'Left foot lifted 6 inches off the ground and planted 12 inches away from right heel.',
      mnemonic: '🎯 "Left 6-12": Left foot raises 6", lands 12" away. Hands held flat behind back.'
    },
    {
      id: 'fc_dr_3',
      question: 'A military word of command is divided into which two critical parts?',
      answer: 'Cautionary Command (Chetavani) and Executive Command (Karyavahi).',
      keySpec: 'Cautionary is elongated with a rising tone; Executive is sharp and immediate with a 4-beat interval.',
      mnemonic: '🎯 "Alert then Strike": Cautionary alerts the platoon; Executive snaps into movement.'
    },
    {
      id: 'fc_dr_4',
      question: 'Through which side and by how many degrees do you turn on "Piche Mud" (About Turn)?',
      answer: '180 degrees clockwise via the right side.',
      keySpec: 'Turning via the left side is strictly unauthorized in Indian Armed Forces drill.',
      mnemonic: '🎯 "Always Right About": Clockwise 180° over the right shoulder every single time.'
    },
    {
      id: 'fc_dr_5',
      question: 'What is the cadence (paces per minute) for NCC SW girl cadets in Tej Chal (Quick March)?',
      answer: '110 paces per minute (SD Cadets march at 116 paces/min).',
      keySpec: 'Army Regulars = 120 bpm, Rifle Regiments = 140 bpm, Dhire Chal (Slow March) = 70 bpm.',
      mnemonic: '🎯 "Cadence Scale": Slow=70, SW=110, SD=116, Army=120, Rifles=140.'
    },
    {
      id: 'fc_dr_6',
      question: 'What ground distance does the front rank shift during the "Khuli Line Chal" command?',
      answer: '45 inches total (one 30-inch full step forward + one 15-inch half step).',
      keySpec: 'Rear rank moves 45 inches backward; center rank remains strictly stationary. Interval = 60".',
      mnemonic: '🎯 "45-Inch Shift": 30 + 15 = 45 inches movement to open up inspection lines.'
    },
    {
      id: 'fc_dr_7',
      question: 'On which foot is the executive command "THAM" (Halt) called during Quick March?',
      answer: 'On the left foot as it strikes the ground.',
      keySpec: 'Right foot takes a check pace forward; left foot is lifted 6 inches and slammed into Savdhan.',
      mnemonic: '🎯 "Left Foot Tham": Call on left, check with right, slam left into Savdhan.'
    },
    {
      id: 'fc_dr_8',
      question: 'During a ceremonial salute on the march (Samne Salute), for how many paces is the salute held?',
      answer: 'Exactly 2 full marching paces before returning to the arm swing.',
      keySpec: 'Forefinger tip held 1 inch above right eyebrow; head held erect looking straight ahead.',
      mnemonic: '🎯 "Two-Pace Salute": Up on step 1, held for step 2, snapped down on step 3.'
    }
  ],

  weapon_training: [
    {
      id: 'fc_wt_1',
      question: 'What is the caliber and effective range of the NCC .22 Deluxe Rifle?',
      answer: '.22 inch (5.58 mm) rimfire; effective range is 25 yards.',
      keySpec: 'Maximum range is approx. 1,700 yards at 33° elevation; muzzle velocity is 1,030 ft/sec.',
      mnemonic: '🎯 "Deluxe 22-25": .22 caliber rimfire, 25 yards zeroing target range.'
    },
    {
      id: 'fc_wt_2',
      question: 'What are the three fundamental rules of good shooting (Marksmanship Trinity)?',
      answer: 'HAT: Good Hold, Good Aim, Good Trigger Operation.',
      keySpec: 'Hold = firm grip & shoulder weld; Aim = backsight notch to foresight blade; Trigger = smooth pull.',
      mnemonic: '🎯 "HAT Trinity": H-Hold firmly, A-Aim correctly, T-Trigger smooth squeeze.'
    },
    {
      id: 'fc_wt_3',
      question: 'What is the magazine capacity and overall length of the .22 Deluxe Rifle?',
      answer: '5 rounds box magazine; overall length is 43 inches.',
      keySpec: 'Total weight is approx. 6 lbs 2 oz; barrel length is 24.5 inches.',
      mnemonic: '🎯 "5 Rounds, 43 Inches": Standard internal box magazine holding 5 rimfire rounds.'
    },
    {
      id: 'fc_wt_4',
      question: 'How is the Mean Point of Impact (MPI) determined on a 5-shot zeroing target?',
      answer: 'The mathematical center formed by intersecting the horizontal and vertical median axes.',
      keySpec: 'Calculated between highest/lowest and leftmost/rightmost bullet holes.',
      mnemonic: '🎯 "MPI = Center of Mass": Intersecting crosshair midpoint of your 5-shot grouping.'
    },
    {
      id: 'fc_wt_5',
      question: 'What is the standard grouping size at 25 yards to qualify as an NCC Marksman?',
      answer: '1 inch (2.54 cm) diameter grouping or less for 5 deliberate shots.',
      keySpec: 'Qualifies cadet for the coveted Marksman Badge and battalion shooting squad.',
      mnemonic: '🎯 "1-Inch Circle": All 5 rounds tightly clustered within a single 1-inch coin size.'
    },
    {
      id: 'fc_wt_6',
      question: 'What happens to the bullet impact point if a firer cants (tilts) the rifle to the right?',
      answer: 'Bullet strikes low and right.',
      keySpec: 'Gravity and misaligned bore axis pull the trajectory downward and in the direction of tilt.',
      mnemonic: '🎯 "Cant Pulls Down and Toward": Tilt right = impacts low and right.'
    },
    {
      id: 'fc_wt_7',
      question: 'What is the immediate action procedure (IA) in the event of a misfire on the firing line?',
      answer: 'Keep muzzle pointing downrange, wait 5 seconds (hangfire risk), cock action, inspect chamber.',
      keySpec: 'Never immediately open the bolt upon misfire; delayed primer ignition can cause case rupture.',
      mnemonic: '🎯 "Wait 5, Cock & Inspect": Muzzle safe downrange, 5-second pause, extract round.'
    },
    {
      id: 'fc_wt_8',
      question: 'What safety clearance command must be given before inspecting weapons after firing?',
      answer: '"Khali Kar" (Clear Weapons).',
      keySpec: 'Cadets open bolts, remove magazines, and present clear chambers for Armourer inspection.',
      mnemonic: '🎯 "Khali Kar": Clear weapon, confirm chamber empty, trigger pressed in safe direction.'
    }
  ],

  map_reading: [
    {
      id: 'fc_mr_1',
      question: 'What are the three distinct kinds of North recognized in military navigation?',
      answer: 'True North (geographical), Magnetic North (compass needle), Grid North (map grid lines).',
      keySpec: 'Magnetic Variation (MV) is the angular difference between Grid North and Magnetic North.',
      mnemonic: '🎯 "TMG Triad": True (Earth axis), Magnetic (Compass), Grid (Printed map lines).'
    },
    {
      id: 'fc_mr_2',
      question: 'What is the scale of the standard Survey of India Topographical Map used in NCC training?',
      answer: '1:50,000 (2 centimeters on the map represents exactly 1 kilometer on the ground).',
      keySpec: 'Each standard grid square is 2 cm × 2 cm representing a 1 km × 1 km ground area.',
      mnemonic: '🎯 "2 cm = 1 km": 1:50,000 scale means 1 cm = 500 meters, 2 cm = 1,000 meters.'
    },
    {
      id: 'fc_mr_3',
      question: 'What instrument is paired with the Service Protractor for military field plotting?',
      answer: 'Liquid Prismatic Compass Mk III A.',
      keySpec: 'Contains a magnetized dial floating in liquid with a magnifying prism and hairline sight.',
      mnemonic: '🎯 "Compass & Protractor": Measure azimuth in field with compass; plot on map with protractor.'
    },
    {
      id: 'fc_mr_4',
      question: 'What is the positional accuracy of a 6-figure military grid reference?',
      answer: 'Within 100 meters on the ground (4-figure grid = 1,000 meters / 1 km).',
      keySpec: 'Reading order: Eastings first (left to right), then Northings (bottom to top).',
      mnemonic: '🎯 "Corridor then Stairs": Eastings first, Northings second. 6 digits = 100-meter fix.'
    },
    {
      id: 'fc_mr_5',
      question: 'What is the Back Bearing calculation rule for a Forward Bearing of 065 degrees?',
      answer: 'Add 180 degrees: 065° + 180° = 245° (If FB < 180°, add 180°; if FB > 180°, subtract 180°).',
      keySpec: 'Back bearing is the exact reciprocal direction along the same transit line.',
      mnemonic: '🎯 "Under 180 ADD, Over 180 SUBTRACT": Keeps bearing between 000° and 360°.'
    },
    {
      id: 'fc_mr_6',
      question: 'What is the Resection method used for in field map reading?',
      answer: 'Locating own unknown position on the map using back-bearings to 2 or 3 known landmarks.',
      keySpec: 'Lines drawn from landmarks at back-bearing angles intersect at the observer position.',
      mnemonic: '🎯 "RE-section = RE-find YOURSELF": Shoot visible landmarks, draw rays, locate yourself.'
    },
    {
      id: 'fc_mr_7',
      question: 'What does yellow color wash indicate on Survey of India topographical maps?',
      answer: 'Cultivated agricultural land (Green denotes forest/vegetation, Blue denotes water).',
      keySpec: 'Brown = contour relief; Red = roads/settlements; Black = man-made structures/railways.',
      mnemonic: '🎯 "Yellow is Crop": Yellow = farms/crops, Green = woods/jungle, Brown = contour hills.'
    },
    {
      id: 'fc_mr_8',
      question: 'What is "Dead Ground" in tactical battlefield terrain assessment?',
      answer: 'Ground hidden from an observer’s direct line of sight by crests, hollows, or folds.',
      keySpec: 'Dead ground cannot be observed or covered by direct trajectory small arms fire.',
      mnemonic: '🎯 "Dead Ground = Blind Spot": Terrain dip where enemy can advance undetected.'
    }
  ],

  field_craft: [
    {
      id: 'fc_fc_1',
      question: 'What are the 6 "S" factors that cause objects to become visible on the battlefield?',
      answer: 'Shape, Shine, Shadow, Silhouette, Spacing, Surface (plus Movement).',
      keySpec: 'Movement is the single quickest factor to reveal a concealed position to enemy scouts.',
      mnemonic: '🎯 "6S + Movement": Shape, Shine, Shadow, Silhouette, Spacing, Surface + Movement.'
    },
    {
      id: 'fc_fc_2',
      question: 'In target indication, what does the phonetic acronym "GRIT" stand for?',
      answer: 'Group, Range, Indication, Type of fire.',
      keySpec: 'Standard format used by Section Commanders to issue quick fire control orders.',
      mnemonic: '🎯 "GRIT Order": Group to fire, Range in yards, Indication of target, Type of burst.'
    },
    {
      id: 'fc_fc_3',
      question: 'What is the primary operational survey sequence in emergency tactical First Aid?',
      answer: 'DRSABCD: Danger, Response, Send for help, Airway, Breathing, CPR, Defibrillation.',
      keySpec: 'Always assess scene Danger to rescuer and casualty before initiating physical contact.',
      mnemonic: '🎯 "DRSABCD Sequence": Danger first, then check Airway and Breathing before CPR.'
    },
    {
      id: 'fc_fc_4',
      question: 'What is the standard chest compression to rescue breath ratio for adult CPR?',
      answer: '30 chest compressions followed by 2 rescue breaths (30:2) at 100-120 compressions/min.',
      keySpec: 'Depth of compression: 2 to 2.4 inches (5 to 6 cm) allowing complete chest recoil.',
      mnemonic: '🎯 "30 : 2 Rule": 30 firm compressions in chest center, followed by 2 rescue breaths.'
    },
    {
      id: 'fc_fc_5',
      question: 'Under what Act and year was the National Cadet Corps formally established in India?',
      answer: 'National Cadet Corps Act XXXI of 1948, based on the Kunzru Committee recommendations.',
      keySpec: 'Official NCC Motto: "Unity and Discipline" (एकता और अनुशासन), adopted 23 Dec 1957.',
      mnemonic: '🎯 "1948 Kunzru Act": Enacted 15 July 1948 to build national character and discipline.'
    }
  ]
};

// Returns chapter flashcards matching the domain or module
export const getFlashcardsForModule = (module) => {
  const domain = module?.domainId || 'drill';
  if (CHAPTER_FLASHCARDS[domain]) {
    return CHAPTER_FLASHCARDS[domain];
  }
  return CHAPTER_FLASHCARDS.drill;
};
