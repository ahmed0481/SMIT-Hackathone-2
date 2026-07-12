// AI Triage service - rule-based mock AI for auto-categorizing issues

const KEYWORD_MAP = {
  // HVAC / Cooling
  cooling: { category: 'Performance', priority: 'High', titlePrefix: 'Cooling issue' },
  heating: { category: 'Performance', priority: 'High', titlePrefix: 'Heating malfunction' },
  'air conditioning': { category: 'Performance', priority: 'High', titlePrefix: 'AC system failure' },
  ac: { category: 'Performance', priority: 'High', titlePrefix: 'AC issue' },
  hvac: { category: 'Mechanical', priority: 'High', titlePrefix: 'HVAC system issue' },
  temperature: { category: 'Performance', priority: 'Medium', titlePrefix: 'Temperature regulation issue' },
  thermostat: { category: 'Electrical', priority: 'Medium', titlePrefix: 'Thermostat malfunction' },

  // Leaks / Plumbing
  leak: { category: 'Mechanical', priority: 'High', titlePrefix: 'Leak detected' },
  leaking: { category: 'Mechanical', priority: 'High', titlePrefix: 'Active leakage' },
  flood: { category: 'Safety', priority: 'Critical', titlePrefix: 'Flooding emergency' },
  water: { category: 'Mechanical', priority: 'Medium', titlePrefix: 'Water system issue' },
  pipe: { category: 'Mechanical', priority: 'High', titlePrefix: 'Pipe damage' },
  drain: { category: 'Mechanical', priority: 'Medium', titlePrefix: 'Drainage problem' },
  pump: { category: 'Mechanical', priority: 'High', titlePrefix: 'Pump malfunction' },

  // Electrical
  power: { category: 'Electrical', priority: 'High', titlePrefix: 'Power system failure' },
  electrical: { category: 'Electrical', priority: 'High', titlePrefix: 'Electrical fault' },
  circuit: { category: 'Electrical', priority: 'High', titlePrefix: 'Circuit issue' },
  spark: { category: 'Safety', priority: 'Critical', titlePrefix: 'Spark/arc hazard' },
  outage: { category: 'Electrical', priority: 'Critical', titlePrefix: 'Power outage' },
  generator: { category: 'Electrical', priority: 'High', titlePrefix: 'Generator failure' },
  battery: { category: 'Electrical', priority: 'Medium', titlePrefix: 'Battery issue' },
  wiring: { category: 'Electrical', priority: 'High', titlePrefix: 'Wiring fault' },

  // Safety
  fire: { category: 'Safety', priority: 'Critical', titlePrefix: 'Fire safety concern' },
  smoke: { category: 'Safety', priority: 'Critical', titlePrefix: 'Smoke detection alert' },
  alarm: { category: 'Safety', priority: 'Critical', titlePrefix: 'Alarm system issue' },
  emergency: { category: 'Safety', priority: 'Critical', titlePrefix: 'Emergency equipment failure' },
  hazard: { category: 'Safety', priority: 'Critical', titlePrefix: 'Safety hazard identified' },

  // Mechanical
  noise: { category: 'Mechanical', priority: 'Medium', titlePrefix: 'Unusual noise detected' },
  vibration: { category: 'Mechanical', priority: 'Medium', titlePrefix: 'Abnormal vibration' },
  stuck: { category: 'Mechanical', priority: 'High', titlePrefix: 'Mechanism stuck' },
  broken: { category: 'Mechanical', priority: 'High', titlePrefix: 'Component broken' },
  jam: { category: 'Mechanical', priority: 'Medium', titlePrefix: 'Mechanism jammed' },
  motor: { category: 'Mechanical', priority: 'High', titlePrefix: 'Motor failure' },
  belt: { category: 'Mechanical', priority: 'Medium', titlePrefix: 'Belt wear detected' },
  bearing: { category: 'Mechanical', priority: 'High', titlePrefix: 'Bearing failure' },

  // Elevator
  elevator: { category: 'Safety', priority: 'Critical', titlePrefix: 'Elevator malfunction' },
  lift: { category: 'Safety', priority: 'Critical', titlePrefix: 'Lift system issue' },

  // Cosmetic
  paint: { category: 'Cosmetic', priority: 'Low', titlePrefix: 'Paint/finish deterioration' },
  rust: { category: 'Cosmetic', priority: 'Medium', titlePrefix: 'Rust/corrosion found' },
  corrosion: { category: 'Cosmetic', priority: 'Medium', titlePrefix: 'Corrosion detected' },
  scratch: { category: 'Cosmetic', priority: 'Low', titlePrefix: 'Surface damage' },
  dent: { category: 'Cosmetic', priority: 'Low', titlePrefix: 'Physical damage' },

  // Performance
  slow: { category: 'Performance', priority: 'Medium', titlePrefix: 'Performance degradation' },
  efficiency: { category: 'Performance', priority: 'Medium', titlePrefix: 'Efficiency decline' },
  pressure: { category: 'Performance', priority: 'High', titlePrefix: 'Pressure anomaly' },
  error: { category: 'Performance', priority: 'High', titlePrefix: 'System error' },
  malfunction: { category: 'Performance', priority: 'High', titlePrefix: 'System malfunction' },
};

const INTENSITY_KEYWORDS = {
  critical: 2,
  urgent: 2,
  emergency: 2,
  dangerous: 2,
  severe: 1,
  major: 1,
  significant: 1,
  minor: -1,
  small: -1,
  slight: -1,
  cosmetic: -2,
};

const PRIORITY_LEVELS = ['Low', 'Medium', 'High', 'Critical'];

function adjustPriority(basePriority, intensityScore) {
  const baseIndex = PRIORITY_LEVELS.indexOf(basePriority);
  const newIndex = Math.max(0, Math.min(3, baseIndex + intensityScore));
  return PRIORITY_LEVELS[newIndex];
}

export function triageIssue(description) {
  const lower = description.toLowerCase();
  const words = lower.split(/\s+/);

  let bestMatch = null;
  let bestMatchLength = 0;

  // Find the best matching keyword (longest match first)
  for (const [keyword, result] of Object.entries(KEYWORD_MAP)) {
    if (lower.includes(keyword) && keyword.length > bestMatchLength) {
      bestMatch = result;
      bestMatchLength = keyword.length;
    }
  }

  // Calculate intensity modifier
  let intensityScore = 0;
  for (const [word, score] of Object.entries(INTENSITY_KEYWORDS)) {
    if (words.includes(word)) {
      intensityScore += score;
    }
  }
  // Clamp intensity
  intensityScore = Math.max(-1, Math.min(1, intensityScore));

  if (bestMatch) {
    // Generate a specific title combining prefix + context
    const shortDesc = description.length > 40
      ? description.substring(0, 40).trim() + '...'
      : description;

    const combinedMatches = Object.entries(KEYWORD_MAP)
      .filter(([kw]) => lower.includes(kw))
      .map(([kw]) => kw);

    let title = bestMatch.titlePrefix;
    if (combinedMatches.length > 1) {
      const secondary = combinedMatches.find((kw) => kw !== Object.keys(KEYWORD_MAP).find((k) => KEYWORD_MAP[k] === bestMatch));
      if (secondary) {
        title += ` with ${secondary}`;
      }
    }

    return {
      title,
      priority: adjustPriority(bestMatch.priority, intensityScore),
      category: bestMatch.category,
      confidence: 'High',
    };
  }

  // Fallback if no keyword matches
  const truncated = description.length > 50
    ? description.substring(0, 50).trim() + '...'
    : description;

  return {
    title: `Reported issue: ${truncated}`,
    priority: 'Medium',
    category: 'Other',
    confidence: 'Low',
  };
}
