(() => {
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __require = /* @__PURE__ */ ((x) => typeof require !== "undefined" ? require : typeof Proxy !== "undefined" ? new Proxy(x, {
    get: (a, b) => (typeof require !== "undefined" ? require : a)[b]
  }) : x)(function(x) {
    if (typeof require !== "undefined") return require.apply(this, arguments);
    throw Error('Dynamic require of "' + x + '" is not supported');
  });
  var __commonJS = (cb, mod) => function __require2() {
    return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
  };

  // src/core/colors.js
  var require_colors = __commonJS({
    "src/core/colors.js"(exports, module) {
      var colorMeaningMap = {
        red: "energetic, bold, passionate, competitive",
        blue: "calm, trustworthy, thoughtful, loyal",
        green: "balanced, natural, peaceful, growth-minded",
        yellow: "cheerful, creative, optimistic, social",
        gold: "abundance, confidence, prestige, warmth",
        black: "powerful, elegant, mysterious, independent",
        white: "simple, clean, honest, organized",
        "off white": "soft, stable, peaceful",
        purple: "imaginative, artistic, spiritual, unique",
        orange: "adventurous, friendly, confident, fun",
        maroon: "grounded ambition, disciplined passion, depth",
        crimson: "bold action, vitality, courage, determination",
        gray: "calm, mature, balanced, reserved",
        silver: "reflective, elegant, intuitive",
        turquoise: "fresh, expressive, expansive",
        indigo: "deep thinker, spiritual, observant",
        violet: "visionary, artistic, intuitive",
        "dark gray": "steady, composed, focused"
      };
      var colorCssMap = {
        gold: "#fbbf24",
        "off white": "#f8fafc",
        "dark gray": "#4b5563"
      };
      var calendarColors = {
        power: "#a78bfa",
        digitPower: "#bef264",
        palindrome: "#f806f8",
        mirror: "#fbbf24",
        frequency: "#34d399",
        root: "#60a5fa",
        sum: "#fb7185"
      };
      var colorDisplayOrder = [
        "red",
        "gold",
        "orange",
        "white",
        "silver",
        "off white",
        "purple",
        "blue",
        "gray",
        "green",
        "turquoise",
        "yellow",
        "indigo",
        "violet",
        "black",
        "dark gray",
        "maroon",
        "crimson"
      ];
      var normalizeColorName = function(value) {
        return value.toLowerCase().trim().replace(/\s+/g, " ");
      };
      var getColorMeaning = function(colorName) {
        const normalized = normalizeColorName(colorName);
        const withHyphen = normalized.replace(/\s+/g, "-");
        const withSpace = normalized.replace(/-/g, " ");
        return colorMeaningMap[normalized] || colorMeaningMap[withHyphen] || colorMeaningMap[withSpace] || null;
      };
      var getColorCss2 = function(colorName) {
        const normalized = normalizeColorName(colorName);
        const withHyphen = normalized.replace(/\s+/g, "-");
        const withSpace = normalized.replace(/-/g, " ");
        return colorCssMap[normalized] || colorCssMap[withHyphen] || colorCssMap[withSpace] || normalized;
      };
      var getOrderedColorEntries2 = function() {
        return colorDisplayOrder.filter((name) => Object.prototype.hasOwnProperty.call(colorMeaningMap, name)).map((name) => [name, colorMeaningMap[name]]);
      };
      module.exports = {
        colorMeaningMap,
        colorCssMap,
        calendarColors,
        colorDisplayOrder,
        getColorMeaning,
        getColorCss: getColorCss2,
        getOrderedColorEntries: getOrderedColorEntries2
      };
    }
  });

  // src/core/numerology.js
  var require_numerology = __commonJS({
    "src/core/numerology.js"(exports, module) {
      var { getColorMeaning } = require_colors();
      var reduceToSingleDigit = function(value) {
        const sum = value.toString().split("").reduce((acc, digit) => acc + parseInt(digit, 10), 0);
        return sum > 9 ? reduceToSingleDigit(sum.toString()) : sum;
      };
      var bhagyanka = function(dob) {
        const cleanedDob = dob.replace(/[^0-9]/g, "");
        return reduceToSingleDigit(cleanedDob);
      };
      var mulank = function(dob) {
        const day = dob.toString().split("-")[0];
        return reduceToSingleDigit(day);
      };
      var getCurrentAge = function(dob, today = /* @__PURE__ */ new Date()) {
        const [day, month, year] = dob.split("-").map(Number);
        const currentYear = today.getFullYear();
        const currentMonth = today.getMonth() + 1;
        const isFutureDate = year > currentYear || year === currentYear && (month > currentMonth || month === currentMonth && day > today.getDate());
        if (isFutureDate) {
          throw new Error("DOB cannot be in the future.");
        }
        let years = currentYear - year;
        let months = currentMonth - month;
        if (today.getDate() < day) {
          months -= 1;
        }
        if (months < 0) {
          years -= 1;
          months += 12;
        }
        return `${years}y ${months}m`;
      };
      var planetaryRulers = {
        1: "Sun: leadership, ambition, independence.",
        2: "Moon: emotions, intuition, sensitivity.",
        3: "Jupiter: growth, wisdom, positivity.",
        4: "Rahu/Uranus: structure, discipline, unconventionality.",
        5: "Mercury: communication, adaptability, intellect.",
        6: "Venus: harmony, beauty, relationships.",
        7: "Ketu/Neptune: spirituality, reflection, analysis.",
        8: "Saturn: karma, resilience, material stability.",
        9: "Mars: courage, action, humanitarian energy."
      };
      var favoriteColors = [
        {
          day: [1, 10, 19, 28],
          luckyColor: ["Red", "Golden", "Orange"],
          sign: "Confidence and leadership",
          status: "Natural leaders"
        },
        {
          day: [2, 11, 20, 29],
          luckyColor: ["White", "Silver", "Off-White"],
          sign: "Peace and harmony",
          status: "Balance seekers"
        },
        {
          day: [3, 12, 21, 30],
          luckyColor: ["Purple", "Shades of Yellow"],
          sign: "Growth and renewal",
          status: "Creative optimists"
        },
        {
          day: [4, 13, 22, 31],
          luckyColor: ["Blue", "Gray"],
          sign: "Stability and trust",
          status: "Practical builders"
        },
        {
          day: [5, 14, 23],
          luckyColor: ["Green", "Turquoise"],
          sign: "Balance and prosperity",
          status: "Adaptive thinkers"
        },
        {
          day: [6, 15, 24],
          luckyColor: ["Yellow", "Gold"],
          sign: "Joy and optimism",
          status: "Nurturing personalities"
        },
        {
          day: [7, 16, 25],
          luckyColor: ["Indigo", "Violet"],
          sign: "Intuition and wisdom",
          status: "Reflective minds"
        },
        {
          day: [8, 17, 26],
          luckyColor: ["Black", "Dark Gray"],
          sign: "Power and authority",
          status: "Strong executors"
        },
        {
          day: [9, 18, 27],
          luckyColor: ["Maroon", "Crimson"],
          sign: "Compassion and courage",
          status: "Humanitarian force"
        }
      ];
      var letterNumerologyValues = {
        A: 1,
        B: 2,
        C: 3,
        D: 4,
        E: 5,
        F: 8,
        G: 3,
        H: 5,
        I: 1,
        J: 1,
        K: 2,
        L: 3,
        M: 4,
        N: 5,
        O: 7,
        P: 8,
        Q: 1,
        R: 2,
        S: 3,
        T: 4,
        U: 6,
        V: 6,
        W: 6,
        X: 5,
        Y: 1,
        Z: 7
      };
      var getPlanetaryRuler = function(number) {
        return planetaryRulers[number] || null;
      };
      var getLuckyColorProfile = function(number) {
        return favoriteColors.find((entry) => entry.day.includes(number)) || null;
      };
      var enrichLuckyProfile = function(profile) {
        if (!profile) {
          return null;
        }
        return {
          ...profile,
          colorMeanings: profile.luckyColor.map((name) => ({
            color: name,
            meaning: getColorMeaning(name)
          }))
        };
      };
      var getNumberDetails2 = function(number, label) {
        return {
          type: label,
          number,
          planetaryRuler: getPlanetaryRuler(number),
          luckyProfile: enrichLuckyProfile(getLuckyColorProfile(number))
        };
      };
      var getNameNumber = function(name) {
        const cleanedName = name.toUpperCase().replace(/[^A-Z]/g, "");
        const total = cleanedName.split("").reduce((sum, ch) => sum + (letterNumerologyValues[ch] || 0), 0);
        return reduceToSingleDigit(total);
      };
      var getNumerologyFromName2 = function(name) {
        const nameNumber = getNameNumber(name);
        return {
          name,
          nameNumber,
          nameDetails: getNumberDetails2(nameNumber, "name")
        };
      };
      var getNumerologyFromDob2 = function(dob) {
        const m = mulank(dob);
        const b = bhagyanka(dob);
        return {
          dob,
          age: getCurrentAge(dob),
          mulank: m,
          bhagyank: b,
          mulankDetails: getNumberDetails2(m, "mulank"),
          bhagyankDetails: getNumberDetails2(b, "bhagyank")
        };
      };
      module.exports = {
        reduceToSingleDigit,
        bhagyanka,
        mulank,
        planetaryRulers,
        favoriteColors,
        letterNumerologyValues,
        getPlanetaryRuler,
        getLuckyColorProfile,
        enrichLuckyProfile,
        getNumberDetails: getNumberDetails2,
        getNameNumber,
        getNumerologyFromName: getNumerologyFromName2,
        getNumerologyFromDob: getNumerologyFromDob2,
        getCurrentAge
      };
    }
  });

  // src/core/validation.js
  var require_validation = __commonJS({
    "src/core/validation.js"(exports, module) {
      var normalizeDob2 = function(value) {
        const trimmed = value.trim();
        const cleaned = /^\d{8}$/.test(trimmed) ? `${trimmed.slice(0, 2)}-${trimmed.slice(2, 4)}-${trimmed.slice(4)}` : trimmed.replace(/\//g, "-");
        if (!/^\d{2}-\d{2}-\d{4}$/.test(cleaned)) {
          throw new Error("DOB must be in DD-MM-YYYY format.");
        }
        const [dayStr, monthStr, yearStr] = cleaned.split("-");
        const day = parseInt(dayStr, 10);
        const month = parseInt(monthStr, 10);
        const year = parseInt(yearStr, 10);
        const testDate = new Date(year, month - 1, day);
        const isValid = testDate.getFullYear() === year && testDate.getMonth() === month - 1 && testDate.getDate() === day;
        if (!isValid) {
          throw new Error("DOB is not a valid calendar date.");
        }
        return cleaned;
      };
      var normalizeDigitInput2 = function(value, label) {
        const n = parseInt(value, 10);
        if (Number.isNaN(n) || n < 1 || n > 9) {
          throw new Error(`${label} must be a number between 1 and 9.`);
        }
        return n;
      };
      var normalizeName2 = function(value) {
        const cleaned = value.trim();
        const lettersOnly = cleaned.replace(/[^A-Za-z]/g, "");
        if (!lettersOnly) {
          throw new Error("Name must contain at least one alphabet letter.");
        }
        return cleaned;
      };
      module.exports = {
        normalizeDob: normalizeDob2,
        normalizeDigitInput: normalizeDigitInput2,
        normalizeName: normalizeName2
      };
    }
  });

  // src/core/loshu.js
  var require_loshu = __commonJS({
    "src/core/loshu.js"(exports, module) {
      var LO_SHU_GRID = [
        [4, 9, 2],
        [3, 5, 7],
        [8, 1, 6]
      ];
      var LO_SHU_LINES = [
        {
          id: "mental",
          numbers: [4, 9, 2],
          name: "Mental Plane"
        },
        {
          id: "emotional",
          numbers: [3, 5, 7],
          name: "Emotional Plane"
        },
        {
          id: "practical",
          numbers: [8, 1, 6],
          name: "Practical Plane"
        },
        {
          id: "thought",
          numbers: [4, 3, 8],
          name: "Thought"
        },
        {
          id: "willpower",
          numbers: [9, 5, 1],
          name: "Willpower"
        },
        {
          id: "action",
          numbers: [2, 7, 6],
          name: "Action"
        },
        {
          id: "diagonal-456",
          numbers: [4, 5, 6],
          name: "Diagonal 4-5-6"
        },
        {
          id: "diagonal-258",
          numbers: [2, 5, 8],
          name: "Diagonal 2-5-8"
        }
      ];
      var createNumberCounts = function() {
        return {
          1: 0,
          2: 0,
          3: 0,
          4: 0,
          5: 0,
          6: 0,
          7: 0,
          8: 0,
          9: 0
        };
      };
      var getDobDigits = function(dob) {
        return String(dob).replace(/\D/g, "").split("").map(Number).filter((digit) => digit !== 0);
      };
      var getNumberCounts = function(dob) {
        const counts = createNumberCounts();
        getDobDigits(dob).forEach((digit) => {
          counts[digit] += 1;
        });
        return counts;
      };
      var getMissingNumbers = function(counts) {
        return Object.keys(counts).filter((number) => counts[number] === 0).map(Number);
      };
      var getRepeatedNumbers = function(counts) {
        return Object.keys(counts).filter((number) => counts[number] > 1).map((number) => ({
          number: Number(number),
          count: counts[number]
        }));
      };
      var getArrows = function(counts) {
        return LO_SHU_LINES.map((line) => ({
          ...line,
          active: line.numbers.every((number) => counts[number] > 0),
          missing: line.numbers.every((number) => counts[number] === 0)
        }));
      };
      var getLoShuAnalysis2 = function(dob) {
        const digits = getDobDigits(dob);
        const counts = getNumberCounts(dob);
        return {
          dob,
          digits,
          totalDigits: digits.length,
          grid: LO_SHU_GRID,
          counts,
          missingNumbers: getMissingNumbers(counts),
          repeatedNumbers: getRepeatedNumbers(counts),
          arrows: getArrows(counts)
        };
      };
      module.exports = {
        LO_SHU_GRID,
        LO_SHU_LINES,
        getDobDigits,
        getNumberCounts,
        getMissingNumbers,
        getRepeatedNumbers,
        getArrows,
        getLoShuAnalysis: getLoShuAnalysis2
      };
    }
  });

  // src/config/loshu_config/number-meanings.js
  var require_number_meanings = __commonJS({
    "src/config/loshu_config/number-meanings.js"(exports, module) {
      var NUMBER_MEANINGS = {
        1: {
          number: 1,
          title: "The Initiator",
          planet: "Sun",
          element: "Water (Lo Shu element mapping)",
          keywords: ["Leadership", "Independence", "Confidence", "Individuality", "Ambition", "Communication"],
          coreMeaning: "In traditional Lo Shu interpretation, 1 is associated with self-expression, initiative, and the confidence to take a first step. Its balance is purposeful independence: acting from conviction while remaining open to feedback.",
          personality: "A balanced 1 is often described as direct, self-starting, and comfortable forming an original view. They may prefer clear goals and room to act, while learning that collaboration can strengthen rather than diminish individuality.",
          positiveTraits: ["Initiative and self-motivation", "Candid self-expression", "Courage to begin unfamiliar work", "Ability to encourage others through example"],
          negativeTraits: ["Impatience with slower processes", "Stubbornness when challenged", "Overidentifying with recognition", "Speaking over quieter perspectives"],
          strengths: ["Starting projects", "Making a clear case", "Taking responsibility", "Recovering confidence after setbacks"],
          weaknesses: ["May resist advice", "Can confuse decisiveness with certainty", "May underuse teamwork", "Can become discouraged by criticism"],
          career: "Roles involving initiative, entrepreneurship, communication, management, or visible ownership may feel engaging. Sustainable progress comes from listening to specialists, documenting decisions, and sharing credit.",
          finance: "A preference for autonomy can support self-directed financial planning, but impulsive purchases made to signal success may undermine longer-term aims. Written budgets and independent review can help.",
          relationships: "Directness and loyalty can make intentions easy to understand. Relationship balance improves when confidence is paired with curiosity, compromise, and room for a partner's separate goals.",
          family: "Often willing to take charge in practical situations. Shared planning and inviting other family members to lead sometimes can prevent responsibility from becoming control.",
          communication: "Usually clearest with concise, honest language. Pausing for questions and reflecting back what was heard can make strong opinions feel collaborative rather than final.",
          emotionalNature: "May prefer to regain composure privately and can hide uncertainty behind confidence. Naming feelings before choosing a response supports steadier connection.",
          leadership: "Leads naturally through initiative and visible accountability. The strongest style makes space for dissent and develops other people's independence.",
          decisionMaking: "Can decide quickly when a goal is clear. A short review of evidence, alternatives, and affected people helps reduce avoidable haste.",
          spirituality: "Self-reflection can focus on the difference between healthy self-respect and ego-driven approval seeking. Practices that build humility alongside agency may be useful.",
          challenges: ["Balancing independence with cooperation", "Receiving criticism without treating it as rejection", "Sustaining effort after the excitement of a new start"],
          recommendations: ["State an opinion, then invite a different view", "Break ambitious goals into shared, reviewable steps", "Practice giving credit as deliberately as taking responsibility"]
        },
        2: {
          number: 2,
          title: "The Diplomat",
          planet: "Moon",
          element: "Earth (Lo Shu element mapping)",
          keywords: ["Sensitivity", "Cooperation", "Relationships", "Intuition", "Diplomacy", "Emotions"],
          coreMeaning: "Traditional Lo Shu themes connect 2 with sensitivity, partnership, and the ability to notice how people affect one another. Its balanced expression is compassionate cooperation with clear personal boundaries.",
          personality: "A balanced 2 is often described as perceptive, considerate, and attentive to tone. They may help groups find common ground, while needing practice to distinguish their own preferences from the wishes of others.",
          positiveTraits: ["Empathy and tact", "Patience in collaboration", "Strong observation of social cues", "Ability to mediate disagreement"],
          negativeTraits: ["Emotional dependency", "Avoiding necessary conflict", "Taking feedback too personally", "Over-accommodating until resentment builds"],
          strengths: ["Listening carefully", "Building trust", "Supporting partnerships", "Noticing unspoken concerns"],
          weaknesses: ["May hesitate to act alone", "Can seek reassurance excessively", "May suppress needs", "Can become overwhelmed by others' emotions"],
          career: "Collaborative work, mediation, client care, coordination, research support, and people-centered roles may suit these themes. Clear responsibilities help prevent support work from becoming invisible or unlimited.",
          finance: "A caring nature can lead to generous spending for family or friends. Setting a giving limit and keeping personal savings separate can preserve generosity without neglecting security.",
          relationships: "Warmth and emotional attentiveness can deepen partnership. Healthy relationships also require direct requests, independent interests, and the ability to tolerate respectful disagreement.",
          family: "May act as an emotional bridge between relatives. It is helpful to support connection without becoming responsible for resolving every family tension.",
          communication: "Often reads nuance well and can phrase difficult topics gently. Direct statements of needs can complement diplomacy and reduce misunderstanding.",
          emotionalNature: "Feelings may be vivid and responsive to the surrounding environment. Regular time alone, grounding routines, and naming emotions can restore perspective.",
          leadership: "Leads through inclusion, listening, and coordination rather than command. Clear decisions and boundaries keep consensus-building from turning into indecision.",
          decisionMaking: "May weigh the effects on everyone involved. A deadline and a short list of personal priorities can prevent endless consultation.",
          spirituality: "Reflection may center on compassion, connection, and emotional balance. Quiet practices can help distinguish intuition from anxiety or a desire to please.",
          challenges: ["Maintaining boundaries while remaining caring", "Speaking up before frustration accumulates", "Making choices without constant reassurance"],
          recommendations: ["Practice one clear request each day", "Set limits on time, money, and emotional labor", "Use a decision deadline after gathering sufficient information"]
        },
        3: {
          number: 3,
          title: "The Learner",
          planet: "Jupiter",
          element: "Wood (Lo Shu element mapping)",
          keywords: ["Knowledge", "Education", "Creativity", "Learning", "Expression", "Wisdom"],
          coreMeaning: "The traditional theme for 3 is learning expressed through curiosity, creativity, and communication. Its balanced form turns ideas into finished work and shares knowledge in ways others can use.",
          personality: "A balanced 3 is often described as imaginative, interested in new subjects, and energized by exchange. Focus grows when exploration is paired with structure and a deliberate choice of priorities.",
          positiveTraits: ["Curiosity and openness", "Creative communication", "Optimism about learning", "Ability to make ideas engaging"],
          negativeTraits: ["Scattered attention", "Overpromising during a burst of enthusiasm", "Talking past practical details", "Seeking novelty before completing work"],
          strengths: ["Explaining concepts", "Generating alternatives", "Learning through discussion", "Connecting ideas across fields"],
          weaknesses: ["May abandon repetitive tasks", "Can struggle to prioritize", "May mistake enthusiasm for readiness", "Can avoid detailed follow-through"],
          career: "Education, writing, design, research communication, media, training, and roles that translate complex ideas may be engaging. Milestones and editorial review help convert creativity into reliable results.",
          finance: "Optimism may encourage investment in courses, tools, or exciting opportunities. Comparing total cost, usefulness, and payback before spending protects long-term plans.",
          relationships: "Humor and expressive conversation can bring energy to relationships. Listening fully and following through on commitments builds trust beyond shared excitement.",
          family: "May encourage learning and creativity in family life. Consistent routines can make support more dependable than occasional bursts of inspiration.",
          communication: "Often expressive and story-oriented. Concise summaries and checking what the other person needs from a conversation improve clarity.",
          emotionalNature: "Mood may lift through creative activity and social exchange. Quiet time can help process feelings that are otherwise covered by constant stimulation.",
          leadership: "Can motivate a group by presenting a compelling possibility. Progress tracking and practical delegation keep the vision connected to delivery.",
          decisionMaking: "May see many possibilities and delay choosing among them. Define success criteria first, then compare options against those criteria.",
          spirituality: "Learning, contemplation, and creative practice may support a sense of meaning. A steady practice can be more grounding than collecting many disconnected ideas.",
          challenges: ["Maintaining focus across long projects", "Separating evidence from optimism", "Finishing before starting another idea"],
          recommendations: ["Keep no more than three active priorities", "Break projects into weekly deliverables", "Use a completion checklist before pursuing a new direction"]
        },
        4: {
          number: 4,
          title: "The Organizer",
          planet: "Rahu",
          element: "Wood (Lo Shu element mapping)",
          keywords: ["Organization", "Discipline", "Practicality", "Structure", "Stability", "Hard work"],
          coreMeaning: "Traditional Lo Shu themes associate 4 with planning, order, and practical effort. Its balanced expression creates dependable structures while staying flexible when conditions change.",
          personality: "A balanced 4 is often described as methodical, observant, and motivated by clear expectations. They may build trust through consistency, while needing to avoid treating every deviation as a threat to stability.",
          positiveTraits: ["Reliability and persistence", "Careful planning", "Practical problem-solving", "Respect for commitments"],
          negativeTraits: ["Rigidity", "Excessive caution", "Judging different approaches too quickly", "Overworking to maintain control"],
          strengths: ["Organizing complex tasks", "Building repeatable processes", "Tracking details", "Completing steady work"],
          weaknesses: ["May resist experimentation", "Can focus on procedure over purpose", "May struggle to delegate", "Can become self-critical when plans change"],
          career: "Operations, engineering, administration, project coordination, quality work, and roles requiring consistency can fit these themes. Periodic process reviews prevent structure from becoming unnecessary bureaucracy.",
          finance: "Planning and caution can support dependable financial habits. Allowing a modest, intentional budget for change can keep prudence from becoming fear of every risk.",
          relationships: "Consistency can create a strong sense of reliability. Flexibility, affection, and willingness to renegotiate routines help relationships stay responsive.",
          family: "Often values stable routines and practical support. Sharing the planning load and accepting different household methods can reduce friction.",
          communication: "Usually prefers specific, actionable information. Explaining the reason behind a rule makes practical guidance easier to receive.",
          emotionalNature: "May process emotions through action and order. Naming uncertainty instead of immediately trying to control it can bring relief.",
          leadership: "Leads through preparation, standards, and dependable follow-through. Good leadership also adapts the plan when evidence changes.",
          decisionMaking: "May favor proven options and thorough risk checks. A time limit for research can help prevent useful caution from turning into paralysis.",
          spirituality: "Reflection may emphasize patience, integrity, and the meaning of ordinary responsibilities. Practices that allow uncertainty can balance a strong preference for control.",
          challenges: ["Adapting when a reliable plan no longer fits", "Delegating without micromanaging", "Making space for rest and experimentation"],
          recommendations: ["Review rules periodically and remove those without a current purpose", "Delegate outcomes rather than every step", "Schedule rest with the same seriousness as work"]
        },
        5: {
          number: 5,
          title: "The Balancer",
          planet: "Mercury",
          element: "Earth (Lo Shu element mapping)",
          keywords: ["Balance", "Communication", "Adaptability", "Intelligence", "Freedom", "Versatility"],
          coreMeaning: "The central Lo Shu 5 is traditionally linked with balance, adaptation, and the ability to connect different parts of a situation. Its balanced expression responds to change without losing a stable center.",
          personality: "A balanced 5 is often described as versatile and quick to understand changing circumstances. They may mediate between different viewpoints, while needing routines that protect focus and emotional steadiness.",
          positiveTraits: ["Adaptability", "Clear exchange of ideas", "Mental versatility", "Ability to restore perspective"],
          negativeTraits: ["Inconsistency", "Restlessness", "Overanalysis", "Changing direction to escape discomfort"],
          strengths: ["Connecting people and ideas", "Learning new systems", "Communicating across differences", "Adjusting plans constructively"],
          weaknesses: ["May lose focus among options", "Can delay commitment", "May intellectualize emotions", "Can seek freedom without planning consequences"],
          career: "Communication, analysis, teaching, mediation, consulting, and roles with varied problems may be engaging. A few stable priorities help preserve depth while allowing variety.",
          finance: "Flexibility can help adapt to changing income or goals, but frequent small decisions may accumulate. Automated saving and scheduled reviews reduce decision fatigue.",
          relationships: "Conversation and adaptability can make partnership lively. Consistent agreements and honest follow-through help prevent changeability from feeling unreliable.",
          family: "May adapt to different family members and help coordinate plans. Stable rituals can provide continuity while schedules change.",
          communication: "Often enjoys comparing perspectives and finding common ground. Summarizing an agreement and its next step prevents discussion from remaining abstract.",
          emotionalNature: "Can shift between analytical distance and strong responsiveness. Pausing to identify the feeling before explaining it can support emotional balance.",
          leadership: "Leads through integration, communication, and flexible problem-solving. Clear ownership prevents adaptability from becoming a lack of direction.",
          decisionMaking: "May compare many alternatives and keep revisiting a choice. Set a decision date and define which new evidence would justify changing course.",
          spirituality: "Reflection may focus on balance, attention, and presence amid change. Repeated simple practices can provide continuity without restricting exploration.",
          challenges: ["Maintaining direction amid many interests", "Following through after an initial decision", "Balancing analysis with emotional awareness"],
          recommendations: ["Choose a small number of commitments for each month", "Use a written decision log", "Create a regular routine for saving, rest, and reflection"]
        },
        6: {
          number: 6,
          title: "The Nurturer",
          planet: "Venus",
          element: "Metal (Lo Shu element mapping)",
          keywords: ["Love", "Family", "Responsibility", "Harmony", "Beauty", "Comfort"],
          coreMeaning: "Traditional themes for 6 center on care, responsibility, harmony, and appreciation of beauty. Its balanced form supports others while respecting limits and shared responsibility.",
          personality: "A balanced 6 is often described as warm, dependable, and attentive to the comfort of people and surroundings. They may create welcoming spaces, while needing to distinguish care from doing everything themselves.",
          positiveTraits: ["Generosity and warmth", "Reliability in close relationships", "Aesthetic sensitivity", "Commitment to shared wellbeing"],
          negativeTraits: ["Overindulgence", "Taking on too much responsibility", "Perfectionism about home or appearance", "Giving advice when support was not requested"],
          strengths: ["Providing practical care", "Maintaining relationships", "Creating harmonious environments", "Remembering others' needs"],
          weaknesses: ["May neglect personal goals", "Can use spending to create comfort", "May become controlling when worried", "Can expect appreciation without stating needs"],
          career: "Care, hospitality, design, education, community service, and roles that improve people's environments may feel meaningful. Clear boundaries protect against unpaid or unrecognized overextension.",
          finance: "Comfort and generosity can be priorities. A planned household budget, savings target, and considered giving limit can support both enjoyment and security.",
          relationships: "Affection and loyalty are often valued. Mutual care grows healthier when responsibilities are discussed rather than silently assumed.",
          family: "May take a central role in family support and traditions. Inviting relatives to share practical and emotional labor keeps care sustainable.",
          communication: "Often warm and reassuring. Directly naming personal limits and preferences is as important as offering encouragement.",
          emotionalNature: "May be strongly affected by the wellbeing of loved ones. Self-care and separate interests help maintain a stable identity within caring roles.",
          leadership: "Leads through service, cohesion, and attention to people's needs. Delegating and recognizing others' contributions prevents overfunctioning.",
          decisionMaking: "May prioritize harmony and comfort. Include long-term needs and personal capacity, not only immediate relief for others.",
          spirituality: "Reflection may involve compassion, gratitude, and responsible care. Practices centered on self-compassion can balance service to others.",
          challenges: ["Setting boundaries without guilt", "Avoiding perfectionism and overindulgence", "Allowing others to contribute imperfectly"],
          recommendations: ["Ask before taking responsibility for someone else's task", "Set a realistic comfort and generosity budget", "Protect regular time for independent interests"]
        },
        7: {
          number: 7,
          title: "The Seeker",
          planet: "Ketu",
          element: "Metal (Lo Shu element mapping)",
          keywords: ["Spirituality", "Introspection", "Wisdom", "Research", "Analysis", "Self-discovery"],
          coreMeaning: "Traditional Lo Shu themes associate 7 with reflection, analysis, and learning through experience. Its balanced expression uses solitude for insight while remaining connected to practical life and trusted people.",
          personality: "A balanced 7 is often described as observant, thoughtful, and selective about where attention goes. They may prefer depth over small talk, while needing to share their inner process rather than withdraw indefinitely.",
          positiveTraits: ["Analytical curiosity", "Capacity for reflection", "Interest in research", "Independent judgment"],
          negativeTraits: ["Isolation", "Excessive skepticism", "Overthinking", "Keeping concerns private until they become difficult"],
          strengths: ["Investigating complex topics", "Noticing patterns", "Learning from experience", "Working independently"],
          weaknesses: ["May appear emotionally distant", "Can delay action until certainty arrives", "May mistrust useful support", "Can overemphasize solitary work"],
          career: "Research, analysis, technology, investigation, writing, and specialist work may suit these themes. Planned collaboration helps ensure careful insight reaches people who can use it.",
          finance: "Cautious research can support informed choices, but endless comparison may delay reasonable action. Define what evidence is sufficient before evaluating options.",
          relationships: "Depth and trust may matter more than constant contact. Communicating a need for space and returning when promised can prevent solitude from being misread as rejection.",
          family: "May be a thoughtful source of perspective but can seem reserved. Small, consistent gestures of presence help maintain connection.",
          communication: "Often precise and reflective. Sharing an early draft of an idea can invite dialogue before it has been privately refined for too long.",
          emotionalNature: "May analyze feelings before expressing them. Naming an emotion without immediately solving it can make vulnerability feel more manageable.",
          leadership: "Leads through expertise, observation, and careful judgment. Visibility and timely communication help others benefit from quiet preparation.",
          decisionMaking: "Can examine evidence deeply and identify overlooked risks. A deadline and a distinction between reversible and irreversible choices can reduce overthinking.",
          spirituality: "Introspection, study, and contemplative practice may be meaningful. Grounded routines and relationships help integrate insight into daily conduct.",
          challenges: ["Avoiding excessive isolation", "Acting without total certainty", "Sharing emotions before withdrawal becomes entrenched"],
          recommendations: ["Schedule regular connection with trusted people", "Set a research cutoff for decisions", "Translate one insight each week into a practical action"]
        },
        8: {
          number: 8,
          title: "The Steward",
          planet: "Saturn",
          element: "Earth (Lo Shu element mapping)",
          keywords: ["Discipline", "Karma", "Patience", "Management", "Persistence", "Responsibility"],
          coreMeaning: "Traditional themes for 8 emphasize patience, responsibility, and long-range effort. Its balanced form manages resources carefully and measures achievement without reducing life to work or status.",
          personality: "A balanced 8 is often described as persistent, organized, and comfortable with responsibility. They may pursue durable outcomes, while needing to avoid excessive seriousness and harsh self-judgment.",
          positiveTraits: ["Long-term commitment", "Practical management", "Patience under pressure", "Respect for accountability"],
          negativeTraits: ["Excessive seriousness", "Work becoming a measure of worth", "Pessimism during delays", "Overcontrol of people or resources"],
          strengths: ["Managing complex responsibilities", "Maintaining financial records", "Working toward distant goals", "Persisting through setbacks"],
          weaknesses: ["May discount rest and play", "Can be slow to trust", "May expect immediate discipline from others", "Can interpret delay as personal failure"],
          career: "Management, finance, operations, public administration, and long-term projects may appeal. Sustainable leadership includes fair workload, ethical standards, and succession planning.",
          finance: "Planning and patience can support long-term security. Avoiding excessive risk is useful, but so is periodically reviewing whether caution has become an obstacle to reasonable opportunity.",
          relationships: "Reliability and commitment may be central. Warmth, flexibility, and open discussion of priorities prevent responsibility from crowding out affection.",
          family: "May be trusted with practical duties and long-term planning. Sharing responsibility and allowing others to learn through mistakes supports healthy family roles.",
          communication: "Often favors direct, outcome-focused discussion. Recognizing effort and expressing appreciation can make practical feedback feel supportive.",
          emotionalNature: "May contain emotion to remain functional under pressure. Regular reflection and honest conversations can prevent accumulated stress from appearing as distance.",
          leadership: "Leads through structure, accountability, and persistence. Fairness and empathy are essential complements to high standards.",
          decisionMaking: "Often evaluates consequences and long-term sustainability. Consideration of human impact alongside measurable outcomes improves decisions.",
          spirituality: "Reflection may involve responsibility, patience, and the meaning of achievement. Practices that value presence independent of productivity can restore balance.",
          challenges: ["Managing delay without becoming discouraged", "Keeping work and identity distinct", "Using authority without excessive control"],
          recommendations: ["Set boundaries around work hours", "Review long-term goals for both results and wellbeing", "Practice delegation and acknowledge others' contributions"]
        },
        9: {
          number: 9,
          title: "The Advocate",
          planet: "Mars",
          element: "Fire (Lo Shu element mapping)",
          keywords: ["Courage", "Energy", "Compassion", "Action", "Ambition", "Humanitarianism"],
          coreMeaning: "Traditional Lo Shu themes connect 9 with courage, action, and concern for broader human needs. Its balanced form channels energy into effective service without sacrificing rest, patience, or discernment.",
          personality: "A balanced 9 is often described as energetic, determined, and moved by causes beyond personal gain. They may act decisively, while needing to distinguish urgency from importance and conviction from anger.",
          positiveTraits: ["Courage and initiative", "Compassion for others", "Determination", "Willingness to defend fairness"],
          negativeTraits: ["Impatience", "Aggressive communication under stress", "Taking on unsustainable causes", "Acting before understanding all sides"],
          strengths: ["Mobilizing action", "Staying committed to a cause", "Responding in a crisis", "Inspiring courage in others"],
          weaknesses: ["May burn out through overcommitment", "Can escalate conflict", "May neglect detail", "Can struggle to pause after a goal is met"],
          career: "Advocacy, emergency response, leadership, community work, sport, and action-oriented roles may be energizing. Planning and collaboration ensure effort produces durable rather than only immediate outcomes.",
          finance: "Generosity and strong convictions can influence financial choices. Set limits for charitable giving and assess risk independently of emotional urgency.",
          relationships: "Passion and loyalty can bring intensity to partnership. Listening, repair after conflict, and respecting differences in pace help maintain trust.",
          family: "May step forward quickly to protect or support loved ones. Asking what help is wanted and sharing responsibility avoids taking over.",
          communication: "Can be persuasive and energetic. Slowing down, asking clarifying questions, and avoiding absolute language helps strong views remain constructive.",
          emotionalNature: "Feelings may arrive with substantial energy and motivate immediate action. Physical grounding and a cooling-off interval can improve response choice.",
          leadership: "Leads through courage, visible effort, and willingness to take responsibility. Patience and consultation help prevent momentum from overriding good judgment.",
          decisionMaking: "May decide quickly when values are engaged. A brief check of evidence, consequences, and alternatives protects against impulsive escalation.",
          spirituality: "Reflection may center on compassion, courage, and service. Sustainable practice includes care for oneself as part of care for others.",
          challenges: ["Balancing urgency with patience", "Avoiding burnout while serving others", "Expressing anger without causing unnecessary harm"],
          recommendations: ["Pause before high-stakes responses", "Choose a sustainable scope for service", "Pair ambitious action with recovery and reflection"]
        }
      };
      module.exports = { NUMBER_MEANINGS };
    }
  });

  // src/config/loshu_config/missing-number-meanings.js
  var require_missing_number_meanings = __commonJS({
    "src/config/loshu_config/missing-number-meanings.js"(exports, module) {
      var MISSING_NUMBER_MEANINGS = {
        1: {
          number: 1,
          title: "Missing Number 1",
          theme: "Confidence and self-expression",
          interpretation: "Traditional Lo Shu readings associate an absent 1 with an area to consciously develop around self-expression, initiative, and trusting one's own judgment. It is a reflective prompt, not a fixed personality diagnosis.",
          personalityChallenges: ["Hesitating to state a personal preference", "Looking for permission before beginning", "Undervaluing individual contributions"],
          communicationChallenges: ["Holding back an opinion in a group", "Finding direct requests uncomfortable", "Softening a message until its purpose is unclear"],
          relationshipChallenges: ["Depending on a partner to make decisions", "Avoiding disagreement to preserve approval", "Not clearly expressing personal needs"],
          careerChallenges: ["Waiting too long to pursue visible responsibility", "Difficulty advocating for one's work", "Uncertainty when independent action is required"],
          financialHabits: "May defer financial choices to more confident voices or postpone planning. Building basic financial literacy and making small independent decisions can strengthen agency.",
          emotionalCharacteristics: "Self-doubt may be more visible internally than externally. Encouragement helps, but durable confidence grows from recognizing one's own considered choices.",
          developmentOpportunities: ["Practice independent decision-making", "Build comfort with respectful disagreement", "Recognize personal effort and progress"],
          suggestions: ["Write down a preference before asking others for theirs", "Make one low-risk decision independently each day", "Practice sharing an opinion in a supportive setting"]
        },
        2: {
          number: 2,
          title: "Missing Number 2",
          theme: "Cooperation and emotional attunement",
          interpretation: "An absent 2 is traditionally used to reflect on cooperation, sensitivity, and reciprocal connection. It does not mean someone lacks empathy; it suggests that listening and relational pacing may benefit from deliberate practice.",
          personalityChallenges: ["Relying heavily on logic while overlooking emotional context", "Difficulty accepting help", "Impatience with indirect or gradual processes"],
          communicationChallenges: ["Missing subtle cues", "Sounding abrupt when trying to be efficient", "Listening to respond rather than understand"],
          relationshipChallenges: ["Finding compromise frustrating", "Not noticing when reassurance is needed", "Treating independence and closeness as opposites"],
          careerChallenges: ["Working effectively alone but struggling with coordination", "Underestimating the value of diplomacy", "Difficulty adapting communication to different colleagues"],
          financialHabits: "May focus on personal targets without discussing shared financial expectations. Regular, nonjudgmental planning conversations can improve cooperation around money.",
          emotionalCharacteristics: "Feelings may be recognized after a delay or translated quickly into practical problems. Naming emotions and asking others how they are feeling can improve awareness.",
          developmentOpportunities: ["Strengthen active listening", "Practice collaborative problem-solving", "Become more comfortable with mutual support"],
          suggestions: ["Reflect back the other person's point before replying", "Ask what kind of support is wanted", "Discuss shared decisions before they become urgent"]
        },
        3: {
          number: 3,
          title: "Missing Number 3",
          theme: "Learning and creative expression",
          interpretation: "Traditional readings associate an absent 3 with an opportunity to cultivate curiosity, expression, and confidence in learning. It is not evidence of low intelligence or limited creativity.",
          personalityChallenges: ["Doubting the value of personal ideas", "Avoiding unfamiliar learning situations", "Preferring certainty over experimentation"],
          communicationChallenges: ["Finding it difficult to explain an idea aloud", "Keeping questions to oneself", "Using overly technical language without checking understanding"],
          relationshipChallenges: ["Limited playful or expressive exchange", "Difficulty sharing interests", "Assuming others understand unspoken thoughts"],
          careerChallenges: ["Underusing training and development opportunities", "Hesitating to present proposals", "Difficulty making knowledge visible to others"],
          financialHabits: "May overlook the long-term value of education or skill development, or avoid comparing financial options. Learning through small, structured steps can make planning more approachable.",
          emotionalCharacteristics: "Feelings may be kept private or expressed mainly through practical action. Journaling, art, or conversation can provide low-pressure ways to articulate inner experience.",
          developmentOpportunities: ["Build a regular learning habit", "Practice explaining ideas simply", "Explore a creative activity without performance pressure"],
          suggestions: ["Keep a list of weekly questions to investigate", "Share one idea with a trusted person", "Use short courses or projects with clear milestones"]
        },
        4: {
          number: 4,
          title: "Missing Number 4",
          theme: "Structure and consistent follow-through",
          interpretation: "An absent 4 is traditionally a prompt to examine routines, planning, and practical follow-through. It does not imply laziness; supportive systems can make consistency easier for anyone.",
          personalityChallenges: ["Relying on motivation instead of repeatable routines", "Feeling overwhelmed by multi-step tasks", "Changing plans before evaluating progress"],
          communicationChallenges: ["Leaving responsibilities or expectations implicit", "Forgetting details in verbal agreements", "Finding it hard to explain a process step by step"],
          relationshipChallenges: ["Inconsistent follow-through on shared plans", "Uneven division of practical responsibilities", "Difficulty maintaining small rituals of connection"],
          careerChallenges: ["Missing deadlines without external structure", "Difficulty prioritizing competing tasks", "Starting systems that are not maintained"],
          financialHabits: "May find regular tracking or saving difficult to sustain. Automatic transfers, reminders, and simple monthly reviews can replace reliance on memory.",
          emotionalCharacteristics: "Unstructured periods can create stress that appears as restlessness or avoidance. Predictable routines and manageable task lists can support steadiness.",
          developmentOpportunities: ["Create practical routines", "Improve task sequencing", "Build confidence through completed commitments"],
          suggestions: ["Use a weekly calendar and a short daily priority list", "Break large tasks into visible steps", "Automate recurring bills and savings where appropriate"]
        },
        5: {
          number: 5,
          title: "Missing Number 5",
          theme: "Balance and adaptation",
          interpretation: "Traditional Lo Shu interpretation uses an absent 5 to reflect on balance, adaptation, and integrating competing needs. It is a developmental theme rather than a prediction of instability.",
          personalityChallenges: ["Swinging between extremes instead of adjusting gradually", "Finding it difficult to pause and reassess", "Feeling unsettled when circumstances change"],
          communicationChallenges: ["Switching topics before resolving the current one", "Difficulty balancing facts with emotional context", "Overlooking the need to summarize agreements"],
          relationshipChallenges: ["Reacting strongly to changes in plans", "Difficulty finding a middle ground", "Expecting others to infer what balance would help"],
          careerChallenges: ["Overcommitting during busy periods", "Difficulty shifting priorities smoothly", "Losing focus when several options compete"],
          financialHabits: "May alternate between restrictive spending and impulsive exceptions. A flexible plan with clear essentials and discretionary limits can be easier to maintain.",
          emotionalCharacteristics: "Stress may make it harder to return to a steady baseline. Regular sleep, movement, and reflection can help restore perspective.",
          developmentOpportunities: ["Practice measured responses to change", "Integrate practical and emotional information", "Develop sustainable routines"],
          suggestions: ["Pause before changing an important plan", "Use a written midpoint review for goals", "Keep flexible budgets and schedules with clear boundaries"]
        },
        6: {
          number: 6,
          title: "Missing Number 6",
          theme: "Care and shared responsibility",
          interpretation: "An absent 6 is traditionally associated with consciously developing care, responsibility, and attention to shared wellbeing. It does not mean a person is uncaring; people express care in different ways.",
          personalityChallenges: ["Prioritizing tasks over emotional connection", "Feeling unsure how to offer support", "Resisting responsibilities that feel imposed"],
          communicationChallenges: ["Giving practical solutions when empathy is wanted", "Forgetting to express appreciation", "Finding affectionate language unfamiliar"],
          relationshipChallenges: ["Difficulty sustaining shared routines", "Undercommunicating care", "Expecting closeness without discussing responsibilities"],
          careerChallenges: ["Overlooking the human impact of decisions", "Finding service roles emotionally demanding", "Difficulty balancing personal goals with team needs"],
          financialHabits: "May treat household or family planning as separate from emotional wellbeing. Clear conversations about shared costs and contributions can prevent avoidable tension.",
          emotionalCharacteristics: "Care may be shown through action more readily than verbal reassurance. Recognizing both forms of care can strengthen relationships.",
          developmentOpportunities: ["Practice reliable acts of care", "Build appreciation into everyday communication", "Clarify shared responsibilities"],
          suggestions: ["Ask loved ones what support feels meaningful", "Create a sustainable plan for household duties", "Express appreciation specifically and regularly"]
        },
        7: {
          number: 7,
          title: "Missing Number 7",
          theme: "Reflection and inner understanding",
          interpretation: "Traditional readings associate an absent 7 with an invitation to develop reflection, patience, and learning from experience. It does not indicate a lack of wisdom or spirituality.",
          personalityChallenges: ["Rushing past reflection", "Seeking external certainty for every choice", "Finding solitude or quiet uncomfortable"],
          communicationChallenges: ["Responding before considering context", "Difficulty discussing uncertainty", "Avoiding deeper conversations"],
          relationshipChallenges: ["Focusing on activity rather than emotional understanding", "Finding it hard to ask thoughtful follow-up questions", "Not taking enough quiet time to process conflict"],
          careerChallenges: ["Moving on before reviewing lessons learned", "Underinvesting in focused research", "Making decisions without enough reflection"],
          financialHabits: "May act on immediate impressions without reviewing long-term consequences. A cooling-off period and written comparison can improve financial choices.",
          emotionalCharacteristics: "Feelings may be acted on quickly or left unexplored. Quiet reflection can help identify what is actually needed.",
          developmentOpportunities: ["Learn from experience deliberately", "Develop patience with unanswered questions", "Balance action with reflection"],
          suggestions: ["Keep a short weekly reflection journal", "Review important decisions after outcomes are known", "Schedule quiet time before responding to conflict"]
        },
        8: {
          number: 8,
          title: "Missing Number 8",
          theme: "Patience and long-term stewardship",
          interpretation: "An absent 8 is traditionally a prompt to develop patience, accountability, and steady management of resources. It is not a forecast of hardship or delayed success.",
          personalityChallenges: ["Expecting quick results from long-term efforts", "Avoiding responsibility when outcomes feel uncertain", "Losing motivation during slow progress"],
          communicationChallenges: ["Difficulty discussing limits and accountability", "Avoiding practical conversations about resources", "Taking delays as personal criticism"],
          relationshipChallenges: ["Uneven handling of long-term obligations", "Difficulty planning jointly for the future", "Frustration when others move at a different pace"],
          careerChallenges: ["Underestimating the time needed to build expertise", "Difficulty tracking long-term goals", "Avoiding management responsibilities without support"],
          financialHabits: "May neglect regular saving or record keeping, especially when goals seem distant. Small automatic contributions and transparent tracking can make progress tangible.",
          emotionalCharacteristics: "Long waits can create discouragement or urgency. Measuring small milestones can help sustain patience.",
          developmentOpportunities: ["Build long-range planning skills", "Practice accountability without harshness", "Develop patience with gradual progress"],
          suggestions: ["Set quarterly goals with monthly checkpoints", "Track recurring expenses and savings consistently", "Treat setbacks as information for adjusting the plan"]
        },
        9: {
          number: 9,
          title: "Missing Number 9",
          theme: "Courage and purposeful action",
          interpretation: "Traditional Lo Shu themes associate an absent 9 with developing courage, initiative, and the ability to act on values. It does not imply a lack of compassion or ambition.",
          personalityChallenges: ["Hesitating when action carries visibility", "Avoiding difficult but necessary conversations", "Doubting the ability to influence outcomes"],
          communicationChallenges: ["Finding assertive language difficult", "Delaying a clear response", "Avoiding advocacy when a boundary is crossed"],
          relationshipChallenges: ["Not speaking up about recurring problems", "Difficulty initiating repair after conflict", "Suppressing personal goals to avoid tension"],
          careerChallenges: ["Underrepresenting one's work", "Avoiding leadership opportunities", "Waiting for perfect confidence before acting"],
          financialHabits: "May postpone decisions that require initiative, such as negotiating or setting a savings goal. Small, informed actions can build confidence over time.",
          emotionalCharacteristics: "Concern about consequences may outweigh the desire to act. Naming values and assessing realistic risks can make action feel more manageable.",
          developmentOpportunities: ["Practice assertiveness", "Build courage through low-risk action", "Turn values into achievable commitments"],
          suggestions: ["Prepare and practice a difficult conversation", "Choose one meaningful goal and take its first step", "Review evidence of past actions that went well"]
        }
      };
      module.exports = { MISSING_NUMBER_MEANINGS };
    }
  });

  // src/config/loshu_config/repeated-number-meanings.js
  var require_repeated_number_meanings = __commonJS({
    "src/config/loshu_config/repeated-number-meanings.js"(exports, module) {
      var FREQUENCY_LEVELS = {
        1: {
          label: "Single occurrence",
          meaning: "appears once, representing an available quality that can be practiced deliberately",
          positive: "A clear, moderate expression of this quality can be developed through regular use.",
          challenge: "The quality may not be the first resource someone reaches for under pressure.",
          personality: "The theme is present without dominating the person's broader style.",
          recommendation: "Notice situations where this quality helps and practice it consistently."
        },
        2: {
          label: "Double occurrence",
          meaning: "appears twice, bringing the theme into more frequent awareness",
          positive: "The quality may be easier to access and can become a dependable personal resource.",
          challenge: "Overreliance on this quality can make other approaches less visible.",
          personality: "The theme may appear more often in habits and first reactions.",
          recommendation: "Use the quality intentionally while checking whether the situation calls for a different response."
        },
        3: {
          label: "Triple occurrence",
          meaning: "appears three times, giving the theme a noticeable place in the grid",
          positive: "The quality can support confident action when paired with awareness and flexibility.",
          challenge: "A strong preference can become automatic and crowd out listening or adaptation.",
          personality: "Others may recognize the theme quickly, especially in familiar settings.",
          recommendation: "Balance the quality with a deliberate pause, feedback, and a complementary skill."
        },
        4: {
          label: "Four occurrences",
          meaning: "appears four times, placing substantial emphasis on the theme",
          positive: "Focused practice may make the quality a significant source of skill and contribution.",
          challenge: "Intensity can create blind spots, fatigue, or difficulty adapting when conditions change.",
          personality: "The theme may strongly influence choices, but it does not define the whole person.",
          recommendation: "Build counterbalancing habits and ask trusted people how this pattern affects them."
        },
        5: {
          label: "Five or more occurrences",
          meaning: "appears five or more times, making balance and conscious choice especially important",
          positive: "With reflection, the theme can be directed toward a specialized skill or meaningful purpose.",
          challenge: "Overemphasis may turn the quality into a rigid response or obscure other needs and strengths.",
          personality: "The pattern may be prominent, while its expression remains shaped by experience and choice.",
          recommendation: "Avoid treating intensity as automatically beneficial; seek balance, rest, and outside perspective."
        }
      };
      var REPEATED_NUMBER_THEMES = {
        1: {
          title: "Initiative in focus",
          meaning: "self-expression, independence, and beginning new efforts",
          personality: "May favor taking the lead and expressing a personal point of view.",
          positive: "Courage to initiate, confidence, and clear self-advocacy.",
          challenge: "Impatience, stubbornness, or difficulty sharing control.",
          career: "Can support entrepreneurship and ownership; collaboration keeps initiative aligned with team needs.",
          relationships: "Directness can clarify intentions; listening and compromise protect mutuality.",
          recommendation: "Pair decisive action with consultation, patience, and shared credit."
        },
        2: {
          title: "Sensitivity in focus",
          meaning: "cooperation, emotional awareness, and relationship-building",
          personality: "May pay close attention to other people and the atmosphere around them.",
          positive: "Diplomacy, empathy, and skill in supporting partnership.",
          challenge: "Emotional overdependence, indecision, or taking on others' feelings.",
          career: "Can aid coordination and mediation; clear boundaries prevent over-accommodation.",
          relationships: "Attunement can deepen closeness; direct requests and independent interests maintain balance.",
          recommendation: "Combine compassion with boundaries and make decisions from personal values as well as group input."
        },
        3: {
          title: "Learning and expression in focus",
          meaning: "curiosity, creativity, communication, and education",
          personality: "May seek new ideas and enjoy sharing discoveries with others.",
          positive: "Creative thinking, enthusiasm for learning, and expressive communication.",
          challenge: "Scattered focus, overpromising, or leaving ideas unfinished.",
          career: "Can support teaching and communication; schedules help convert inspiration into completed work.",
          relationships: "Conversation and humor can bring connection; follow-through matters as much as enthusiasm.",
          recommendation: "Limit simultaneous projects and create practical milestones for ideas."
        },
        4: {
          title: "Structure in focus",
          meaning: "discipline, planning, practicality, and consistent effort",
          personality: "May prefer predictable systems and careful preparation.",
          positive: "Reliability, organization, and persistence with detailed work.",
          challenge: "Rigidity, excessive caution, or difficulty delegating and changing plans.",
          career: "Can strengthen operations and quality work; periodic review prevents process from becoming inflexible.",
          relationships: "Dependability can build trust; emotional flexibility and affection prevent relationships feeling procedural.",
          recommendation: "Keep useful routines, but regularly question rules that no longer serve their purpose."
        },
        5: {
          title: "Balance and adaptation in focus",
          meaning: "communication, versatility, and responding to change",
          personality: "May move readily among ideas and adapt quickly to new circumstances.",
          positive: "Versatility, broad perspective, and skill in connecting viewpoints.",
          challenge: "Restlessness, inconsistency, or repeatedly reconsidering a sound decision.",
          career: "Can support varied roles and problem-solving; stable priorities protect depth and completion.",
          relationships: "Flexibility can help partners adjust; clear commitments make change feel reliable.",
          recommendation: "Use a small set of stable routines to anchor exploration and changing interests."
        },
        6: {
          title: "Care and responsibility in focus",
          meaning: "family, harmony, service, and creating comfort",
          personality: "May be highly attentive to the needs of loved ones and shared spaces.",
          positive: "Warmth, loyalty, and ability to create supportive environments.",
          challenge: "Overgiving, perfectionism, or using comfort and spending to manage stress.",
          career: "Can support service and design; explicit boundaries protect time and compensation.",
          relationships: "Care may be expressed generously; mutual responsibility prevents one-sided patterns.",
          recommendation: "Offer support by agreement, budget for comfort, and protect personal time."
        },
        7: {
          title: "Reflection in focus",
          meaning: "analysis, research, introspection, and learning from experience",
          personality: "May seek depth, privacy, and careful understanding before acting.",
          positive: "Research ability, insight, and independent thought.",
          challenge: "Isolation, overthinking, or delaying action until certainty feels complete.",
          career: "Can aid specialist and analytical work; sharing findings keeps insight connected to others.",
          relationships: "Depth can support trust; communicating the need for solitude prevents distance being misread.",
          recommendation: "Set limits on research time and turn reflection into specific, grounded action."
        },
        8: {
          title: "Stewardship in focus",
          meaning: "patience, management, responsibility, and long-range goals",
          personality: "May be strongly oriented toward duty, measurable progress, and lasting outcomes.",
          positive: "Persistence, management skill, and careful handling of resources.",
          challenge: "Excessive seriousness, work-centered identity, or control under uncertainty.",
          career: "Can support leadership and long projects; fair workload and rest sustain performance.",
          relationships: "Reliability can be valued; warmth and flexibility keep duty from displacing connection.",
          recommendation: "Measure wellbeing alongside results and practice delegating responsibility."
        },
        9: {
          title: "Action and compassion in focus",
          meaning: "courage, energy, determination, and concern for others",
          personality: "May feel strongly motivated to act on values and respond to urgent needs.",
          positive: "Courage, initiative, and ability to mobilize effort.",
          challenge: "Impatience, aggression, or burnout from taking on too much.",
          career: "Can help in advocacy and action-oriented work; planning turns urgency into sustainable impact.",
          relationships: "Passion and loyalty can be strong; cooling-off time helps prevent conflict escalation.",
          recommendation: "Choose a sustainable scope of action and pause before high-stakes responses."
        }
      };
      var getRepeatedNumberMeaning = function(number, frequency) {
        const theme = REPEATED_NUMBER_THEMES[number];
        const count = Number(frequency);
        const tier = count >= 5 ? FREQUENCY_LEVELS[5] : FREQUENCY_LEVELS[count];
        if (!theme || !tier || !Number.isInteger(count) || count < 1) {
          return null;
        }
        return {
          number,
          frequency: count,
          frequencyLabel: tier.label,
          displayValue: String(number).repeat(count),
          interpretationTitle: `${theme.title} \xB7 ${tier.label}`,
          coreMeaning: `Traditional Lo Shu readings describe ${tier.meaning}. For ${number}, this emphasizes ${theme.meaning}.`,
          positiveCharacteristics: [theme.positive, tier.positive],
          potentialChallenges: [theme.challenge, tier.challenge],
          personalityEffects: `${theme.personality} ${tier.personality}`,
          careerImplications: theme.career,
          relationshipImplications: theme.relationships,
          practicalRecommendations: [theme.recommendation, tier.recommendation]
        };
      };
      module.exports = {
        FREQUENCY_LEVELS,
        REPEATED_NUMBER_THEMES,
        getRepeatedNumberMeaning
      };
    }
  });

  // src/config/loshu_config/driver-number-meanings.js
  var require_driver_number_meanings = __commonJS({
    "src/config/loshu_config/driver-number-meanings.js"(exports, module) {
      var DRIVER_NUMBER_MEANINGS = {
        1: {
          driverNumber: 1,
          personality: "Often described as self-directed, candid, and motivated to make an independent contribution.",
          naturalBehavior: "May prefer to initiate, set a clear direction, and learn by taking responsibility.",
          strengths: ["Initiative", "Self-advocacy", "Decisiveness"],
          weaknesses: ["Impatience", "Stubbornness", "Discomfort with shared control"],
          leadership: "Leads visibly through action and personal accountability; listening broadens the impact.",
          career: "May enjoy roles with ownership, entrepreneurship, communication, or clear responsibility.",
          relationships: "Values respect and honesty; mutual independence and compromise support closeness.",
          financialTendencies: "May value financial autonomy and visible achievement; planned budgets reduce impulsive status spending.",
          lifeChallenges: ["Balancing confidence with humility", "Accepting feedback", "Sustaining effort after a strong start"],
          personalDevelopment: ["Invite disagreement before final decisions", "Share recognition", "Practice patient collaboration"]
        },
        2: {
          driverNumber: 2,
          personality: "Often described as considerate, perceptive, and strongly aware of the emotional tone around them.",
          naturalBehavior: "May build trust through listening, cooperation, and attention to shared needs.",
          strengths: ["Empathy", "Diplomacy", "Partnership"],
          weaknesses: ["Indecision", "Over-accommodation", "Sensitivity to criticism"],
          leadership: "Leads by inclusion and careful coordination; clear decisions prevent consensus-seeking from stalling progress.",
          career: "May be drawn to coordination, mediation, client support, and people-centered work.",
          relationships: "Values emotional safety and reciprocity; clear boundaries help maintain a distinct sense of self.",
          financialTendencies: "May spend generously to help others; agreed limits and independent savings can protect security.",
          lifeChallenges: ["Speaking up early", "Making decisions without repeated reassurance", "Separating personal feelings from others' needs"],
          personalDevelopment: ["Practice direct requests", "Set limits on giving", "Treat respectful disagreement as useful information"]
        },
        3: {
          driverNumber: 3,
          personality: "Often described as curious, expressive, and motivated by learning and creative exchange.",
          naturalBehavior: "May explore many ideas, communicate enthusiasm, and learn effectively through discussion.",
          strengths: ["Creativity", "Communication", "Curiosity"],
          weaknesses: ["Scattered attention", "Overpromising", "Uneven follow-through"],
          leadership: "Can inspire through ideas and optimism; planning and accountability turn inspiration into shared progress.",
          career: "May enjoy education, writing, design, media, or roles that explain and connect ideas.",
          relationships: "Values conversation, humor, and shared interests; dependable follow-through builds trust.",
          financialTendencies: "May invest readily in interesting experiences or learning; compare long-term value before committing.",
          lifeChallenges: ["Prioritizing", "Completing long projects", "Separating possibility from evidence"],
          personalDevelopment: ["Limit active projects", "Set finish dates", "Build a routine for focused learning"]
        },
        4: {
          driverNumber: 4,
          personality: "Often described as practical, methodical, and motivated by dependable plans and clear expectations.",
          naturalBehavior: "May organize details, follow procedures, and earn trust through consistent work.",
          strengths: ["Reliability", "Planning", "Persistence"],
          weaknesses: ["Rigidity", "Overcaution", "Difficulty delegating"],
          leadership: "Leads through standards and preparation; adaptability helps preserve purpose when plans change.",
          career: "May prefer operations, administration, engineering, quality work, or other structured responsibilities.",
          relationships: "Shows care through dependable action; flexibility and affection keep routines from feeling impersonal.",
          financialTendencies: "May favor saving and careful planning; periodically reassess whether caution is blocking reasonable opportunities.",
          lifeChallenges: ["Adapting to change", "Avoiding overwork", "Trusting others with important tasks"],
          personalDevelopment: ["Review rules for usefulness", "Delegate outcomes", "Schedule rest as a real commitment"]
        },
        5: {
          driverNumber: 5,
          personality: "Often described as adaptable, mentally quick, and interested in variety and exchange.",
          naturalBehavior: "May connect different viewpoints and adjust rapidly as circumstances develop.",
          strengths: ["Versatility", "Communication", "Problem-solving"],
          weaknesses: ["Restlessness", "Inconsistency", "Overanalysis"],
          leadership: "Leads by connecting people and adapting plans; clear ownership keeps flexibility purposeful.",
          career: "May value varied tasks, communication, analysis, mediation, or roles with changing challenges.",
          relationships: "Enjoys lively exchange and freedom; consistency in agreements makes flexibility feel safe.",
          financialTendencies: "May prefer flexible choices but tire of repeated decisions; automatic savings and review dates provide structure.",
          lifeChallenges: ["Maintaining direction", "Following through", "Balancing logic and emotion"],
          personalDevelopment: ["Choose a few stable priorities", "Use decision deadlines", "Keep regular grounding routines"]
        },
        6: {
          driverNumber: 6,
          personality: "Often described as warm, responsible, and attentive to comfort, harmony, and close relationships.",
          naturalBehavior: "May notice practical needs and take initiative to make people or environments feel cared for.",
          strengths: ["Loyalty", "Service", "Aesthetic awareness"],
          weaknesses: ["Overgiving", "Perfectionism", "Unspoken expectations"],
          leadership: "Leads through service and cohesion; delegation makes care sustainable and recognizes others' abilities.",
          career: "May find meaning in care, education, hospitality, design, or community-oriented responsibilities.",
          relationships: "Values commitment and affection; shared responsibility prevents care from becoming one-sided.",
          financialTendencies: "May prioritize comfort and family needs; a planned giving and household budget supports balance.",
          lifeChallenges: ["Setting limits", "Avoiding overindulgence", "Allowing others to do things differently"],
          personalDevelopment: ["Ask before taking over", "State needs directly", "Protect independent goals and rest"]
        },
        7: {
          driverNumber: 7,
          personality: "Often described as thoughtful, observant, and motivated by deeper understanding and independent inquiry.",
          naturalBehavior: "May research carefully, reflect privately, and prefer meaningful discussion to constant activity.",
          strengths: ["Analysis", "Research", "Independent judgment"],
          weaknesses: ["Isolation", "Overthinking", "Delayed action"],
          leadership: "Leads through expertise and careful judgment; visible communication helps others use the insight.",
          career: "May prefer research, analysis, technology, investigation, or specialist work requiring concentration.",
          relationships: "Values trust and depth; communicating the need for solitude keeps space from becoming distance.",
          financialTendencies: "May research extensively before spending; a decision threshold prevents endless comparison.",
          lifeChallenges: ["Connecting consistently", "Acting without total certainty", "Sharing emotions"],
          personalDevelopment: ["Turn insights into practical steps", "Schedule connection", "Set a cutoff for research"]
        },
        8: {
          driverNumber: 8,
          personality: "Often described as persistent, accountable, and focused on managing resources and long-term outcomes.",
          naturalBehavior: "May accept responsibility, track progress, and work steadily toward measurable goals.",
          strengths: ["Management", "Discipline", "Long-range planning"],
          weaknesses: ["Excessive seriousness", "Overcontrol", "Work-centered identity"],
          leadership: "Leads through structure and accountability; fairness, empathy, and succession planning make authority sustainable.",
          career: "May enjoy management, operations, finance, administration, or projects with long-term ownership.",
          relationships: "Values dependability and shared goals; warmth and flexibility keep duty from displacing closeness.",
          financialTendencies: "May prioritize security and long-term planning; regular reviews can keep caution proportionate.",
          lifeChallenges: ["Managing slow progress", "Balancing work and rest", "Delegating without overcontrol"],
          personalDevelopment: ["Measure wellbeing alongside outcomes", "Practice delegation", "Recognize progress before the final goal"]
        },
        9: {
          driverNumber: 9,
          personality: "Often described as energetic, courageous, and motivated to act on strong values or protect others.",
          naturalBehavior: "May respond quickly to challenges and encourage people through visible effort.",
          strengths: ["Courage", "Determination", "Compassionate action"],
          weaknesses: ["Impatience", "Aggressive reactions", "Burnout"],
          leadership: "Leads through action and conviction; consultation and patience improve the quality of urgent decisions.",
          career: "May prefer advocacy, community work, leadership, emergency response, or other action-oriented roles.",
          relationships: "Values loyalty and passion; listening and repair after conflict protect trust.",
          financialTendencies: "May act generously or decisively under emotional urgency; independent review and planned giving limits help.",
          lifeChallenges: ["Pacing energy", "Avoiding conflict escalation", "Choosing a sustainable scope of service"],
          personalDevelopment: ["Pause before high-stakes responses", "Plan recovery time", "Pair conviction with curiosity"]
        }
      };
      module.exports = { DRIVER_NUMBER_MEANINGS };
    }
  });

  // src/config/loshu_config/destiny-number-meanings.js
  var require_destiny_number_meanings = __commonJS({
    "src/config/loshu_config/destiny-number-meanings.js"(exports, module) {
      var DESTINY_NUMBER_MEANINGS = {
        1: {
          destinyNumber: 1,
          lifeDirection: "Traditional interpretation frames this path around developing initiative and contributing through original direction.",
          naturalAbilities: ["Starting new efforts", "Independent judgment", "Clear self-expression"],
          opportunities: ["Taking ownership of a meaningful project", "Developing confident but collaborative leadership"],
          careerDevelopment: "Progress may come through roles with responsibility and room to innovate. Long-term success benefits from mentorship, listening, and shared credit.",
          relationships: "A life direction centered on independence works best alongside mutual respect, compromise, and genuine interest in a partner's aims.",
          challenges: ["Avoiding ego-driven decisions", "Accepting feedback", "Maintaining patience with collaboration"],
          personalGrowth: ["Practice leadership that develops others", "Separate confidence from the need to be right"],
          longTermDevelopment: "Build a body of work that reflects personal initiative while creating space for other people to contribute and lead."
        },
        2: {
          destinyNumber: 2,
          lifeDirection: "Traditional interpretation frames this path around cooperation, emotional intelligence, and building meaningful partnerships.",
          naturalAbilities: ["Listening and mediation", "Reading group dynamics", "Supporting shared goals"],
          opportunities: ["Creating trust across differences", "Developing partnership-based work or service"],
          careerDevelopment: "Growth may come through collaborative, coordinating, or people-centered roles. Clear boundaries and confidence in decisions help contributions remain visible.",
          relationships: "Partnership can be a major source of growth, provided closeness is balanced with personal identity and direct communication.",
          challenges: ["Avoiding emotional dependency", "Speaking up during disagreement", "Making decisions without excessive reassurance"],
          personalGrowth: ["Practice independent choices", "Treat boundaries as part of care"],
          longTermDevelopment: "Develop steady, reciprocal relationships while retaining the ability to act from personal values."
        },
        3: {
          destinyNumber: 3,
          lifeDirection: "Traditional interpretation frames this path around learning, creative expression, and making ideas understandable to others.",
          naturalAbilities: ["Communication and storytelling", "Creative synthesis", "Curiosity across subjects"],
          opportunities: ["Teaching or sharing expertise", "Producing creative work with a practical audience"],
          careerDevelopment: "Progress may follow communication, education, media, or creative work. Focus, craft, and completion turn talent into durable contribution.",
          relationships: "Shared conversation and play can be important; listening and consistent follow-through give expression deeper trust.",
          challenges: ["Maintaining focus", "Avoiding overcommitment", "Finishing long projects"],
          personalGrowth: ["Develop a regular creative practice", "Use milestones to sustain learning"],
          longTermDevelopment: "Refine a broad curiosity into a smaller number of meaningful skills and share them generously."
        },
        4: {
          destinyNumber: 4,
          lifeDirection: "Traditional interpretation frames this path around building dependable systems and contributing through practical, sustained effort.",
          naturalAbilities: ["Planning and sequencing", "Detailed execution", "Maintaining dependable standards"],
          opportunities: ["Creating processes that help others", "Developing expertise through consistent practice"],
          careerDevelopment: "Long-term progress may come through operations, engineering, administration, or craft. Adaptability prevents a useful system from becoming an end in itself.",
          relationships: "Reliability can be a strength; flexibility and emotional expression help relationships remain responsive.",
          challenges: ["Avoiding rigidity", "Delegating responsibility", "Allowing change without losing stability"],
          personalGrowth: ["Review routines regularly", "Balance planning with experimentation"],
          longTermDevelopment: "Build structures that are both durable and humane, with enough flexibility to change as needs evolve."
        },
        5: {
          destinyNumber: 5,
          lifeDirection: "Traditional interpretation frames this path around balancing change, communication, and adaptability with a stable center.",
          naturalAbilities: ["Learning new environments", "Connecting perspectives", "Communicating across groups"],
          opportunities: ["Working across disciplines", "Using adaptability to solve changing problems"],
          careerDevelopment: "Varied communication, analysis, consulting, or mediation work may offer growth. A few stable priorities help preserve depth and completion.",
          relationships: "Freedom and lively exchange can matter; dependability in shared agreements makes variety feel secure.",
          challenges: ["Avoiding inconsistency", "Choosing among too many options", "Balancing analysis with emotional awareness"],
          personalGrowth: ["Create routines that support flexibility", "Make decisions using clear criteria"],
          longTermDevelopment: "Integrate varied experience into a coherent direction instead of continually restarting."
        },
        6: {
          destinyNumber: 6,
          lifeDirection: "Traditional interpretation frames this path around care, responsibility, and contributing to environments where people can thrive.",
          naturalAbilities: ["Recognizing practical needs", "Creating welcoming spaces", "Sustaining close relationships"],
          opportunities: ["Service, education, design, or community contribution", "Building healthy traditions and shared support"],
          careerDevelopment: "Meaningful progress may involve service or improving people's daily environments. Boundaries, compensation, and shared workloads keep contribution sustainable.",
          relationships: "Care and commitment can support lasting bonds when responsibility and emotional labor are shared openly.",
          challenges: ["Avoiding overgiving", "Managing perfectionism", "Respecting other people's autonomy"],
          personalGrowth: ["Practice receiving support", "Protect personal ambitions alongside family responsibilities"],
          longTermDevelopment: "Create a sustainable form of service that includes self-respect, mutual care, and room for individual growth."
        },
        7: {
          destinyNumber: 7,
          lifeDirection: "Traditional interpretation frames this path around inquiry, reflection, and translating experience into considered understanding.",
          naturalAbilities: ["Research and analysis", "Recognizing patterns", "Independent learning"],
          opportunities: ["Developing specialist knowledge", "Sharing careful insight with a wider audience"],
          careerDevelopment: "Research, analysis, technology, investigation, or specialist fields may offer development. Communication and timely action make expertise useful to others.",
          relationships: "Trust and depth may be preferred over constant contact; explaining a need for solitude keeps connection intact.",
          challenges: ["Avoiding isolation", "Acting without total certainty", "Sharing emotion as well as analysis"],
          personalGrowth: ["Pair reflection with practical experiments", "Build regular connection with trusted people"],
          longTermDevelopment: "Allow knowledge and experience to deepen judgment, then apply that understanding in grounded, generous ways."
        },
        8: {
          destinyNumber: 8,
          lifeDirection: "Traditional interpretation frames this path around stewardship, accountable leadership, and patient development of long-term aims.",
          naturalAbilities: ["Resource management", "Long-range planning", "Persistence with complex responsibilities"],
          opportunities: ["Leading sustainable projects", "Building financial or organizational stability"],
          careerDevelopment: "Growth may come through management, operations, finance, or public responsibility. Ethical decisions and humane workloads matter as much as measurable outcomes.",
          relationships: "Commitment and reliability can be strong; warmth and flexibility ensure achievement does not crowd out connection.",
          challenges: ["Avoiding excessive seriousness", "Handling delays patiently", "Separating identity from status or work"],
          personalGrowth: ["Delegate and develop others", "Set limits around work", "Review goals for wellbeing as well as achievement"],
          longTermDevelopment: "Build durable contributions while keeping integrity, relationships, and health within the definition of success."
        },
        9: {
          destinyNumber: 9,
          lifeDirection: "Traditional interpretation frames this path around courageous action, compassion, and using energy in service of meaningful values.",
          naturalAbilities: ["Mobilizing action", "Advocating for people or causes", "Responding decisively under pressure"],
          opportunities: ["Community leadership", "Purposeful service and advocacy", "Turning conviction into sustained action"],
          careerDevelopment: "Action-oriented leadership, advocacy, emergency response, or community work may be meaningful. Planning and recovery make impact sustainable.",
          relationships: "Loyalty and passion can be important; patience and repair after conflict help sustain trust.",
          challenges: ["Avoiding impatience or aggression", "Preventing burnout", "Listening when values are challenged"],
          personalGrowth: ["Choose causes with sustainable scope", "Develop conflict de-escalation skills"],
          longTermDevelopment: "Direct courage toward lasting outcomes and include self-care as part of responsible service."
        }
      };
      module.exports = { DESTINY_NUMBER_MEANINGS };
    }
  });

  // src/config/loshu_config/index.js
  var require_loshu_config = __commonJS({
    "src/config/loshu_config/index.js"(exports, module) {
      var { NUMBER_MEANINGS } = require_number_meanings();
      var { MISSING_NUMBER_MEANINGS } = require_missing_number_meanings();
      var { getRepeatedNumberMeaning: createRepeatedNumberMeaning } = require_repeated_number_meanings();
      var { DRIVER_NUMBER_MEANINGS } = require_driver_number_meanings();
      var { DESTINY_NUMBER_MEANINGS } = require_destiny_number_meanings();
      var MEANING_TRADITION = {
        id: "traditional-lo-shu",
        label: "Traditional Lo Shu themes",
        note: "Planet and element associations are configurable interpretations and may differ between numerology traditions."
      };
      var normalizeNumber = function(number) {
        const value = Number(number);
        return Number.isInteger(value) && value >= 1 && value <= 9 ? value : null;
      };
      var getNumberMeaning = function(number) {
        const value = normalizeNumber(number);
        return value === null ? null : NUMBER_MEANINGS[value] || null;
      };
      var getMissingNumberMeaning = function(number) {
        const value = normalizeNumber(number);
        return value === null ? null : MISSING_NUMBER_MEANINGS[value] || null;
      };
      var getRepeatedNumberMeaning = function(number, frequency) {
        const value = normalizeNumber(number);
        if (value === null) {
          return null;
        }
        return createRepeatedNumberMeaning(value, frequency);
      };
      var getDriverNumberMeaning = function(number) {
        const value = normalizeNumber(number);
        return value === null ? null : DRIVER_NUMBER_MEANINGS[value] || null;
      };
      var getDestinyNumberMeaning = function(number) {
        const value = normalizeNumber(number);
        return value === null ? null : DESTINY_NUMBER_MEANINGS[value] || null;
      };
      module.exports = {
        MEANING_TRADITION,
        NUMBER_MEANINGS,
        MISSING_NUMBER_MEANINGS,
        DRIVER_NUMBER_MEANINGS,
        DESTINY_NUMBER_MEANINGS,
        getNumberMeaning,
        getMissingNumberMeaning,
        getRepeatedNumberMeaning,
        getDriverNumberMeaning,
        getDestinyNumberMeaning
      };
    }
  });

  // src/utils/loshu-meaning-render.js
  var require_loshu_meaning_render = __commonJS({
    "src/utils/loshu-meaning-render.js"(exports, module) {
      var {
        MEANING_TRADITION,
        getNumberMeaning,
        getMissingNumberMeaning,
        getRepeatedNumberMeaning,
        getDriverNumberMeaning,
        getDestinyNumberMeaning
      } = require_loshu_config();
      var escapeHtml = function(value) {
        return String(value).replace(/[&<>"']/g, (character) => ({
          "&": "&amp;",
          "<": "&lt;",
          ">": "&gt;",
          '"': "&quot;",
          "'": "&#39;"
        })[character]);
      };
      var renderList = function(items) {
        if (!items || items.length === 0) {
          return '<p class="loshu-meaning-empty">No items available.</p>';
        }
        return `<ul>${items.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ul>`;
      };
      var renderText = function(label, value) {
        return `<div class="loshu-meaning-item"><h4>${escapeHtml(label)}</h4><p>${escapeHtml(value)}</p></div>`;
      };
      var renderDetailSection = function(title, content, open = false) {
        return `
    <details class="loshu-meaning-section"${open ? " open" : ""}>
      <summary>${escapeHtml(title)}</summary>
      <div class="loshu-meaning-section-body">${content}</div>
    </details>
  `;
      };
      var renderNumberMeaningDetails2 = function(analysis, number) {
        const meaning = getNumberMeaning(number);
        if (!meaning) {
          return '<p class="loshu-meaning-empty">No interpretation is configured for this number.</p>';
        }
        const count = analysis.counts[number];
        const missingMeaning = count === 0 ? getMissingNumberMeaning(number) : null;
        const repeatedMeaning = count > 0 ? getRepeatedNumberMeaning(number, count) : null;
        const planet = meaning.planet ? `<span class="loshu-meaning-tag">${escapeHtml(meaning.planet)}</span>` : "";
        const element = meaning.element ? `<span class="loshu-meaning-tag">${escapeHtml(meaning.element)}</span>` : "";
        const countLabel = count === 1 ? "occurrence" : "occurrences";
        const personalityContent = [
          renderText("Core meaning", meaning.coreMeaning),
          renderText("Personality", meaning.personality),
          renderText("Communication", meaning.communication),
          renderText("Emotional nature", meaning.emotionalNature),
          renderText("Leadership", meaning.leadership),
          renderText("Decision-making", meaning.decisionMaking),
          renderListSection("Positive traits", meaning.positiveTraits),
          renderListSection("Negative traits", meaning.negativeTraits),
          renderListSection("Strengths", meaning.strengths),
          renderListSection("Weaknesses", meaning.weaknesses)
        ].join("");
        const lifeAreasContent = [
          renderText("Career", meaning.career),
          renderText("Finance", meaning.finance),
          renderText("Relationships", meaning.relationships),
          renderText("Family and social life", meaning.family),
          renderText("Spirituality", meaning.spirituality),
          renderListSection("Life challenges", meaning.challenges),
          renderListSection("Recommendations", meaning.recommendations)
        ].join("");
        const missingContent = missingMeaning ? [
          renderText("Theme", missingMeaning.theme),
          renderText("Interpretation", missingMeaning.interpretation),
          renderText("Financial habits", missingMeaning.financialHabits),
          renderText("Emotional characteristics", missingMeaning.emotionalCharacteristics),
          renderListSection("Personality challenges", missingMeaning.personalityChallenges),
          renderListSection("Communication challenges", missingMeaning.communicationChallenges),
          renderListSection("Relationship challenges", missingMeaning.relationshipChallenges),
          renderListSection("Career challenges", missingMeaning.careerChallenges),
          renderListSection("Development opportunities", missingMeaning.developmentOpportunities),
          renderListSection("Practical suggestions", missingMeaning.suggestions)
        ].join("") : "";
        const repeatedContent = repeatedMeaning ? [
          renderText("Core meaning", repeatedMeaning.coreMeaning),
          renderText("Personality effects", repeatedMeaning.personalityEffects),
          renderText("Career implications", repeatedMeaning.careerImplications),
          renderText("Relationship implications", repeatedMeaning.relationshipImplications),
          renderListSection("Positive characteristics", repeatedMeaning.positiveCharacteristics),
          renderListSection("Potential challenges", repeatedMeaning.potentialChallenges),
          renderListSection("Practical recommendations", repeatedMeaning.practicalRecommendations)
        ].join("") : "";
        return `
    <div class="loshu-number-detail-content">
      <header class="loshu-detail-heading">
        <div>
          <span class="loshu-detail-eyebrow">Number ${number} \xB7 ${count} ${countLabel}</span>
          <h3 id="loshu-number-detail-title">${escapeHtml(meaning.title)}</h3>
        </div>
        <button class="loshu-detail-close" type="button" data-close-loshu-detail aria-label="Close number interpretation">
          <span class="material-icons" aria-hidden="true">close</span>
        </button>
      </header>
      <div class="loshu-detail-tags">${planet}${element}</div>
      ${renderListSection("Keywords", meaning.keywords)}
      <div class="loshu-detail-sections">
        ${renderDetailSection("Personality and traits", personalityContent, true)}
        ${renderDetailSection("Life areas and development", lifeAreasContent)}
        ${missingMeaning ? renderDetailSection(missingMeaning.title, missingContent) : ""}
        ${repeatedMeaning ? renderDetailSection(`${repeatedMeaning.displayValue} \xB7 ${repeatedMeaning.interpretationTitle}`, repeatedContent) : ""}
      </div>
    </div>
  `;
      };
      var renderListSection = function(title, items) {
        return `
    <div class="loshu-meaning-item">
      <h4>${escapeHtml(title)}</h4>
      ${renderList(items)}
    </div>
  `;
      };
      var renderNumberMeaningCard = function(title, content) {
        return `<article class="loshu-expanded-meaning"><h4>${escapeHtml(title)}</h4>${content}</article>`;
      };
      var renderRepeatedAnalysis = function(analysis) {
        const presentNumbers = Object.entries(analysis.counts).filter(([, count]) => count > 0);
        const entries = presentNumbers.map(([number, count]) => {
          const meaning = getRepeatedNumberMeaning(Number(number), count);
          if (!meaning) {
            return "";
          }
          return renderNumberMeaningCard(
            `${meaning.displayValue} \xB7 ${meaning.interpretationTitle}`,
            [
              renderText("Core meaning", meaning.coreMeaning),
              renderText("Personality effects", meaning.personalityEffects),
              renderText("Career implications", meaning.careerImplications),
              renderText("Relationship implications", meaning.relationshipImplications),
              renderListSection("Positive characteristics", meaning.positiveCharacteristics),
              renderListSection("Potential challenges", meaning.potentialChallenges),
              renderListSection("Practical recommendations", meaning.practicalRecommendations)
            ].join("")
          );
        });
        return entries.join("");
      };
      var renderDriverAnalysis = function(number) {
        const meaning = getDriverNumberMeaning(number);
        if (!meaning) {
          return '<p class="loshu-meaning-empty">Driver number interpretation is unavailable.</p>';
        }
        return renderNumberMeaningCard(`Driver Number ${number}`, [
          renderText("Personality", meaning.personality),
          renderText("Natural behavior", meaning.naturalBehavior),
          renderText("Leadership", meaning.leadership),
          renderText("Career", meaning.career),
          renderText("Relationships", meaning.relationships),
          renderText("Financial tendencies", meaning.financialTendencies),
          renderListSection("Strengths", meaning.strengths),
          renderListSection("Weaknesses", meaning.weaknesses),
          renderListSection("Life challenges", meaning.lifeChallenges),
          renderListSection("Personal development", meaning.personalDevelopment)
        ].join(""));
      };
      var renderDestinyAnalysis = function(number) {
        const meaning = getDestinyNumberMeaning(number);
        if (!meaning) {
          return '<p class="loshu-meaning-empty">Destiny number interpretation is unavailable.</p>';
        }
        return renderNumberMeaningCard(`Destiny Number ${number}`, [
          renderText("Life direction", meaning.lifeDirection),
          renderText("Career development", meaning.careerDevelopment),
          renderText("Relationships", meaning.relationships),
          renderText("Long-term development", meaning.longTermDevelopment),
          renderListSection("Natural abilities", meaning.naturalAbilities),
          renderListSection("Opportunities", meaning.opportunities),
          renderListSection("Challenges", meaning.challenges),
          renderListSection("Personal growth", meaning.personalGrowth)
        ].join(""));
      };
      var renderLoShuInterpretationSections = function(analysis, driverNumber, destinyNumber) {
        return `
    <section class="loshu-interpretations" aria-labelledby="loshu-interpretations-title">
      <div class="loshu-panel-heading">
        <div>
          <h3 id="loshu-interpretations-title">Number interpretations</h3>
          <p>Traditional themes for reflection, not scientific assessments.</p>
        </div>
      </div>
      <div class="loshu-primary-numbers">
        <details class="loshu-accordion">
          <summary>Driver Number ${escapeHtml(driverNumber)}</summary>
          <div class="loshu-accordion-content">${renderDriverAnalysis(driverNumber)}</div>
        </details>
        <details class="loshu-accordion">
          <summary>Destiny Number ${escapeHtml(destinyNumber)}</summary>
          <div class="loshu-accordion-content">${renderDestinyAnalysis(destinyNumber)}</div>
        </details>
      </div>
      <details class="loshu-accordion">
        <summary>Repeated number analysis <span>${analysis.repeatedNumbers.length}</span></summary>
        <div class="loshu-accordion-content">${renderRepeatedAnalysis(analysis)}</div>
      </details>
   </section>
   `;
      };
      module.exports = {
        renderNumberMeaningDetails: renderNumberMeaningDetails2,
        renderLoShuInterpretationSections
      };
    }
  });

  // src/utils/loshu-render.js
  var require_loshu_render = __commonJS({
    "src/utils/loshu-render.js"(exports, module) {
      var { renderLoShuInterpretationSections } = require_loshu_meaning_render();
      var renderLoShuGrid2 = function(analysis, meaningContext = {}) {
        const maximumCount = Math.max(1, ...Object.values(analysis.counts));
        const gridHtml = analysis.grid.flat().map((number) => {
          const count = analysis.counts[number];
          const digits = count > 0 ? String(number).repeat(count) : "\u2014";
          const occurrenceLabel = count === 1 ? "occurrence" : "occurrences";
          return `
        <button class="loshu-cell loshu-cell-${number}" type="button" role="gridcell" data-loshu-number="${number}" aria-pressed="false" aria-controls="loshu-number-detail" aria-label="Number ${number}, ${count} ${occurrenceLabel}. Open interpretation">
          <span class="loshu-cell-number">${number}</span>
          <span class="loshu-cell-digits">${digits}</span>
        </button>
      `;
        }).join("");
        const missingNumbersHtml = analysis.missingNumbers.length ? analysis.missingNumbers.map((number) => `<li class="loshu-number-chip">${number}</li>`).join("") : `<li class="loshu-empty-state">None</li>`;
        const repeatedNumbersHtml = analysis.repeatedNumbers.length ? analysis.repeatedNumbers.map((item) => `<li class="loshu-number-chip">${item.number}<span>\xD7 ${item.count}</span></li>`).join("") : `<li class="loshu-empty-state">None</li>`;
        const frequencyHtml = Object.entries(analysis.counts).map(([number, count]) => {
          const barWidth = Math.round(count / maximumCount * 100);
          const occurrenceLabel = count === 1 ? "occurrence" : "occurrences";
          return `
        <div class="loshu-frequency-row" aria-label="Number ${number}: ${count} ${occurrenceLabel}">
          <span class="loshu-frequency-number">${number}</span>
          <span class="loshu-frequency-track" aria-hidden="true">
            <span class="loshu-frequency-fill" style="width: ${barWidth}%"></span>
          </span>
          <strong class="loshu-frequency-count">${count}</strong>
        </div>
      `;
        }).join("");
        return `
    <div class="loshu-dashboard">
      <section class="loshu-grid-panel" aria-labelledby="loshu-grid-title">
        <div class="loshu-panel-heading">
          <div>
            <h2 id="loshu-grid-title">Lo Shu Grid Calculator</h2>
            <p>Traditional 3\xD73 arrangement \xB7 ${analysis.dob}</p>
          </div>
          <span class="loshu-total-badge">${analysis.totalDigits} digits</span>
        </div>
        <div class="loshu-grid" role="grid" aria-label="Traditional Lo Shu Grid">
          ${gridHtml}
        </div>
        <section id="loshu-number-detail" class="loshu-number-detail" aria-live="polite" hidden></section>
      </section>

      <div class="loshu-summary-column">
        <section class="loshu-stat-card loshu-total-card" aria-label="Total digits counted">
          <span class="loshu-stat-label">Total digits counted</span>
          <strong class="loshu-stat-value">${analysis.totalDigits}</strong>
          <span class="loshu-stat-note">Zeroes excluded</span>
        </section>

        <section class="loshu-stat-card" aria-labelledby="loshu-missing-title">
          <div class="loshu-stat-heading">
            <h3 id="loshu-missing-title">Missing numbers</h3>
            <span>${analysis.missingNumbers.length}</span>
          </div>
          <ul class="loshu-number-list">${missingNumbersHtml}</ul>
        </section>

        <section class="loshu-stat-card" aria-labelledby="loshu-repeated-title">
          <div class="loshu-stat-heading">
            <h3 id="loshu-repeated-title">Repeated numbers</h3>
            <span>${analysis.repeatedNumbers.length}</span>
          </div>
          <ul class="loshu-number-list">${repeatedNumbersHtml}</ul>
        </section>
      </div>

      <section class="loshu-frequency-panel" aria-labelledby="loshu-frequency-title">
        <div class="loshu-panel-heading">
          <div>
            <h3 id="loshu-frequency-title">Number frequency</h3>
            <p>Occurrences for each digit in the date</p>
          </div>
        </div>
        <div class="loshu-frequency-grid">${frequencyHtml}</div>
      </section>
      ${renderLoShuInterpretationSections(analysis, meaningContext.driverNumber, meaningContext.destinyNumber)}
    </div>
  `;
      };
      module.exports = {
        renderLoShuGrid: renderLoShuGrid2
      };
    }
  });

  // src/tools/special-date.js
  var require_special_date = __commonJS({
    "src/tools/special-date.js"(exports, module) {
      var { reduceToSingleDigit } = require_numerology();
      var isPalindrome = (str) => {
        const cleanedStr = str.replace(/[^0-9]/g, "");
        return cleanedStr === cleanedStr.split("").reverse().join("");
      };
      var isFormat_XXX_YY_ZZZ = (str) => {
        const part1 = str.slice(0, 3);
        const part2 = str.slice(3, 5);
        const part3 = str.slice(5);
        const isSame = (s) => s.split("").every((c) => c === s[0]);
        return isSame(part1) && isSame(part2) && isSame(part3);
      };
      var isFormat_XX_YYYY_ZZ = (str) => {
        const part1 = str.slice(0, 2);
        const part2 = str.slice(2, 6);
        const part3 = str.slice(6);
        const isSame = (s) => s.split("").every((c) => c === s[0]);
        return isSame(part1) && isSame(part2) && isSame(part3);
      };
      var isSpecial = (str) => {
        if (!/^\d{8}$/.test(str)) return false;
        if (isFormat_XXX_YY_ZZZ(str)) {
          return true;
        }
        if (isFormat_XX_YYYY_ZZ(str)) {
          return true;
        }
        return false;
      };
      function isSameFrequency(str) {
        if (!/^\d{8}$/.test(str)) return false;
        const freq = {};
        for (const ch of str) {
          freq[ch] = (freq[ch] || 0) + 1;
        }
        return Object.values(freq).every((count) => count >= 2 && count <= 8);
      }
      var getSpecialDatePatterns2 = function(dob) {
        const [day, month, year] = dob.split("-");
        const digits = `${day}${month}${year}`;
        const reverseOrder = `${year}${month}${day}`;
        return {
          digits,
          reverseOrder,
          palindrome: isPalindrome(digits) || isPalindrome(reverseOrder),
          mirror: isSpecial(digits) || isSpecial(reverseOrder),
          sameFrequency: isSameFrequency(digits)
        };
      };
      var isLeapYear = (year) => year % 4 === 0 && (year % 100 !== 0 || year % 400 === 0);
      var daysInMonth = function(year, month) {
        if (!Number.isInteger(year) || year < 1 || year > 9999 || !Number.isInteger(month) || month < 1 || month > 12) {
          throw new RangeError("Year must be 1\u20139999 and month must be 1\u201312.");
        }
        return [31, isLeapYear(year) ? 29 : 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31][month - 1];
      };
      var validFrequencyPatterns = /* @__PURE__ */ new Set(["4-2-2", "2-4-2", "2-2-4", "3-3-2", "3-2-3", "2-3-3", "2-2-2-2"]);
      var calendarDateDigits = function(date) {
        const match = typeof date === "string" && /^(\d{2})-(\d{2})-(\d{4})$/.exec(date);
        if (!match) throw new RangeError("Enter a date in DD-MM-YYYY format.");
        const [, dd, mm, yyyy] = match;
        const day = Number(dd);
        if (day < 1 || day > daysInMonth(Number(yyyy), Number(mm))) {
          throw new RangeError("Invalid calendar date.");
        }
        return `${dd}${mm}${yyyy}`;
      };
      var analyzeDateFrequency = function(date) {
        const digits = calendarDateDigits(date);
        const counts = /* @__PURE__ */ new Map();
        for (const digit of digits) counts.set(digit, (counts.get(digit) || 0) + 1);
        const frequencies = [...counts].map(([digit, count]) => ({ digit, count }));
        const pattern = frequencies.map(({ count }) => count).join("-");
        return { date, digits, frequencies, pattern, valid: validFrequencyPatterns.has(pattern) };
      };
      var mirrorBlockPatterns = ["XXXY-YZZZ", "XXXX-XYYY", "XXYY-YYZZ", "XYYY-YYYZ", "XXXX-YYYY", "XXYY-XXYY", "XYXY-YXYX"];
      var analyzeMirrorBlocks = function(date) {
        const digits = calendarDateDigits(date);
        const blocks = [digits.slice(0, 4), digits.slice(4)];
        for (const pattern of mirrorBlockPatterns) {
          const symbols = pattern.replace("-", "");
          const relationships = /* @__PURE__ */ new Map();
          for (let i = 0; i < digits.length; i++) {
            const symbol = symbols[i];
            const digit = digits[i];
            if (relationships.has(symbol)) {
              if (relationships.get(symbol) !== digit) break;
            } else {
              if ([...relationships.values()].includes(digit)) break;
              relationships.set(symbol, digit);
            }
            if (i === digits.length - 1) {
              return { date, digits, blocks, pattern, relationships: [...relationships].map(([symbol2, value]) => ({ symbol: symbol2, digit: value })) };
            }
          }
        }
        return { date, digits, blocks, pattern: null, relationships: [] };
      };
      var isSameReducedRoot = function(day, month, year) {
        if (!Number.isInteger(day) || day < 1 || day > daysInMonth(year, month)) {
          throw new RangeError("Invalid calendar date.");
        }
        const [dayRoot, monthRoot, yearRoot] = [day, month, year].map(reduceToSingleDigit);
        return dayRoot === monthRoot && monthRoot === yearRoot;
      };
      var reductionSteps = function(component) {
        const steps = [component];
        let value = Number(component);
        while (value > 9) {
          value = String(value).split("").reduce((sum, digit) => sum + Number(digit), 0);
          steps.push(String(value));
        }
        if (steps.length === 1 && component !== String(value)) steps.push(String(value));
        return steps.join(" \u2192 ");
      };
      var consecutivePowerRuns = function(values) {
        const sorted = [...values].sort((a, b) => a - b);
        const matches = [];
        const superscripts = ["\u2070", "\xB9", "\xB2", "\xB3"];
        for (let base = 2; base <= 9; base++) {
          for (let start = 0, first = 1; first * base ** (sorted.length - 1) <= 9; start++, first *= base) {
            const sequence = sorted.map((_, i) => first * base ** i);
            if (sequence.every((value, i) => value === sorted[i])) {
              matches.push({ base, values: sequence, powers: sequence.map((_, i) => `${base}${superscripts[start + i]}`) });
            }
          }
        }
        return matches;
      };
      var matchDatePatterns = function(day, month, year) {
        if (!Number.isInteger(day) || day < 1 || day > daysInMonth(year, month)) {
          throw new RangeError("Invalid calendar date.");
        }
        const dd = String(day).padStart(2, "0");
        const mm = String(month).padStart(2, "0");
        const yyyy = String(year).padStart(4, "0");
        const date = `${dd}-${mm}-${yyyy}`;
        const special = getSpecialDatePatterns2(date);
        const frequencyAnalysis = analyzeDateFrequency(date);
        const mirrorAnalysis = analyzeMirrorBlocks(date);
        const reduced = [day, month, year].map(reduceToSingleDigit);
        const patterns = [];
        for (const match of consecutivePowerRuns(reduced)) {
          patterns.push({
            kind: "power",
            label: `Cyclic Order of ${match.base}`,
            powers: match.powers,
            detail: `${date} \u2192 ${reduced.join(", ")}; ${match.powers.map((power, i) => `${power} = ${match.values[i]}`).join(", ")}`
          });
        }
        const nonzeroFrequencies = frequencyAnalysis.frequencies.filter(({ digit }) => digit !== "0");
        const digits = nonzeroFrequencies.map(({ digit }) => Number(digit));
        if (digits.length >= 2 && digits.length <= 4 && nonzeroFrequencies.every(({ count }) => count === nonzeroFrequencies[0].count)) {
          for (const match of consecutivePowerRuns(digits)) {
            patterns.push({
              kind: "digitPower",
              label: `Digits Cyclic Order of ${match.base}`,
              powers: match.powers,
              detail: `${match.values.join(", ")} \u2192 ${match.powers.join(", ")}`
            });
          }
        }
        if (isSameReducedRoot(day, month, year)) {
          patterns.push({
            kind: "root",
            label: "Equal Roots",
            root: reduced[0],
            detail: `DD: ${reductionSteps(dd)}, MM: ${reductionSteps(mm)}, YYYY: ${reductionSteps(yyyy)} => ${reduced.join("-")}`
          });
        }
        if (special.palindrome) {
          const digits2 = isPalindrome(special.digits) ? special.digits : special.reverseOrder;
          patterns.push({ kind: "palindrome", label: "Palindrome", digits: digits2, detail: `${digits2} reads the same backwards` });
        }
        if (mirrorAnalysis.pattern) {
          patterns.push({ kind: "mirror", label: "Mirror blocks", digits: mirrorAnalysis.digits, detail: mirrorAnalysis.pattern });
        }
        if (frequencyAnalysis.valid) {
          patterns.push({ kind: "frequency", label: "Same-frequency digits", detail: `Ordered frequency pattern: ${frequencyAnalysis.pattern}` });
        }
        return { date, reduced, patterns, frequencyAnalysis, mirrorAnalysis };
      };
      var dateModularSequences = function(values) {
        const pairs = [];
        const included = /* @__PURE__ */ new Set();
        for (let i = 0; i < values.length; i++) {
          for (let j = 0; j < values.length; j++) {
            if (i === j) continue;
            const base = values[i];
            const modulus = values[j];
            const key = `${base},${modulus}`;
            if (included.has(key)) continue;
            included.add(key);
            const seen = /* @__PURE__ */ new Map();
            const sequence = [];
            let value = 1 % modulus;
            while (!seen.has(value)) {
              seen.set(value, sequence.length);
              sequence.push(value);
              value = value * base % modulus;
            }
            const repeat = { value, exponent: sequence.length, firstExponent: seen.get(value) };
            const order = modulus > 1 && repeat.firstExponent === 0 && value === 1 ? sequence.length : null;
            pairs.push({
              base,
              modulus,
              sequence,
              repeat,
              order,
              group: order === null ? null : [...sequence],
              reason: modulus === 1 ? "Modulus must be greater than 1." : order === null ? "Base and modulus are not coprime." : null
            });
          }
        }
        return pairs;
      };
      var matchSumPowers = function(sum) {
        if (!Number.isSafeInteger(sum) || sum < 0) throw new RangeError("Sum must be a non-negative integer.");
        const matches = [];
        for (let base = 2; base * base <= sum; base++) {
          let value = base * base;
          for (let exponent = 2; value <= sum; exponent++, value *= base) {
            if (value === sum) matches.push({ base, exponent, label: `${base}^${exponent}` });
          }
        }
        return matches;
      };
      var analyzeCalendarDate2 = function(day, month, year) {
        const { date, reduced, patterns, frequencyAnalysis, mirrorAnalysis } = matchDatePatterns(day, month, year);
        const sum = day + month + year;
        const sumPowers = matchSumPowers(sum);
        const kinds = new Set(patterns.map((pattern) => pattern.kind === "power" ? "power" : "pattern"));
        const category = patterns.length && sumPowers.length ? "both" : kinds.size > 1 ? "multiple" : patterns.length ? [...kinds][0] : sumPowers.length ? "sum" : null;
        return { date, day, month, year, reduced, modularSequences: dateModularSequences(reduced), patterns, frequencyAnalysis, mirrorAnalysis, sum, sumPowers, category };
      };
      function specialDate(startDate = new Date(1980, 0, 1), endDate = new Date(2030, 11, 31)) {
        const storeData = {
          palindrome: [],
          mirror: [],
          sameFrequency: []
        };
        for (let date = new Date(startDate); date <= endDate; date.setDate(date.getDate() + 1)) {
          const day = String(date.getDate()).padStart(2, "0");
          const month = String(date.getMonth() + 1).padStart(2, "0");
          const year = date.getFullYear();
          const dateNumeric1 = `${day}${month}${year}`;
          const dateNumeric2 = `${year}${month}${day}`;
          switch (true) {
            case isPalindrome(dateNumeric1):
              storeData.palindrome.push(`${day}-${month}-${year}`);
              break;
            case isPalindrome(dateNumeric2):
              storeData.palindrome.push(`${year}-${month}-${day}`);
              break;
            case isSpecial(dateNumeric1):
              storeData.mirror.push(`${day}-${month}-${year}`);
              break;
            case isSpecial(dateNumeric2):
              storeData.mirror.push(`${year}-${month}-${day}`);
              break;
            case isSameFrequency(dateNumeric1):
              storeData.sameFrequency.push(`${day}-${month}-${year}`);
              break;
            default:
              break;
          }
        }
        return storeData;
      }
      module.exports = {
        isPalindrome,
        isSpecial,
        isSameFrequency,
        getSpecialDatePatterns: getSpecialDatePatterns2,
        isLeapYear,
        daysInMonth,
        analyzeDateFrequency,
        analyzeMirrorBlocks,
        isSameReducedRoot,
        matchDatePatterns,
        matchSumPowers,
        analyzeCalendarDate: analyzeCalendarDate2,
        specialDate
      };
      if (__require.main === module) {
        const result2 = specialDate();
        console.log("Mirror Dates:", result2.mirror);
        console.log("Palindrome Dates:", result2.palindrome);
        console.log("Same Frequency Dates:", result2.sameFrequency);
      }
    }
  });

  // src/utils/text.js
  var require_text = __commonJS({
    "src/utils/text.js"(exports, module) {
      var toTitleCase2 = function(value) {
        return value.replace(/\b\w/g, (ch) => ch.toUpperCase());
      };
      var escapeHtml = function(value) {
        return String(value).replace(/[&<>"']/g, (character) => ({
          "&": "&amp;",
          "<": "&lt;",
          ">": "&gt;",
          '"': "&quot;",
          "'": "&#39;"
        })[character]);
      };
      module.exports = {
        toTitleCase: toTitleCase2,
        escapeHtml
      };
    }
  });

  // src/utils/calendar-render.js
  var require_calendar_render = __commonJS({
    "src/utils/calendar-render.js"(exports, module) {
      var { analyzeCalendarDate: analyzeCalendarDate2, daysInMonth } = require_special_date();
      var { calendarColors } = require_colors();
      var { escapeHtml } = require_text();
      var MONTHS = [
        "January",
        "February",
        "March",
        "April",
        "May",
        "June",
        "July",
        "August",
        "September",
        "October",
        "November",
        "December"
      ];
      var WEEKDAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
      var LEGEND = [
        ["power", "Date: x^(n-1), x^n, x^(n+1) Cyclic Order"],
        ["digitPower", "Date: Digits Cyclic Order"],
        ["palindrome", "Date: palindrome"],
        ["mirror", "Date: mirror blocks"],
        ["frequency", "Date: same-frequency digits"],
        ["root", "Date: Equal Roots"],
        ["sum", "Sum: integer power x\u207F"]
      ];
      var calendarBackground = function(analysis) {
        const keys = [...new Set(analysis.patterns.map((pattern) => pattern.kind))];
        if (analysis.sumPowers.length) keys.push("sum");
        const colors = keys.map((key) => calendarColors[key]);
        if (colors.length === 1) return colors[0];
        const stops = colors.map(
          (color, index) => `${color} ${index * 100 / colors.length}% ${(index + 1) * 100 / colors.length}%`
        );
        return `linear-gradient(135deg, ${stops.join(", ")})`;
      };
      var formatCalendarTooltip = function(analysis) {
        const lines = [analysis.date];
        for (const pattern of analysis.patterns) {
          if (pattern.kind === "power" || pattern.kind === "digitPower") {
            lines.push(`${pattern.label}: \u2192 ${pattern.powers.join(", ")}`);
          } else if (pattern.kind === "root") {
            lines.push(`Equal Roots: ${analysis.reduced.join("-")}`);
          } else if (pattern.kind === "palindrome") {
            lines.push(`${pattern.label}: ${pattern.digits.slice(0, 4)}\u2502${pattern.digits.slice(4)}`);
          }
        }
        const mirror = analysis.mirrorAnalysis;
        if (mirror.pattern) {
          lines.push(`Mirror blocks: ${mirror.digits} (${mirror.pattern})`);
        }
        if (analysis.sumPowers.length) {
          lines.push(`Integer Power: ${analysis.sumPowers.map((power) => power.label).join(" = ")}`);
        }
        const frequency = analysis.frequencyAnalysis;
        if (frequency.valid) lines.push(`Same-frequency digits: ${frequency.pattern}`);
        return lines.join("\n");
      };
      var formatCalendarDateDetails2 = function(analysis) {
        const lines = [
          `Date: ${analysis.date}`,
          `Reduced day, month, year: ${analysis.reduced.join(", ")}`
        ];
        const cyclic = analysis.patterns.filter((pattern) => pattern.kind === "power");
        if (cyclic.length) {
          for (const pattern of cyclic) lines.push(`${pattern.label}: ${pattern.detail}`);
        } else {
          lines.push("Cyclic Order date pattern: no match.");
        }
        lines.push("", "Modular power sequences:");
        for (const pair of analysis.modularSequences) {
          lines.push("", `Base ${pair.base}, modulus ${pair.modulus}:`);
          if (pair.repeat) {
            const powers = pair.sequence.map((value, exponent) => `${pair.base}^${exponent} mod ${pair.modulus} = ${value}`);
            powers.push(`${pair.base}^${pair.repeat.exponent} mod ${pair.modulus} = ${pair.repeat.value} (repeats exponent ${pair.repeat.firstExponent})`);
            lines.push(`Sequence: ${powers.join("; ")}`);
          }
          if (pair.order === null) {
            lines.push(`Multiplicative order: undefined. ${pair.reason}`, "Cyclic group: not defined.");
          } else {
            lines.push(`Cyclic group elements: {${pair.group.join(", ")}}`, `Multiplicative order: ${pair.order}`);
          }
        }
        return lines.join("\n");
      };
      var renderCalendarMonths2 = function(year, today = /* @__PURE__ */ new Date()) {
        return MONTHS.map((name, index) => {
          const month = index + 1;
          const first = /* @__PURE__ */ new Date(0);
          first.setUTCFullYear(year, index, 1);
          const offset = (first.getUTCDay() + 6) % 7;
          const count = daysInMonth(year, month);
          const cells = Array(offset).fill("<td></td>");
          for (let day = 1; day <= count; day++) {
            const analysis = analyzeCalendarDate2(day, month, year);
            const isToday = year === today.getFullYear() && month === today.getMonth() + 1 && day === today.getDate();
            const todayClass = isToday ? " calendar-today" : "";
            const todayAttribute = isToday ? ' aria-current="date"' : "";
            const info = escapeHtml(formatCalendarTooltip(analysis));
            const matchClass = analysis.category ? ` calendar-match calendar-${analysis.category}` : "";
            const background = analysis.category ? ` style="--calendar-background:${calendarBackground(analysis)}"` : "";
            const action = analysis.category ? "view matching patterns" : "view date details";
            cells.push(`<td><button type="button" class="calendar-day${matchClass}${todayClass}"${background} data-calendar-info="${info}" aria-label="${escapeHtml(analysis.date)}: ${isToday ? "today; " : ""}${action}" aria-expanded="false"${todayAttribute}>${day}</button></td>`);
          }
          while (cells.length % 7) cells.push("<td></td>");
          const rows = [];
          for (let start = 0; start < cells.length; start += 7) rows.push(`<tr>${cells.slice(start, start + 7).join("")}</tr>`);
          return `<section class="calendar-month"><table><caption>${name} ${year}</caption><thead><tr>${WEEKDAYS.map((day) => `<th scope="col">${day}</th>`).join("")}</tr></thead><tbody>${rows.join("")}</tbody></table></section>`;
        }).join("");
      };
      var renderYearCalendar2 = function(year, today = /* @__PURE__ */ new Date()) {
        daysInMonth(year, 1);
        const legend = LEGEND.map(([key, label]) => `<li><span class="calendar-legend-swatch calendar-${key}" style="--calendar-color:${calendarColors[key]}"></span>${label}</li>`).join("");
        return `<section class="year-calendar">
    <header class="calendar-header">
      <div><h2 id="calendar-heading" tabindex="-1">Year Calendar</h2><p style="color:green; font-weight:bold;">Explore Magical Number Patterns in Calendar Dates</p></div>
      <div class="calendar-controls">
        <button type="button" data-calendar-step="-1" aria-label="Previous year">\u2039</button>
        <label for="calendar-year">Year</label>
        <input id="calendar-year" type="number" min="1" max="9999" step="1" value="${year}" inputmode="numeric">
        <button type="button" data-calendar-step="1" aria-label="Next year">\u203A</button>
      </div>
    </header>
    <p id="calendar-error" class="calendar-error" role="alert"></p>
    <ul class="calendar-legend" aria-label="Calendar legend" style="margin-bottom: 16px;">${legend}</ul>
    <p class="calendar-hint" hidden>Cyclic Order matches the digit-reduced day, month and year to three consecutive powers of one integer base \u2265 2, in any order. Powers are not digit-reduced. This date pattern is separate from multiplicative order. Sum powers use integer bases and exponents \u2265 2. Multiple colors indicate multiple matches. A gold ring marks today. Select a highlighted date for patterns.</p>
    <div id="calendar-date-analyzer" hidden>
      <form id="calendar-date-form" class="calendar-date-form">
        <label for="calendar-date-input">Analyze date (DD-MM-YYYY)</label>
        <input id="calendar-date-input" type="text" placeholder="04-01-2027" maxlength="10" required>
        <button type="submit">Analyze</button>
      </form>
      <p id="calendar-date-error" class="calendar-error" role="alert"></p>
      <pre id="calendar-date-output" class="calendar-date-output" aria-live="polite" hidden></pre>
    </div>
    <div id="calendar-months" class="calendar-months">${renderCalendarMonths2(year, today)}</div>
  </section>`;
      };
      module.exports = { renderYearCalendar: renderYearCalendar2, renderCalendarMonths: renderCalendarMonths2, formatCalendarDateDetails: formatCalendarDateDetails2, formatCalendarTooltip, calendarBackground };
    }
  });

  // src/utils/render.js
  var require_render = __commonJS({
    "src/utils/render.js"(exports, module) {
      var card2 = function(title, body, spanSix) {
        const spanClass = spanSix ? "span-6" : "";
        return `
    <article class="card ${spanClass}">
      <h3>${title}</h3>
      ${body}
    </article>
  `;
      };
      var renderLuckyProfile = function(profile) {
        if (!profile) {
          return "<p>No lucky profile available.</p>";
        }
        const colors = profile.colorMeanings.map((entry) => `<li><strong>${entry.color}</strong>: ${entry.meaning || "No meaning available"}</li>`).join("");
        return `
    <p><strong>Sign:</strong> ${profile.sign}</p>
    <p><strong>Status:</strong> ${profile.status}</p>
    <ul>${colors}</ul>
  `;
      };
      var renderNumberDetails2 = function(label, detail, spanSix) {
        const cardRenderer = card2;
        return [
          cardRenderer(
            `${label} <span class="badge">${detail.number}</span>`,
            `<p class="kpi">${detail.number}</p><p>${detail.planetaryRuler || "No planetary detail found."}</p>`,
            spanSix !== false
          ),
          cardRenderer("Lucky Profile", renderLuckyProfile(detail.luckyProfile), spanSix !== false)
        ].join("");
      };
      module.exports = {
        card: card2,
        renderLuckyProfile,
        renderNumberDetails: renderNumberDetails2
      };
    }
  });

  // src/utils/dom.js
  var require_dom = __commonJS({
    "src/utils/dom.js"(exports, module) {
      var getElement2 = function(selector, root = document) {
        return root.querySelector(selector);
      };
      var getAllElements2 = function(selector, root = document) {
        return Array.from(root.querySelectorAll(selector));
      };
      module.exports = {
        getElement: getElement2,
        getAllElements: getAllElements2
      };
    }
  });

  // src/utils/sidebar-state.js
  var require_sidebar_state = __commonJS({
    "src/utils/sidebar-state.js"(exports, module) {
      var SIDEBAR_STATE_KEY = "numerology.sidebar.state.v1";
      var MOBILE_QUERY = "(max-width: 768px)";
      var isMobileViewport2 = function() {
        return window.matchMedia(MOBILE_QUERY).matches;
      };
      var loadSidebarState2 = function() {
        try {
          const raw = localStorage.getItem(SIDEBAR_STATE_KEY);
          if (!raw) {
            return { desktopOpen: true, mobileOpen: false };
          }
          const parsed = JSON.parse(raw);
          return {
            desktopOpen: parsed.desktopOpen !== false,
            mobileOpen: parsed.mobileOpen === true
          };
        } catch (_err) {
          return { desktopOpen: true, mobileOpen: false };
        }
      };
      var saveSidebarState2 = function(state) {
        try {
          localStorage.setItem(SIDEBAR_STATE_KEY, JSON.stringify(state));
        } catch (_err) {
        }
      };
      module.exports = {
        SIDEBAR_STATE_KEY,
        MOBILE_QUERY,
        isMobileViewport: isMobileViewport2,
        loadSidebarState: loadSidebarState2,
        saveSidebarState: saveSidebarState2
      };
    }
  });

  // src/config/appConfig.js
  var require_appConfig = __commonJS({
    "src/config/appConfig.js"(exports, module) {
      var MODES = {
        DOB: "dob",
        NAME: "name",
        LOSHU: "loshu",
        MULANK: "mulank",
        BHAGYANK: "bhagyank",
        CALENDAR: "calendar"
      };
      var STORAGE_KEYS = {
        [MODES.DOB]: "numerology_input_dob",
        [MODES.NAME]: "numerology_input_name",
        [MODES.LOSHU]: "numerology_input_dob",
        // Same as DOB
        [MODES.MULANK]: "numerology_input_mulank",
        [MODES.BHAGYANK]: "numerology_input_bhagyank"
      };
      var MODE_CONFIG2 = {
        [MODES.DOB]: {
          label: "Date of Birth (DD-MM-YYYY)",
          placeholder: "24-08-1993",
          storageKey: STORAGE_KEYS[MODES.DOB]
        },
        [MODES.LOSHU]: {
          label: "Date of Birth (DD-MM-YYYY)",
          placeholder: "28-12-1996",
          storageKey: STORAGE_KEYS[MODES.LOSHU]
        },
        [MODES.NAME]: {
          label: "Name",
          placeholder: "Rahul Sharma",
          storageKey: STORAGE_KEYS[MODES.NAME]
        },
        [MODES.MULANK]: {
          label: "Mulank Number (1-9)",
          placeholder: "6",
          storageKey: STORAGE_KEYS[MODES.MULANK]
        },
        [MODES.BHAGYANK]: {
          label: "Bhagyank Number (1-9)",
          placeholder: "9",
          storageKey: STORAGE_KEYS[MODES.BHAGYANK]
        },
        [MODES.CALENDAR]: {
          label: "Year Calendar"
        }
      };
      module.exports = {
        MODES,
        STORAGE_KEYS,
        MODE_CONFIG: MODE_CONFIG2
      };
    }
  });

  // src/config/storage.js
  var require_storage = __commonJS({
    "src/config/storage.js"(exports, module) {
      var { STORAGE_KEYS } = require_appConfig();
      var saveAppInput2 = function(value, mode) {
        try {
          const storageKey = STORAGE_KEYS[mode];
          if (!storageKey) {
            console.warn(`Unknown mode: ${mode}`);
            return;
          }
          localStorage.setItem(storageKey, value);
        } catch (e) {
          console.warn("Failed to save input to localStorage:", e);
        }
      };
      var loadAppInput2 = function(mode) {
        try {
          const storageKey = STORAGE_KEYS[mode];
          if (!storageKey) {
            console.warn(`Unknown mode: ${mode}`);
            return "";
          }
          return localStorage.getItem(storageKey) || "";
        } catch (e) {
          console.warn("Failed to load input from localStorage:", e);
          return "";
        }
      };
      module.exports = {
        saveAppInput: saveAppInput2,
        loadAppInput: loadAppInput2
      };
    }
  });

  // package.json
  var require_package = __commonJS({
    "package.json"(exports, module) {
      module.exports = {
        name: "numerology",
        version: "4.1.6",
        author: "Biswasindhu Mandal",
        description: "Numerology web app for DOB, Mulank, and Bhagyank insights",
        scripts: {
          version: "node scripts/sync-version.js",
          prebuild: "node scripts/sync-version.js",
          build: "esbuild src/web/app.js --bundle --platform=browser --format=iife --outfile=public/app.js --sourcemap",
          "build:watch": "npm run dev -- --watch=forever --serve=127.0.0.1:4173 --servedir=public",
          predev: "node scripts/sync-version.js",
          dev: "esbuild src/web/app.js --bundle --platform=browser --format=iife --outfile=public/app.js --sourcemap --watch",
          prestart: "node scripts/sync-version.js",
          preview: "serve public --listen 4173",
          start: "npm run build && npm run preview",
          check: "node --check src/web/app.js && node --check src/core/numerology.js && node --check src/core/validation.js && node --check src/core/colors.js && node --check src/core/loshu.js && node --check src/tools/special-date.js && node --check src/tools/calendar.js && node --check src/utils/calendar-render.js && node --check src/utils/loshu-render.js && node --check src/utils/loshu-meaning-render.js && node --check src/config/loshu_config/index.js && node --check src/config/loshu_config/number-meanings.js && node --check src/config/loshu_config/missing-number-meanings.js && node --check src/config/loshu_config/repeated-number-meanings.js && node --check src/config/loshu_config/driver-number-meanings.js && node --check src/config/loshu_config/destiny-number-meanings.js",
          test: "node --test",
          ci: "npm run check && npm test && npm run build"
        },
        engines: {
          node: ">=24.0.0"
        },
        devDependencies: {
          esbuild: "^0.25.8",
          serve: "^14.2.4"
        },
        license: "MIT"
      };
    }
  });

  // src/web/app.js
  var { getNumerologyFromDob, getNumerologyFromName, getNumberDetails } = require_numerology();
  var { normalizeDob, normalizeDigitInput, normalizeName } = require_validation();
  var { getColorCss, getOrderedColorEntries } = require_colors();
  var { getLoShuAnalysis } = require_loshu();
  var { renderLoShuGrid } = require_loshu_render();
  var { renderNumberMeaningDetails } = require_loshu_meaning_render();
  var { renderYearCalendar, renderCalendarMonths, formatCalendarDateDetails } = require_calendar_render();
  var { analyzeCalendarDate, getSpecialDatePatterns } = require_special_date();
  var { card, renderNumberDetails } = require_render();
  var { getElement, getAllElements } = require_dom();
  var {
    isMobileViewport,
    loadSidebarState,
    saveSidebarState
  } = require_sidebar_state();
  var { saveAppInput, loadAppInput } = require_storage();
  var { MODE_CONFIG } = require_appConfig();
  var { toTitleCase } = require_text();
  var { version: APP_VERSION } = require_package();
  var sidebarModeButtons = getAllElements(".sidebar-mode-btn");
  var sidebarToggle = getElement("#sidebar-toggle");
  var sidebarToggleIcon = sidebarToggle ? sidebarToggle.querySelector(".material-icons") : null;
  var sidebarBackdrop = getElement("#sidebar-backdrop");
  var workspace = getElement(".workspace");
  var form = getElement("#numerology-form");
  var formShell = getElement(".form-shell");
  var input = getElement("#input-value");
  var submitButton = getElement("#submit-button");
  var resetInputButton = getElement("#reset-input-btn");
  var inputLabel = getElement("#input-label");
  var result = getElement("#result");
  var colorGuide = getElement("#color-guide");
  var showColorGuideButton = getElement("#show-color-guide-btn");
  var sideNav = getElement(".side-nav");
  var appVersionValue = getElement("#app-version");
  var currentModeValue = getElement("#current-mode-value");
  var error = getElement("#error");
  var calendarTooltip = getElement("#calendar-tooltip");
  var activeMode = "dob";
  var hasRenderedColorGuide = false;
  var activeLoShuMeaningContext = null;
  var calendarYear = (/* @__PURE__ */ new Date()).getFullYear();
  var tooltipButton = null;
  var pinnedTooltip = false;
  var hideCalendarTooltip = function() {
    if (tooltipButton) {
      tooltipButton.removeAttribute("aria-describedby");
      tooltipButton.setAttribute("aria-expanded", "false");
    }
    tooltipButton = null;
    pinnedTooltip = false;
    calendarTooltip.hidden = true;
  };
  var positionCalendarTooltip = function() {
    if (!tooltipButton || calendarTooltip.hidden) return;
    const rect = tooltipButton.getBoundingClientRect();
    const width = calendarTooltip.offsetWidth;
    const height = calendarTooltip.offsetHeight;
    const left = Math.max(8, Math.min(rect.left + rect.width / 2 - width / 2, window.innerWidth - width - 8));
    const above = rect.top - height - 8;
    const top = above >= 8 ? above : Math.min(rect.bottom + 8, window.innerHeight - height - 8);
    calendarTooltip.style.left = `${left}px`;
    calendarTooltip.style.top = `${Math.max(8, top)}px`;
  };
  var showCalendarTooltip = function(button) {
    if (tooltipButton && tooltipButton !== button) {
      tooltipButton.removeAttribute("aria-describedby");
      tooltipButton.setAttribute("aria-expanded", "false");
    }
    tooltipButton = button;
    calendarTooltip.textContent = button.dataset.calendarInfo;
    calendarTooltip.hidden = false;
    button.setAttribute("aria-describedby", "calendar-tooltip");
    button.setAttribute("aria-expanded", "true");
    positionCalendarTooltip();
  };
  var updateCalendarYear = function(value) {
    const yearInput = result.querySelector("#calendar-year");
    const message = result.querySelector("#calendar-error");
    const valid = /^\d{1,4}$/.test(value) && Number(value) >= 1 && Number(value) <= 9999;
    yearInput.setAttribute("aria-invalid", String(!valid));
    message.textContent = valid ? "" : "Enter a year from 1 to 9999.";
    if (!valid) return;
    const nextYear = Number(value);
    if (nextYear !== calendarYear) {
      hideCalendarTooltip();
      calendarYear = nextYear;
      result.querySelector("#calendar-months").innerHTML = renderCalendarMonths(calendarYear);
    }
    result.querySelector('[data-calendar-step="-1"]').disabled = calendarYear === 1;
    result.querySelector('[data-calendar-step="1"]').disabled = calendarYear === 9999;
  };
  var sidebarState = loadSidebarState();
  var setSidebarState = function(isOpen) {
    if (!workspace || !sidebarToggle) {
      return;
    }
    const mobile = isMobileViewport();
    workspace.classList.toggle("sidebar-open", isOpen);
    workspace.classList.toggle("sidebar-closed", !isOpen);
    workspace.classList.toggle("sidebar-collapsed", !mobile && !isOpen);
    sidebarToggle.setAttribute("aria-expanded", String(isOpen));
    sidebarToggle.setAttribute("aria-label", isOpen ? "Close sidebar" : "Open sidebar");
    sidebarToggle.setAttribute("title", isOpen ? "Close sidebar" : "Open sidebar");
    if (sidebarToggleIcon) {
      sidebarToggleIcon.textContent = isOpen ? "menu_open" : "menu";
    }
    if (mobile) {
      sidebarState.mobileOpen = isOpen;
    } else {
      sidebarState.desktopOpen = isOpen;
    }
    saveSidebarState(sidebarState);
  };
  var syncSidebarForViewport = function() {
    if (isMobileViewport()) {
      setSidebarState(false);
      return;
    }
    setSidebarState(sidebarState.desktopOpen);
  };
  var renderColorGuide = function() {
    if (!colorGuide) {
      return;
    }
    const colors = getOrderedColorEntries().map(
      ([name, meaning]) => `
      <li class="color-chip" style="--chip:${getColorCss(name)}">
        <span class="color-dot" aria-hidden="true"></span>
        <div>
          <p class="color-chip-title">${toTitleCase(name)}</p>
          <p class="color-chip-copy">${meaning}</p>
        </div>
      </li>
    `
    ).join("");
    colorGuide.innerHTML = card("Color Meaning Guide", `<ul class="color-guide-list">${colors}</ul>`);
  };
  var showColorGuide = function(source) {
    if (source !== "sidebar-button") {
      return;
    }
    if (!colorGuide) {
      return;
    }
    if (!hasRenderedColorGuide) {
      renderColorGuide();
      hasRenderedColorGuide = true;
    }
    colorGuide.hidden = false;
    colorGuide.scrollIntoView({ behavior: "smooth", block: "start" });
  };
  var hideColorGuide = function() {
    if (!colorGuide) {
      return;
    }
    colorGuide.hidden = true;
    colorGuide.innerHTML = "";
    hasRenderedColorGuide = false;
  };
  var showNumerologyForm = function() {
    if (formShell) {
      formShell.hidden = false;
    }
    if (!form) {
      return;
    }
    form.hidden = false;
  };
  var hideNumerologyForm = function() {
    if (formShell) {
      formShell.hidden = true;
    }
    if (!form) {
      return;
    }
    form.hidden = true;
  };
  var getSpecialDateSummary = function(dob) {
    const patterns = getSpecialDatePatterns(dob);
    const tags = [];
    if (patterns.palindrome) {
      tags.push("\u{1F504} Palindrome");
    }
    if (patterns.mirror) {
      tags.push("\u{1F451} Mirror Pattern");
    }
    if (patterns.sameFrequency) {
      tags.push("\u{1F522} Same Frequency Digits");
    }
    if (tags.length === 0) {
      return {
        isSpecialDate: false,
        description: "No special pattern found for this DOB."
      };
    }
    return {
      isSpecialDate: true,
      description: tags.join(" \u2022 ")
    };
  };
  var renderDobDetails = function(dob, details = getNumerologyFromDob(dob)) {
    const specialDateSummary = getSpecialDateSummary(dob);
    const specialDateCard = specialDateSummary.isSpecialDate ? card(
      "Special Date Check",
      `<p class="kpi">Yes</p><p>${specialDateSummary.description}</p>`
    ) : "";
    const summaryClass = specialDateSummary.isSpecialDate ? " has-special-date" : "";
    result.innerHTML = [
      `<div class="dob-summary${summaryClass}">
      <div class="dob-summary-stack">
        ${card("Input DOB", `<p class="kpi">${details.dob}</p>`)}
        ${card("Current Age", `<p class="kpi">${details.age}</p>`)}
      </div>
      ${specialDateCard}
    </div>`,
      renderNumberDetails("Mulank", details.mulankDetails),
      renderNumberDetails("Bhagyank", details.bhagyankDetails)
    ].join("");
  };
  var renderNameDetails = function(name) {
    const details = getNumerologyFromName(name);
    const safeName = String(details.name).replace(/[&<>"']/g, (character) => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;"
    })[character]);
    result.innerHTML = [
      card("Input Name", `<p class="kpi">${safeName}</p>`),
      renderNumberDetails("Name Number", details.nameDetails)
    ].join("");
  };
  var renderSingleNumber = function(mode, number) {
    const detail = getNumberDetails(number, mode);
    result.innerHTML = renderNumberDetails(mode === "mulank" ? "Mulank" : "Bhagyank", detail);
  };
  var renderModeInput = function(mode, value) {
    if (mode === "dob") {
      renderDobDetails(normalizeDob(value));
      return;
    }
    if (mode === "name") {
      renderNameDetails(normalizeName(value));
      return;
    }
    if (mode === "loshu") {
      const dob = normalizeDob(value);
      const analysis = getLoShuAnalysis(dob);
      const numerology = getNumerologyFromDob(dob);
      activeLoShuMeaningContext = {
        analysis,
        driverNumber: numerology.mulank,
        destinyNumber: numerology.bhagyank
      };
      result.innerHTML = renderLoShuGrid(analysis, activeLoShuMeaningContext);
      return;
    }
    const number = normalizeDigitInput(value, mode === "mulank" ? "Mulank" : "Bhagyank");
    renderSingleNumber(mode, number);
  };
  if (result) {
    result.addEventListener("click", (event) => {
      const closeButton = event.target.closest("[data-close-loshu-detail]");
      const detailPanel = result.querySelector("#loshu-number-detail");
      if (closeButton && detailPanel) {
        detailPanel.hidden = true;
        detailPanel.innerHTML = "";
        result.querySelectorAll(".loshu-cell[aria-pressed='true']").forEach((cell2) => {
          cell2.setAttribute("aria-pressed", "false");
        });
        return;
      }
      const cell = event.target.closest("button.loshu-cell[data-loshu-number]");
      if (!cell || !detailPanel || !activeLoShuMeaningContext) {
        return;
      }
      const number = Number(cell.dataset.loshuNumber);
      result.querySelectorAll(".loshu-cell").forEach((gridCell) => {
        gridCell.setAttribute("aria-pressed", String(gridCell === cell));
      });
      detailPanel.innerHTML = renderNumberMeaningDetails(activeLoShuMeaningContext.analysis, number);
      detailPanel.hidden = false;
      detailPanel.scrollIntoView({ behavior: "smooth", block: "nearest" });
    });
  }
  var setActiveModeUi = function(mode) {
    sidebarModeButtons.forEach((btn) => {
      const isActive = btn.dataset.mode === mode;
      btn.classList.toggle("is-active", isActive);
      btn.setAttribute("aria-pressed", String(isActive));
    });
  };
  var setColorGuideButtonActive = function(isActive) {
    if (!showColorGuideButton) {
      return;
    }
    showColorGuideButton.classList.toggle("is-active", isActive);
    showColorGuideButton.setAttribute("aria-pressed", String(isActive));
  };
  var enterColorGuideMode = function() {
    hideCalendarTooltip();
    hideNumerologyForm();
    result.innerHTML = "";
    setActiveModeUi("");
    setColorGuideButtonActive(true);
    showColorGuide("sidebar-button");
  };
  var exitColorGuideMode = function() {
    hideColorGuide();
    setColorGuideButtonActive(false);
    if (activeMode !== "calendar") showNumerologyForm();
  };
  var updateMode = function(mode) {
    hideCalendarTooltip();
    activeMode = mode;
    activeLoShuMeaningContext = null;
    setActiveModeUi(mode);
    exitColorGuideMode();
    if (currentModeValue) {
      currentModeValue.textContent = mode.toUpperCase();
    }
    if (mode === "calendar") {
      hideNumerologyForm();
      result.innerHTML = renderYearCalendar(calendarYear);
      updateCalendarYear(String(calendarYear));
      return;
    }
    const config = MODE_CONFIG[mode];
    if (config) {
      inputLabel.textContent = config.label;
      input.placeholder = config.placeholder;
    }
    if (submitButton) {
      submitButton.textContent = mode === "loshu" ? "Calculate" : "Generate Insight";
    }
    if (resetInputButton) {
      resetInputButton.hidden = mode !== "loshu";
    }
    input.value = "";
    error.textContent = "";
    result.innerHTML = "";
    const storedInput = loadAppInput(mode);
    if (storedInput && input) {
      input.value = storedInput;
      try {
        renderModeInput(mode, storedInput);
      } catch (e) {
        error.textContent = e.message;
      }
    }
  };
  sidebarModeButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      updateMode(btn.dataset.mode);
      if (isMobileViewport()) {
        setSidebarState(false);
      }
      const focusTarget = btn.dataset.mode === "calendar" ? result.querySelector("#calendar-heading") : input;
      focusTarget.focus();
    });
  });
  if (sidebarToggle && workspace) {
    sidebarToggle.addEventListener("click", () => {
      const isOpen = workspace.classList.contains("sidebar-open");
      setSidebarState(!isOpen);
    });
  }
  if (sidebarBackdrop && workspace) {
    sidebarBackdrop.addEventListener("click", () => setSidebarState(false));
  }
  if (showColorGuideButton) {
    showColorGuideButton.setAttribute("aria-pressed", "false");
    showColorGuideButton.addEventListener("click", () => {
      enterColorGuideMode();
      if (isMobileViewport()) {
        setSidebarState(false);
      }
    });
  }
  if (sideNav) {
    sideNav.addEventListener("click", (event) => {
      const button = event.target.closest("button.side-option");
      if (!button) {
        return;
      }
      if (button.id !== "show-color-guide-btn") {
        exitColorGuideMode();
      }
    });
  }
  document.addEventListener("keydown", (event) => {
    if (event.key !== "Escape" || !workspace) {
      return;
    }
    if (workspace.classList.contains("sidebar-open")) {
      setSidebarState(false);
    }
    hideCalendarTooltip();
  });
  window.addEventListener("resize", syncSidebarForViewport);
  window.addEventListener("resize", positionCalendarTooltip);
  window.addEventListener("scroll", positionCalendarTooltip, true);
  result.addEventListener("input", (event) => {
    if (event.target.id === "calendar-year") updateCalendarYear(event.target.value);
  });
  result.addEventListener("submit", (event) => {
    if (event.target.id !== "calendar-date-form") return;
    event.preventDefault();
    const message = result.querySelector("#calendar-date-error");
    const output = result.querySelector("#calendar-date-output");
    message.textContent = "";
    output.textContent = "";
    output.hidden = true;
    try {
      const value = result.querySelector("#calendar-date-input").value.trim();
      const match = /^(\d{2})-(\d{2})-(\d{4})$/.exec(value);
      if (!match) throw new RangeError("Enter a date in DD-MM-YYYY format.");
      const analysis = analyzeCalendarDate(Number(match[1]), Number(match[2]), Number(match[3]));
      output.textContent = formatCalendarDateDetails(analysis);
      output.hidden = false;
    } catch (error2) {
      if (!(error2 instanceof RangeError)) throw error2;
      message.textContent = error2.message;
    }
  });
  result.addEventListener("click", (event) => {
    const step = event.target.closest("[data-calendar-step]");
    if (step) {
      const nextYear = calendarYear + Number(step.dataset.calendarStep);
      result.querySelector("#calendar-year").value = String(nextYear);
      updateCalendarYear(String(nextYear));
      return;
    }
    const button = event.target.closest("[data-calendar-info]");
    if (!button) return;
    if (pinnedTooltip && tooltipButton === button) {
      hideCalendarTooltip();
    } else {
      pinnedTooltip = true;
      showCalendarTooltip(button);
    }
  });
  result.addEventListener("mouseover", (event) => {
    const button = event.target.closest("[data-calendar-info]");
    if (button && !pinnedTooltip) showCalendarTooltip(button);
  });
  result.addEventListener("mouseout", (event) => {
    const button = event.target.closest("[data-calendar-info]");
    if (button && !button.contains(event.relatedTarget) && !pinnedTooltip && document.activeElement !== button) hideCalendarTooltip();
  });
  result.addEventListener("focusin", (event) => {
    const button = event.target.closest("[data-calendar-info]");
    if (button && !pinnedTooltip) showCalendarTooltip(button);
  });
  result.addEventListener("focusout", (event) => {
    const button = event.target.closest("[data-calendar-info]");
    if (button && !pinnedTooltip && !button.matches(":hover")) hideCalendarTooltip();
  });
  document.addEventListener("pointerdown", (event) => {
    if (pinnedTooltip && !event.target.closest("[data-calendar-info]") && !calendarTooltip.contains(event.target)) hideCalendarTooltip();
  });
  if (resetInputButton) {
    resetInputButton.addEventListener("click", () => {
      input.value = "";
      error.textContent = "";
      result.innerHTML = "";
      activeLoShuMeaningContext = null;
      saveAppInput("", activeMode);
      input.focus();
    });
  }
  input.addEventListener("input", () => {
    if (activeMode !== "dob" && activeMode !== "loshu") {
      return;
    }
    const value = input.value.trim();
    if (/^\d{8}$/.test(value)) {
      const cursor = input.selectionStart;
      input.value = value.replace(/^(\d{2})(\d{2})(\d{4})$/, "$1-$2-$3");
      if (cursor !== null) {
        const position = cursor + (cursor > 2 ? 1 : 0) + (cursor > 4 ? 1 : 0);
        input.setSelectionRange(position, position);
      }
    }
  });
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const value = input.value.trim();
    error.textContent = "";
    result.innerHTML = "";
    activeLoShuMeaningContext = null;
    exitColorGuideMode();
    if (value) {
      saveAppInput(value, activeMode);
    }
    try {
      if (activeMode === "dob" || activeMode === "loshu") {
        const dob = normalizeDob(value);
        const details = getNumerologyFromDob(dob);
        saveAppInput(dob, activeMode);
        saveAppInput(String(details.mulank), "mulank");
        saveAppInput(String(details.bhagyank), "bhagyank");
        if (activeMode === "dob") {
          renderDobDetails(dob, details);
        } else {
          renderModeInput(activeMode, dob);
        }
        return;
      }
      renderModeInput(activeMode, value);
    } catch (e) {
      error.textContent = e.message;
    }
  });
  hideColorGuide();
  updateMode(activeMode);
  if (appVersionValue) {
    appVersionValue.textContent = APP_VERSION;
  }
  syncSidebarForViewport();
})();
//# sourceMappingURL=app.js.map
