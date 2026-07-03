// Generates the real, downloadable PDF toolkits into public/toolkits/.
// Run: node scripts/generate-toolkits.mjs
import { PDFDocument, StandardFonts, rgb } from "pdf-lib";
import { mkdirSync, writeFileSync } from "fs";
import { join, dirname } from "path";
import { fileURLToPath } from "url";

const OUT = join(dirname(fileURLToPath(import.meta.url)), "..", "public", "toolkits");
mkdirSync(OUT, { recursive: true });

const PLUM = rgb(0.42, 0.13, 0.66);
const CORAL = rgb(0.9, 0.25, 0.16);
const INK = rgb(0.12, 0.08, 0.16);
const GREY = rgb(0.45, 0.42, 0.5);

const A4 = [595.28, 841.89];
const MARGIN = 56;
const WIDTH = A4[0] - MARGIN * 2;

async function makePdf(filename, title, subtitle, sections) {
  const doc = await PDFDocument.create();
  const font = await doc.embedFont(StandardFonts.Helvetica);
  const bold = await doc.embedFont(StandardFonts.HelveticaBold);

  let page = doc.addPage(A4);
  let y = A4[1] - MARGIN;

  const newPage = () => {
    page = doc.addPage(A4);
    y = A4[1] - MARGIN;
  };
  const ensure = (need) => {
    if (y - need < MARGIN + 30) newPage();
  };
  const wrap = (text, f, size) => {
    const words = text.split(" ");
    const lines = [];
    let line = "";
    for (const w of words) {
      const trial = line ? line + " " + w : w;
      if (f.widthOfTextAtSize(trial, size) > WIDTH) {
        if (line) lines.push(line);
        line = w;
      } else {
        line = trial;
      }
    }
    if (line) lines.push(line);
    return lines;
  };
  const writeLines = (text, f, size, color, lh, indent = 0) => {
    for (const ln of wrap(text, f, size)) {
      ensure(lh);
      page.drawText(ln, { x: MARGIN + indent, y, size, font: f, color });
      y -= lh;
    }
  };

  // Cover header band
  page.drawRectangle({ x: 0, y: A4[1] - 150, width: A4[0], height: 150, color: PLUM });
  page.drawText("MENSTRUAL HEALTH HUB KENYA", {
    x: MARGIN, y: A4[1] - 60, size: 11, font: bold, color: rgb(1, 0.92, 0.95),
  });
  for (const [i, ln] of wrap(title, bold, 24).entries()) {
    page.drawText(ln, { x: MARGIN, y: A4[1] - 92 - i * 28, size: 24, font: bold, color: rgb(1, 1, 1) });
  }
  y = A4[1] - 175;
  writeLines(subtitle, font, 11, GREY, 15);
  y -= 8;
  writeLines(
    "Free to copy, print and adapt for non-commercial education. Aligned with the Kenya Ministry of Health Menstrual Hygiene Management Policy 2019-2030 and WHO guidance. Not a substitute for professional medical advice.",
    font, 8.5, GREY, 12
  );
  y -= 14;

  for (const s of sections) {
    ensure(46);
    y -= 8;
    page.drawRectangle({ x: MARGIN, y: y - 3, width: 26, height: 3.5, color: CORAL });
    y -= 16;
    writeLines(s.h, bold, 14, PLUM, 18);
    y -= 2;
    for (const p of s.p) {
      if (p.startsWith("- ")) {
        const lines = wrap(p.slice(2), font, 10.5);
        for (const [i, ln] of lines.entries()) {
          ensure(15);
          if (i === 0) page.drawText("•", { x: MARGIN + 4, y, size: 10.5, font, color: CORAL });
          page.drawText(ln, { x: MARGIN + 16, y, size: 10.5, font, color: INK });
          y -= 15;
        }
        y -= 1;
      } else if (p.startsWith("[ ] ")) {
        const lines = wrap(p.slice(4), font, 10.5);
        for (const [i, ln] of lines.entries()) {
          ensure(16);
          if (i === 0) page.drawRectangle({ x: MARGIN + 2, y: y - 1, width: 9, height: 9, borderColor: PLUM, borderWidth: 1 });
          page.drawText(ln, { x: MARGIN + 18, y, size: 10.5, font, color: INK });
          y -= 16;
        }
      } else {
        writeLines(p, font, 10.5, INK, 15);
        y -= 4;
      }
    }
    y -= 6;
  }

  // Footer on every page
  const pages = doc.getPages();
  pages.forEach((pg, i) => {
    pg.drawText(`Menstrual Health Hub Kenya  •  menstrual-health-hub.vercel.app  •  page ${i + 1} of ${pages.length}`, {
      x: MARGIN, y: 30, size: 8, font, color: GREY,
    });
  });

  const bytes = await doc.save();
  writeFileSync(join(OUT, filename), bytes);
  console.log(`${filename}: ${(bytes.length / 1024).toFixed(0)} KB, ${pages.length} pages`);
}

const emergencyLines = "Emergency numbers (free from any network): 999 / 112 national emergency - 1195 GBV hotline, 24/7 - 116 Childline Kenya (under 18) - 1190 One2One youth health line - 1199 Kenya Red Cross counselling.";

await makePdf(
  "school-menstrual-education-toolkit.pdf",
  "School Menstrual Education Toolkit",
  "Twelve ready-to-teach lessons for upper primary and secondary classes, with teacher notes and boy-inclusive sessions. English with Kiswahili key terms.",
  [
    { h: "How to use this toolkit", p: [
      "Each lesson runs 40 minutes and needs no equipment beyond a chalkboard. Lessons 1-8 suit mixed classes; lessons 9-10 are girls-only practical sessions; lessons 11-12 are designed for boys and mixed classes to reduce teasing and build allies.",
      "Ground rules to read aloud before every lesson: every question is a good question; no laughing at anyone; what is shared in the room stays in the room; menstruation is normal biology, the same as breathing or digestion.",
    ]},
    { h: "Lesson overview", p: [
      "- Lesson 1: What is menstruation? The cycle as a vital sign (mzunguko wa hedhi).",
      "- Lesson 2: The four phases of the cycle and what each feels like.",
      "- Lesson 3: A first period - what to expect and preparing a school-bag kit.",
      "- Lesson 4: Managing cramps and PMS - heat, movement, safe pain relief.",
      "- Lesson 5: Products available in Kenya - pads, reusables, cups, costs in KES.",
      "- Lesson 6: Hygiene and safe disposal where water is limited.",
      "- Lesson 7: Nutrition during menstruation using everyday Kenyan foods.",
      "- Lesson 8: Red flags - when period pain or bleeding needs a clinic.",
      "- Lesson 9 (girls): Practical product session with demonstration kits.",
      "- Lesson 10 (girls): Tracking your cycle with a notebook calendar.",
      "- Lesson 11 (boys/mixed): The biology, myth-busting, and why teasing harms.",
      "- Lesson 12 (boys/mixed): Being an ally - what respect looks like in practice.",
    ]},
    { h: "Sample lesson plan - Lesson 1: What is menstruation?", p: [
      "Objective: by the end, learners can describe menstruation as a normal monthly process and name the days of a typical cycle (21-35 days).",
      "Starter (5 min): ask 'what words do people in our community use for menstruation?' Write them up without judgement. Explain the lesson uses 'period' and 'hedhi'.",
      "Teach (15 min): the uterus builds a soft lining each month; if no pregnancy begins, the lining leaves the body as a period lasting 3-7 days. This repeats every 21-35 days. It is healthy blood and tissue, not dirty blood.",
      "Discuss (15 min): in pairs, learners sort statement cards into TRUE / MYTH (statements provided in the annex, e.g. 'a girl on her period can spoil milk' - MYTH).",
      "Close (5 min): every learner writes one question anonymously and drops it in the question box. Answer them at the start of the next lesson.",
    ]},
    { h: "Teacher notes on sensitive moments", p: [
      "- If a learner discloses her period started in class: calmly hand her the emergency kit and let her step out with a friend. No announcement.",
      "- If a learner discloses abuse or pressure: listen, do not promise secrecy, follow the school safeguarding protocol, and use Childline 116 for guidance.",
      "- Absenteeism tracking: record girls' absence days discreetly each term; the impact dashboard on the Schools Portal shows how to read the trend.",
      emergencyLines,
    ]},
    { h: "The 2017 free pads commitment", p: [
      "The Basic Education (Amendment) Act 2017 commits the government to provide free, sufficient and quality sanitary towels to every girl registered in a public basic education institution who has reached puberty, plus a safe and environmentally sound mechanism for disposal. Schools access supplies through county education offices - your head teacher can register the school's requirement each term.",
    ]},
  ]
);

await makePdf(
  "awareness-campaign-kit.pdf",
  "Awareness Campaign Kit",
  "Posters, assembly scripts, social media templates and a complete Menstrual Hygiene Day (28 May) event plan.",
  [
    { h: "Campaign message house", p: [
      "Core message: No girl should miss class because of her period. Knowledge. Dignity. Support. Period.",
      "- Pillar 1 - Knowledge: accurate information ends fear. Point people to the Learn library.",
      "- Pillar 2 - Dignity: products and private facilities are a right, not a luxury.",
      "- Pillar 3 - Support: no one manages alone - clinics, matrons, hotlines, community.",
    ]},
    { h: "Assembly script (10 minutes)", p: [
      "Opening (head teacher): 'Today we talk about something half of us experience and all of us should understand.'",
      "Facts segment (student leader): 65 percent of women and girls in Kenya cannot always afford sanitary products. 1 in 10 African girls misses school during her period. Kenya was the first country in the world to remove VAT on pads, in 2004.",
      "Pledge (whole school, repeat together): 'In this school, periods are normal. We do not tease. We help. We keep every learner in class, every day.'",
      "Action announcement: where the emergency pads are kept, who the matron is, and how the anonymous question box works.",
    ]},
    { h: "Menstrual Hygiene Day - 28 May event plan", p: [
      "- 4 weeks before: form an organising club (girls AND boys), book the venue, invite the county health promotion officer and a local clinic nurse.",
      "- 2 weeks before: print posters (poster pack included), rehearse the drama piece, collect product donations from local businesses.",
      "- 1 week before: confirm speakers, prepare question boxes, brief teachers on the schedule.",
      "- On the day: assembly with pledge, myth-busting quiz with small prizes, nurse Q&A session, product demonstration table, distribute take-home leaflets.",
      "- After: count attendance, collect anonymous feedback slips, report impact through the Schools Portal so the county dashboard updates.",
    ]},
    { h: "Social media templates", p: [
      "- Post 1: 'Did you know? Kenya was the FIRST country in the world to scrap VAT on sanitary pads (2004). This #MHDay we keep leading. #EndPeriodStigma #MHHubKenya'",
      "- Post 2: 'Periods are not a girls issue. They are a school attendance issue, a health issue, a dignity issue. Everyone has a role. #KnowledgeDignitySupport'",
      "- Post 3: 'Myth: pads are a luxury. Fact: they are as essential as chalk in a classroom. Support a girl's full year of dignity for about KES 1,400.'",
    ]},
    { h: "Radio/baraza talking points (Kiswahili)", p: [
      "- Hedhi ni jambo la kawaida la kibiolojia - si ugonjwa, si laana, si uchafu.",
      "- Msichana akiwa na hedhi anaweza kupika, kukamua, kulima na kusoma kama kawaida.",
      "- Wazazi: mzungumzie hedhi mapema, kabla ya hedhi ya kwanza. Hii huondoa hofu.",
      "- Shule za umma zina haki ya kupata pedi za bure kwa wasichana - ulizia afisi ya elimu ya kaunti.",
    ]},
  ]
);

await makePdf(
  "matron-teacher-training-pack.pdf",
  "Matron & Teacher Training Pack",
  "A half-day training for school matrons and teachers: first-period support, product handling, disposal, privacy and safeguarding.",
  [
    { h: "Training objectives", p: [
      "By the end of the half-day, participants can: respond calmly and privately to a first period at school; store and issue emergency products correctly; explain all product options without bias; recognise red flags that need a clinic referral; and apply the school's safeguarding protocol for disclosures.",
    ]},
    { h: "Module 1 - The first-period moment (60 min)", p: [
      "The way an adult responds to a girl's first period at school shapes her relationship with her body for years. Practise the three-step response in pairs:",
      "- Step 1 - Normalise: 'This is completely normal and healthy. You are fine.'",
      "- Step 2 - Provide: pad, clean underwear if stocked, a private place to change, and a quiet explanation of how to use the product.",
      "- Step 3 - Connect: send a note or call home if the girl wishes; tell her exactly who to come to next time and that gap weeks are normal at first.",
    ]},
    { h: "Module 2 - Products and stock management (45 min)", p: [
      "- Store products in a dry, clean, lockable cupboard; log issues in a simple book (date, class, item - no names on any list others can see).",
      "- Emergency stock rule of thumb: 2 pads per 10 girls per term minimum; reorder through the county supply or the request form on the Schools Portal.",
      "- Know all options: disposable pads, reusable pads (washing and full sun-drying), cups (boiling between cycles). Never present one option as the only proper one.",
    ]},
    { h: "Module 3 - Facilities, disposal and privacy (45 min)", p: [
      "- Minimum standards: a latrine door that locks from inside, water and soap within reach, and a covered bin or incineration point for used products.",
      "- Never require a girl to show a used product or explain herself to receive a replacement.",
      "- Audit your school this week with the MHM Facility Checklist (separate download) and file it with the head teacher.",
    ]},
    { h: "Module 4 - Red flags and safeguarding (60 min)", p: [
      "Refer to a clinic when a learner reports: soaking a pad every 1-2 hours; pain that painkillers do not touch or that causes monthly absence; periods absent for 3+ months; no first period by age 16; fever with pelvic pain (same-day referral).",
      "Safeguarding: listen without judgement, never promise secrecy, record factually, report through the designated teacher.",
      emergencyLines,
    ]},
  ]
);

await makePdf(
  "poster-set.pdf",
  "Printable Poster Set",
  "Ten low-ink A4 posters. Print, laminate if possible, and place near latrines, the matron's office and noticeboards.",
  [
    { h: "Poster 1 - Your cycle is normal", p: ["MY CYCLE, MY HEALTH. A period every 21-35 days, lasting 3-7 days, is a sign of health. Knowledge. Dignity. Support. Period."] },
    { h: "Poster 2 - The school-bag kit", p: ["BE READY, NOT WORRIED: 2 pads - spare underwear - small bag - tissue. Keep it in your school bag every day. A first period is usually light. You will be okay."] },
    { h: "Poster 3 - Cramps action plan", p: ["CRAMPS? 1. Warm water bottle on your belly. 2. Gentle walking or stretching. 3. Ibuprofen or paracetamol from a chemist, taken as directed with food. Pain that keeps you home every month? See a clinic - it is treatable."] },
    { h: "Poster 4 - Myth vs Fact", p: ["MYTH: a girl on her period spoils food or milk. FACT: impossible - periods are normal biology. MYTH: pads or cups take away virginity. FACT: no product can do that. Ask questions. Get facts."] },
    { h: "Poster 5 - Change on time", p: ["STAY FRESH: pads every 4-6 hours, tampons every 4-8 hours (never longer than 8), cups emptied every 8-12 hours. Wash hands before and after."] },
    { h: "Poster 6 - Disposal with dignity", p: ["WRAP IT, BIN IT. Never flush pads or tampons. Wrap used products and use the bin provided. Reusable pads: rinse cold, wash with soap, dry in full sunlight."] },
    { h: "Poster 7 - Iron up", p: ["EAT FOR YOUR CYCLE: beans, ndengu, sukuma wiki, managu, omena, eggs - add lemon or tomato to absorb iron better. Tea with meals blocks iron - drink it between meals."] },
    { h: "Poster 8 - Red flags", p: ["SEE A HEALTH WORKER IF: you soak a pad every 1-2 hours - bleeding lasts more than 8 days - pain stops school or work monthly - no period for 3 months - no first period by 16. These are treatable."] },
    { h: "Poster 9 - For the boys", p: ["REAL RESPECT: periods are biology, not a joke. A friend who teases makes school harder. A friend who helps makes school possible. Which one are you?"] },
    { h: "Poster 10 - Help lines", p: ["FREE HELP, ANY NETWORK: 999/112 emergency - 1195 GBV support 24/7 - 116 Childline (under 18) - 1190 youth health questions - 1199 counselling. Saved on your phone?"] },
  ]
);

await makePdf(
  "mhm-facility-checklist.pdf",
  "MHM Facility Checklist",
  "Audit your school against Kenya MoH Menstrual Hygiene Management Policy standards each term. Tick, date, and file with the head teacher.",
  [
    { h: "Water and washing", p: [
      "[ ] Clean water available inside or immediately next to girls' latrines",
      "[ ] Soap available at the washing point (check weekly)",
      "[ ] A private space where a girl can wash and change with a lockable door",
      "[ ] Water point works during the whole school day, including afternoons",
    ]},
    { h: "Latrines and privacy", p: [
      "[ ] Separate latrines for girls, clearly marked",
      "[ ] Doors lock from the inside and have no gaps or holes",
      "[ ] Ratio meets standard: at least 1 latrine per 25 girls",
      "[ ] Lighting or safe access if used early morning or evening",
    ]},
    { h: "Products and disposal", p: [
      "[ ] Emergency pads stocked with the matron or designated teacher",
      "[ ] Issue log kept private (no public list of names)",
      "[ ] Covered bins inside every girls' latrine cubicle",
      "[ ] Safe final disposal: incinerator, protected pit, or collection - never an open dump",
      "[ ] County free-pads supply requested this term (Basic Education Act 2017)",
    ]},
    { h: "Education and support", p: [
      "[ ] At least one menstrual health lesson delivered per class per term",
      "[ ] Boys included in at least one anti-stigma session per year",
      "[ ] Anonymous question box available and answered weekly",
      "[ ] Matron or designated female teacher known to every girl",
      "[ ] Girls' absence days tracked discreetly and reviewed termly",
    ]},
    { h: "Scoring", p: [
      "18-20 ticks: model school - share your practice through the Schools Portal. 13-17: good foundation - fix water and disposal gaps first. Below 13: request a facility support visit through the Resource Request form on the Schools Portal.",
    ]},
  ]
);

await makePdf(
  "reusable-pad-sewing-guide.pdf",
  "Reusable Pad Sewing Guide",
  "Patterns and step-by-step instructions for school clubs and women's groups to sew quality reusable pads - for use or for income.",
  [
    { h: "Why reusable pads", p: [
      "A well-made reusable pad lasts 1-3 years and brings the monthly cost of managing a period down to roughly KES 30 - against KES 100-300 for disposables. One sewing group with two machines can supply a whole school and build a small business at the same time.",
    ]},
    { h: "Materials per pad (approx. KES 90-150)", p: [
      "- Top layer (against skin): soft cotton or flannel, 1 piece 26 x 9 cm",
      "- Core (absorbent): 2-3 layers of cotton toweling or fleece, 24 x 7 cm",
      "- Base layer: PUL waterproof fabric OR tightly woven polycotton, 26 x 9 cm with wings",
      "- 1 plastic press-stud (snap) or strong button for the wings",
      "- Thread, scissors, pins; pattern template on the last section",
    ]},
    { h: "Sewing steps", p: [
      "1. Trace the pad shape (with wings) on the top and base fabrics; trace the smaller core rectangle on the absorbent layers.",
      "2. Stitch the core layers together with two lines down the middle so they never bunch when washed.",
      "3. Place the core centred on the WRONG side of the top layer; zigzag stitch it down.",
      "4. Place top and base layers right sides together; stitch around with 0.7 cm allowance, leaving a 5 cm gap.",
      "5. Turn right side out through the gap, press flat, topstitch all the way around (this closes the gap).",
      "6. Fix the snap on the wing tips - check it closes UNDER the underwear snugly.",
      "Quality check: pour 3 tablespoons of water on the centre - nothing should reach the base's outer side within 5 minutes.",
    ]},
    { h: "Care instructions to give with every pad", p: [
      "- Rinse in cold water soon after changing (cold releases blood best; hot sets the stain).",
      "- Wash with soap, rinse until water runs clear.",
      "- Dry in FULL direct sunlight - sunlight is a natural disinfectant. Do not store even slightly damp.",
      "- Replace when the fabric thins or stains no longer wash out (1-3 years).",
    ]},
    { h: "Turning it into income", p: [
      "A group producing 60 pads a week at KES 120 materials cost can wholesale 4-packs to shops and NGOs at KES 700-900. Register as a self-help group with the county social services office to access table-banking and NGO purchase orders. List your group on our Support Directory through the partnership form on the Schools Portal.",
    ]},
  ]
);

console.log("All toolkits generated into public/toolkits/");
