import fs from 'fs';
import path from 'path';
import * as pdfjs from 'pdfjs-dist';

const ROOT = process.cwd();
const ARMED_DIR = path.join(ROOT, 'NCC ARMED SENIORS');

// Complete 21-module mapping to 7 PRD Domains
const CURRICULUM_DEFINITION = [
  {
    id: "drill",
    title: "Drill & Turnout",
    order: 1,
    icon: "Shield",
    description: "Foot drill, ceremonial march, arms drill, and turnout standards",
    chapters: [
      {
        id: "basic_foot_drill",
        title: "Basic Foot Drill",
        order: 1,
        modules: [
          {
            id: "drill_foot_drill",
            title: "Foot Drill & Engine of Discipline",
            difficulty: "basic",
            pointsValue: 20,
            estimatedMinutes: 15,
            tags: ["drill", "foot drill", "discipline", "savdhan", "vishram", "marching"],
            folder: "TECH SKILLS/NCC TECH SKILLS MODULE 1",
            pdfFile: "NCC_Subject_1_Foot_Drill_v2.pdf",
            podcastFile: "Why_Military_Marching_Is_Pure_Geometry.m4a",
            videoFile: "Engine_of_Discipline.mp4"
          }
        ]
      },
      {
        id: "ceremonial_drill",
        title: "Arms & Ceremonial Drill",
        order: 2,
        modules: [
          {
            id: "drill_arms_ceremonial",
            title: "Arms & Ceremonial Drill",
            difficulty: "intermediate",
            pointsValue: 25,
            estimatedMinutes: 18,
            tags: ["drill", "arms drill", "ceremonial", "guard of honour", "shok shastra"],
            folder: "TECH SKILLS/NCC TECH SKILLS MODULE 2",
            pdfFile: "NCC_Subject_2_Arms_and_Ceremonial_Drill_v2.pdf",
            podcastFile: "The_Math_Behind_Military_Ceremonial_Drill.m4a",
            videoFile: "Arms___Ceremonial_Drill.mp4"
          }
        ]
      }
    ]
  },
  {
    id: "map_reading",
    title: "Map Reading & Field Craft",
    order: 2,
    icon: "Compass",
    description: "Topographic maps, grid references, compass navigation, and tactical fieldcraft",
    chapters: [
      {
        id: "map_basics",
        title: "Map Reading & Navigation",
        order: 1,
        modules: [
          {
            id: "map_reading_masterclass",
            title: "Map Reading Masterclass & Grid Systems",
            difficulty: "basic",
            pointsValue: 20,
            estimatedMinutes: 16,
            tags: ["map reading", "grid reference", "conventional signs", "scale", "contour"],
            folder: "ARMES WEB FINAL/NCC ARMED WEB MODULE 4",
            pdfFile: "NCC_Subject4_Ultimate_Master_Guide-v2.pdf",
            podcastFile: "How_to_Read_Maps_Without_GPS.m4a",
            videoFile: "Map_Reading_Masterclass.mp4"
          },
          {
            id: "map_navigation_norths",
            title: "The Three Norths & Compass Bearings",
            difficulty: "intermediate",
            pointsValue: 25,
            estimatedMinutes: 20,
            tags: ["navigation", "true north", "magnetic north", "grid north", "prismatic compass", "service protractor"],
            folder: "ARMES WEB FINAL/NCC ARMED WEB MODULE 5",
            pdfFile: "NCC_Subject5_Ultimate_Master_Guide-v2.pdf",
            podcastFile: "Calculating_Truth_from_Three_Different_Norths.m4a",
            videoFile: "Indian_Armed_Forces.mp4"
          }
        ]
      },
      {
        id: "field_craft",
        title: "Field Craft & Battle Craft",
        order: 2,
        modules: [
          {
            id: "field_craft_tactics",
            title: "Field Craft & Battle Craft Tactics",
            difficulty: "advanced",
            pointsValue: 30,
            estimatedMinutes: 22,
            tags: ["field craft", "battle craft", "camouflage", "concealment", "section formation", "fire and movement"],
            folder: "ARMES WEB FINAL/NCC ARMED WEB MODULE 2",
            pdfFile: "NCC_Subject2_Ultimate_Master_Guide-v2.pdf",
            podcastFile: "The_Science_of_Battlefield_Invisibility.m4a",
            videoFile: "Infantry_Tactics___Survival.mp4"
          }
        ]
      }
    ]
  },
  {
    id: "weapon_training",
    title: "Weapon Training & Safety",
    order: 3,
    icon: "Target",
    description: "Rifle handling, firing positions, stripping, assembling, and range safety protocols",
    chapters: [
      {
        id: "weapon_handling",
        title: "Weapon Handling & Range Discipline",
        order: 1,
        modules: [
          {
            id: "weapon_training_mastery",
            title: "Weapon Training, Rifle .22 & Safety Protocols",
            difficulty: "intermediate",
            pointsValue: 25,
            estimatedMinutes: 20,
            tags: ["weapon training", ".22 rifle", "7.62mm SLR", "stripping", "assembling", "safety precautions", "range rules"],
            folder: "TECH SKILLS/NCC TECH SKILLS MODULE 3",
            pdfFile: "NCC_Subject_3_Weapon_Training_v2.pdf",
            podcastFile: "Cadet_.m4a",
            videoFile: "Weapon_Training.mp4"
          }
        ]
      }
    ]
  },
  {
    id: "first_aid",
    title: "First Aid & Health",
    order: 4,
    icon: "HeartPulse",
    description: "Basic life support, CPR, camp hygiene, fracture management, and mental health",
    chapters: [
      {
        id: "life_saving_health",
        title: "Life Saving & Camp Hygiene",
        order: 1,
        modules: [
          {
            id: "first_aid_wellness",
            title: "First Aid Protocols, CPR & Mind-Body Wellness",
            difficulty: "basic",
            pointsValue: 20,
            estimatedMinutes: 15,
            tags: ["first aid", "CPR", "fracture", "bleeding", "heat stroke", "mental wellness", "camp hygiene"],
            folder: "LIFE SKILLS/NCC LIFE SKILLS MODULE 6",
            pdfFile: "Module_6_Physical_and_Mental_Wellness_Notes-v2.pdf",
            podcastFile: "Ancient_Indian_Surgery_Meets_Modern_CPR.m4a",
            videoFile: "Physical___Mental_Wellness.mp4"
          }
        ]
      }
    ]
  },
  {
    id: "leadership",
    title: "Leadership & Soft Skills",
    order: 5,
    icon: "Award",
    description: "Character building, ethics, team dynamics, cyber security, and SSB preparation",
    chapters: [
      {
        id: "ethics_values",
        title: "Character, Ethics & Values",
        order: 1,
        modules: [
          {
            id: "morals_ethics_integrity",
            title: "Character Mechanics: Morals, Ethics & Integrity",
            difficulty: "basic",
            pointsValue: 15,
            estimatedMinutes: 12,
            tags: ["ethics", "morals", "integrity", "character", "values"],
            folder: "LIFE SKILLS/NCC LIFE SKILLS MODULE 1",
            pdfFile: "Module_1_Morals_and_Ethics_Notes-v2.pdf",
            podcastFile: "The_Difference_Between_Morals,_Ethics,_and_Integrity.m4a",
            videoFile: "Character_Mechanics.mp4"
          }
        ]
      },
      {
        id: "leadership_traits",
        title: "Leadership Traits & Military Cyber",
        order: 2,
        modules: [
          {
            id: "anatomy_of_a_leader",
            title: "Anatomy of a Leader & Personality Development",
            difficulty: "intermediate",
            pointsValue: 20,
            estimatedMinutes: 18,
            tags: ["leadership", "personality development", "decision making", "communication", "team building"],
            folder: "LIFE SKILLS/NCC LIFE SKILLS MODULE 2",
            pdfFile: "Module_2_Personality_Development_Leadership_Notes-v2.pdf",
            podcastFile: "Military_Cadet_Blueprint_for_Everyday_Leadership.m4a",
            videoFile: "Anatomy_of_a_Leader.mp4"
          },
          {
            id: "cyber_science_opsec",
            title: "Cyber Science & Military OPSEC Briefing",
            difficulty: "intermediate",
            pointsValue: 25,
            estimatedMinutes: 16,
            tags: ["cyber security", "OPSEC", "phishing", "smartphone security", "information hygiene"],
            folder: "LIFE SKILLS/NCC LIFE SKILLS MODULE 3",
            pdfFile: "Module_3_Cyber_Science_Notes-v2.pdf",
            podcastFile: "From_Stuxnet_to_Smartphone_Cyber_Security.m4a",
            videoFile: "Cyber___OPSEC_Briefing.mp4"
          }
        ]
      },
      {
        id: "career_innovation",
        title: "Armed Forces Career & Innovation",
        order: 3,
        modules: [
          {
            id: "ssb_armed_forces_selection",
            title: "Armed Forces Career & SSB Selection Blueprint",
            difficulty: "advanced",
            pointsValue: 30,
            estimatedMinutes: 25,
            tags: ["SSB", "career counselling", "officer like qualities", "OLQs", "psychology test", "GTO"],
            folder: "LIFE SKILLS/NCC LIFE SKILLS MODULE 4",
            pdfFile: "Module_4_Career_Counselling_Notes-v2.pdf",
            podcastFile: "How_India_Selects_Its_Military_Officers.m4a",
            videoFile: "Armed_Forces_Selection.mp4"
          },
          {
            id: "scamper_innovation",
            title: "Innovation Concept: SCAMPER to Space Defense",
            difficulty: "advanced",
            pointsValue: 25,
            estimatedMinutes: 18,
            tags: ["innovation", "SCAMPER", "creative thinking", "military technology", "problem solving"],
            folder: "LIFE SKILLS/NCC LIFE SKILLS MODULE 5",
            pdfFile: "Module_5_Innovation_Concept_Notes-v2.pdf",
            podcastFile: "How_Extreme_Constraints_Drive_Innovation.m4a",
            videoFile: "Innovation__SCAMPER_to_Space.mp4"
          }
        ]
      }
    ]
  },
  {
    id: "ncc_org",
    title: "NCC Organisation & Rules",
    order: 6,
    icon: "Users",
    description: "NCC history, motto, rank hierarchy, national integration, and border defense",
    chapters: [
      {
        id: "org_heritage",
        title: "Organisation & National Integration",
        order: 1,
        modules: [
          {
            id: "ncc_building_blocks",
            title: "NCC Building Blocks: Aims, Structure & Motto",
            difficulty: "basic",
            pointsValue: 15,
            estimatedMinutes: 12,
            tags: ["NCC history", "ranks", "motto", "unity and discipline", "directorates"],
            folder: "NB WEB FINAL/NCC NB WEB MODULE 1",
            pdfFile: "ncc_module1_building_blocks.pdf",
            podcastFile: "Inside_India_s_National_Cadet_Corps.m4a",
            videoFile: "NCC_Building_Blocks.mp4"
          },
          {
            id: "national_integration",
            title: "National Integration & Defense of Diversity",
            difficulty: "basic",
            pointsValue: 15,
            estimatedMinutes: 14,
            tags: ["national integration", "cultural diversity", "unity", "national festivals"],
            folder: "NB WEB FINAL/NCC NB WEB MODULE 2",
            pdfFile: "ncc_module2_national_integration.pdf",
            podcastFile: "How_India_Defends_Its_Diversity.m4a",
            videoFile: "Integration___Security.mp4"
          }
        ]
      },
      {
        id: "civic_operations",
        title: "Disaster Response & Border Security",
        order: 2,
        modules: [
          {
            id: "disaster_management_triage",
            title: "Disaster Management & Survival Protocols",
            difficulty: "intermediate",
            pointsValue: 20,
            estimatedMinutes: 16,
            tags: ["disaster management", "NDRF", "floods", "earthquakes", "triage", "evacuation"],
            folder: "NB WEB FINAL/NCC NB WEB MODULE 3",
            pdfFile: "ncc_module3_disaster_management.pdf",
            podcastFile: "Disaster_Triage_and_Survival_Protocols.m4a",
            videoFile: "From_Chaos_to_Control.mp4"
          },
          {
            id: "social_service_development",
            title: "Social Service & Socio-Legal Frameworks",
            difficulty: "intermediate",
            pointsValue: 20,
            estimatedMinutes: 15,
            tags: ["social service", "blood donation", "Puneet Sagar Abhiyan", "legal literacy", "community"],
            folder: "NB WEB FINAL/NCC NB WEB MODULE 4",
            pdfFile: "ncc_module4_social_service.pdf",
            podcastFile: "Turning_Plastic_Trash_into_National_Highways.m4a",
            videoFile: "The_Everyday_Superhero.mp4"
          },
          {
            id: "border_management_history",
            title: "Border Management & Military History",
            difficulty: "advanced",
            pointsValue: 25,
            estimatedMinutes: 20,
            tags: ["border management", "LOC", "LAC", "1971 war", "Kargil", "Param Vir Chakra"],
            folder: "NB WEB FINAL/NCC NB WEB MODULE 5",
            pdfFile: "ncc_module5_border_management_and_military_history.pdf",
            podcastFile: "How_India_Defends_Its_Extreme_Borders.m4a",
            videoFile: "Border_Security___Heroes.mp4"
          }
        ]
      }
    ]
  },
  {
    id: "adventure_specialised",
    title: "Adventure & Specialised",
    order: 7,
    icon: "Zap",
    description: "Armed forces doctrine, tactical military radios, obstacle training, and drones",
    chapters: [
      {
        id: "armed_strategy",
        title: "Armed Forces Strategy & Signals",
        order: 1,
        modules: [
          {
            id: "indian_armed_forces_strategy",
            title: "Indian Armed Forces & Strategy Execution",
            difficulty: "basic",
            pointsValue: 20,
            estimatedMinutes: 18,
            tags: ["armed forces", "army", "navy", "air force", "commands", "military doctrine"],
            folder: "ARMES WEB FINAL/NCC ARMED WEBMODULE 1",
            pdfFile: "NCC_Subject1_Ultimate_Master_Guide-v2.pdf",
            podcastFile: "How_the_Indian_Armed_Forces_Execute_Strategy.m4a",
            videoFile: "Indian_Armed_Forces.mp4"
          },
          {
            id: "military_communication",
            title: "Military Communication & Tactical Radios",
            difficulty: "intermediate",
            pointsValue: 20,
            estimatedMinutes: 16,
            tags: ["military communication", "radiotelephony", "voice procedure", "signals", "cyber security"],
            folder: "ARMES WEB FINAL/NCC ARMED WEB MODULE 3",
            pdfFile: "NCC_Subject3_Ultimate_Master_Guide-v2.pdf",
            podcastFile: "The_Deadliest_Word_on_Military_Radios.m4a",
            videoFile: "Military_Communication.mp4"
          }
        ]
      },
      {
        id: "specialised_tech",
        title: "Obstacles & Drone Warfare",
        order: 2,
        modules: [
          {
            id: "obstacle_course_biomechanics",
            title: "Military Obstacle Course & Biomechanics",
            difficulty: "intermediate",
            pointsValue: 25,
            estimatedMinutes: 16,
            tags: ["obstacle course", "high wall", "ditch", "ramp", "physical training"],
            folder: "TECH SKILLS/NCC TECH SKILLS MODULE 4",
            pdfFile: "NCC_Subject_4_Obstacle_Training_v2.pdf",
            podcastFile: "The_Biomechanics_of_Military_Obstacle_Courses.m4a",
            videoFile: "NCC_Obstacle_Training.mp4"
          },
          {
            id: "drones_and_rpas",
            title: "Demystifying Drones & RPAS in Defense",
            difficulty: "advanced",
            pointsValue: 30,
            estimatedMinutes: 20,
            tags: ["drones", "RPAS", "UAV", "drone laws", "counter-drone", "aerial surveillance"],
            folder: "TECH SKILLS/NCC TECH SKILLS MODULE 5",
            pdfFile: "NCC_Subject_5_Drones_and_RPAS_v2.pdf",
            podcastFile: "Why_One_Gram_Changes_Drone_Laws.m4a",
            videoFile: "Demystifying_Drones.mp4"
          }
        ]
      }
    ]
  }
];

// Clean text to markdown converter adhering to PRD Section 3.4
function formatRawTextToMarkdown(title, rawText) {
  // Normalize whitespace
  let clean = rawText
    .replace(/\r\n/g, '\n')
    .replace(/Page\s+\d+/gi, '')
    .replace(/CONFIDENTIAL\s*-\s*FULL EXAM[^\n]*/gi, '')
    .replace(/Grounded strictly in official NCC[^\n]*/gi, '')
    .replace(/Confidential & Exam-Ready Study Material/gi, '');

  // Split on chapter markers, level markers, questions, and sections
  clean = clean
    .replace(/(CHAPTER\s+[IVXLCDM\d]+[^\n:]*:?)/gi, '\n\n## $1\n\n')
    .replace(/(\d+\.\s+Level\s+\d+[^\n:]*:?)/gi, '\n\n### $1\n\n')
    .replace(/(HIGH-YIELD EXAM MCQS[^\n:]*)/gi, '\n\n## 🎯 High-Yield Exam Questions & Answers\n\n')
    .replace(/(Q\d+\.\s+)/gi, '\n\n**$1**')
    .replace(/(Answer:\s*\([a-d]\)[^\n.]*\.?)/gi, '\n> [!TIP]\n> **$1**')
    .replace(/(Explanation:\s*)/gi, '\n*$1*')
    .replace(/(5-YEAR-OLD KIDDO ANALOGY)/gi, '\n> [!NOTE]\n> **Core Concept Analogy**:\n')
    .replace(/(Historical Origin:)/gi, '\n- **Historical Origin**:')
    .replace(/(Case Scenario:)/gi, '\n- **Case Scenario**:');

  const lines = clean.split('\n').map(l => l.trim()).filter(Boolean);
  
  let markdown = `# ${title}\n\n`;
  markdown += `> [!NOTE]\n> **Official NCC Learning Guide** — Structured in accordance with the 2025 Revised NCC SD/SW Syllabus & Monster Master PRD standards.\n\n`;

  for (let line of lines) {
    if (!line) continue;
    if (line.startsWith('#') || line.startsWith('>') || line.startsWith('-')) {
      markdown += `${line}\n\n`;
    } else if (line.toLowerCase().includes('important') || line.toLowerCase().includes('critical') || line.toLowerCase().includes('safety')) {
      markdown += `> [!IMPORTANT]\n> ${line}\n\n`;
    } else {
      markdown += `${line}\n\n`;
    }
  }

  markdown += `> [!TIP]\n> **Field Application**: Reinforce these concepts by switching between the Audio Podcast and Video tabs above. When finished, tap **Mark Complete** below to claim your points and update your Domain Mastery.\n`;

  return markdown;
}

async function extractPdfText(fullPath) {
  try {
    const data = new Uint8Array(fs.readFileSync(fullPath));
    const doc = await pdfjs.getDocument({ data }).promise;
    let full = '';
    for (let p = 1; p <= doc.numPages; p++) {
      const page = await doc.getPage(p);
      const ct = await page.getTextContent();
      const pageStr = ct.items.map(s => s.str).join(' ');
      full += pageStr + '\n\n';
    }
    return full;
  } catch (err) {
    console.error(`Error reading PDF ${fullPath}:`, err.message);
    return '';
  }
}

async function main() {
  console.log('[Ingestion] Starting ingestion of NCC ARMED SENIORS...');

  // Target output files
  const manifestPath = path.join(ROOT, 'src', 'data', 'manifest.json');
  const curriculumJsPath = path.join(ROOT, 'src', 'data', 'curriculumData.js');
  const notesDir = path.join(ROOT, 'src', 'data', 'restyledNotes');

  if (!fs.existsSync(notesDir)) {
    fs.mkdirSync(notesDir, { recursive: true });
  }

  const manifestDomains = [];
  const processedCurriculum = [];

  for (const domain of CURRICULUM_DEFINITION) {
    const processedDomain = {
      id: domain.id,
      title: domain.title,
      order: domain.order,
      icon: domain.icon,
      description: domain.description,
      chapters: []
    };

    const manifestChapters = [];

    for (const chapter of domain.chapters) {
      const processedChapter = {
        id: chapter.id,
        title: chapter.title,
        order: chapter.order,
        modules: []
      };

      const manifestModules = [];

      for (const mod of chapter.modules) {
        const fullPdfPath = path.join(ARMED_DIR, mod.folder, mod.pdfFile);
        const videoRel = `/content-media/${mod.folder.replace(/\\/g, '/')}/${mod.videoFile}`;
        const podcastRel = `/content-media/${mod.folder.replace(/\\/g, '/')}/${mod.podcastFile}`;
        const pdfRel = `/content-media/${mod.folder.replace(/\\/g, '/')}/${mod.pdfFile}`;

        console.log(`[Ingestion] Processing Module: ${mod.title}...`);

        let rawPdfText = '';
        if (fs.existsSync(fullPdfPath)) {
          rawPdfText = await extractPdfText(fullPdfPath);
        } else {
          console.warn(`[Ingestion] PDF not found: ${fullPdfPath}`);
        }

        const formattedMarkdown = formatRawTextToMarkdown(mod.title, rawPdfText);
        const mdFileName = `${mod.id}.md`;
        fs.writeFileSync(path.join(notesDir, mdFileName), formattedMarkdown, 'utf-8');

        const processedMod = {
          id: mod.id,
          title: mod.title,
          difficulty: mod.difficulty,
          pointsValue: mod.pointsValue,
          estimatedMinutes: mod.estimatedMinutes,
          tags: mod.tags,
          domainId: domain.id,
          chapterId: chapter.id,
          noteUrl: pdfRel,
          markdownFile: mdFileName,
          markdownContent: formattedMarkdown,
          podcastUrl: podcastRel,
          videoUrl: videoRel,
          thumbnailUrl: `/quantix_logo_1774180677556.png`,
          isPublished: true
        };

        processedChapter.modules.push(processedMod);

        manifestModules.push({
          id: mod.id,
          title: mod.title,
          difficulty: mod.difficulty,
          pointsValue: mod.pointsValue,
          estimatedMinutes: mod.estimatedMinutes,
          tags: mod.tags,
          note: pdfRel,
          podcast: podcastRel,
          video: videoRel,
          thumbnail: `/quantix_logo_1774180677556.png`
        });
      }

      processedDomain.chapters.push(processedChapter);
      manifestChapters.push({
        id: chapter.id,
        title: chapter.title,
        order: chapter.order,
        modules: manifestModules
      });
    }

    processedCurriculum.push(processedDomain);
    manifestDomains.push({
      id: domain.id,
      title: domain.title,
      order: domain.order,
      chapters: manifestChapters
    });
  }

  // 1. Write manifest.json strictly conforming to PRD schema
  const manifestData = {
    version: "1.0",
    domains: manifestDomains
  };
  fs.writeFileSync(manifestPath, JSON.stringify(manifestData, null, 2), 'utf-8');
  console.log(`[Ingestion] Wrote manifest.json (${manifestDomains.length} domains)`);

  // 2. Write curriculumData.js for fast client consumption
  const curriculumFileContent = `// Auto-generated by Ingestion Engine from NCC ARMED SENIORS
export const curriculumHierarchy = ${JSON.stringify(processedCurriculum, null, 2)};

export const flatModules = curriculumHierarchy.flatMap(d => 
  d.chapters.flatMap(c => 
    c.modules.map(m => ({
      ...m,
      domainTitle: d.title,
      chapterTitle: c.title
    }))
  )
);

export const getModuleById = (id) => flatModules.find(m => m.id === id);

export const getModulesByDomain = (domainId) => {
  const d = curriculumHierarchy.find(dom => dom.id === domainId);
  return d ? d.chapters.flatMap(c => c.modules) : [];
};
`;
  fs.writeFileSync(curriculumJsPath, curriculumFileContent, 'utf-8');
  console.log(`[Ingestion] Wrote curriculumData.js (${processedCurriculum.length} domains, 21 modules)`);

  console.log('[Ingestion] Successfully ingested all 21 modules with restyled notes, audios, and videos!');
}

main().catch(console.error);
