export interface SpellCheckChange {
  original: string;
  corrected: string;
  reason: string;
}

export interface SpellCheckResult {
  hasCorrection: boolean;
  originalText: string;
  correctedText: string;
  explanation?: string;
  changes: SpellCheckChange[];
}

// Built-in rule-based and homophone correction dictionary for instant client-side responsiveness
const HOMOPHONE_AND_TYPO_RULES: Array<{
  pattern: RegExp;
  replacement: string | ((match: string, ...args: any[]) => string);
  reason: string;
}> = [
  // Homophone: by -> buy
  {
    pattern: /\bby\s+(a\s+car|cars|an?\s+electric\s+vehicle|an?\s+ev|vehicles|land|solar|panels|bikes|homes|houses|goods|products)\b/gi,
    replacement: (_match, p1) => `buy ${p1}`,
    reason: "Replaced 'by' with 'buy' (purchasing context)"
  },
  {
    pattern: /\bpeople\s+(in\s+[a-zA-Z\s]+)\s+by\s+(a\s+|cars|an?|vehicles)\b/gi,
    replacement: (_match, p1, p2) => `people ${p1} buy ${p2}`,
    reason: "Replaced 'by' with 'buy'"
  },
  {
    pattern: /\bbying\b/gi,
    replacement: 'buying',
    reason: "Corrected spelling: 'bying' -> 'buying'"
  },
  // Homophone: there / their / they're
  {
    pattern: /\bthere\s+(cars|emissions|energy|waste|consumption|carbon|forests|trees|power|cities|rivers)\b/gi,
    replacement: (_match, p1) => `their ${p1}`,
    reason: "Corrected homophone: 'there' -> 'their'"
  },
  // Homophone: loose / lose
  {
    pattern: /\bloose\s+(energy|forests|trees|biodiversity|water|revenue|money|power|jobs)\b/gi,
    replacement: (_match, p1) => `lose ${p1}`,
    reason: "Corrected 'loose' -> 'lose'"
  },
  // Common typo: Chennai / Cities
  {
    pattern: /\bchenai\b/gi,
    replacement: 'Chennai',
    reason: "Corrected city name: 'chenai' -> 'Chennai'"
  },
  {
    pattern: /\bbengaluru|banglore|bangalore\b/gi,
    replacement: 'Bengaluru',
    reason: "Standardized city name -> 'Bengaluru'"
  },
  {
    pattern: /\bmumbay\b/gi,
    replacement: 'Mumbai',
    reason: "Corrected city name -> 'Mumbai'"
  },
  {
    pattern: /\bdelhy\b/gi,
    replacement: 'Delhi',
    reason: "Corrected city name -> 'Delhi'"
  },
  // Common environmental & numerical typos
  {
    pattern: /\btress\b/gi,
    replacement: 'trees',
    reason: "Corrected typo: 'tress' -> 'trees'"
  },
  {
    pattern: /\bmilion\b/gi,
    replacement: 'million',
    reason: "Corrected typo: 'milion' -> 'million'"
  },
  {
    pattern: /\bbilion\b/gi,
    replacement: 'billion',
    reason: "Corrected typo: 'bilion' -> 'billion'"
  },
  {
    pattern: /\bpeopel\b/gi,
    replacement: 'people',
    reason: "Corrected typo: 'peopel' -> 'people'"
  },
  {
    pattern: /\bvehcle|vehilce|vechile\b/gi,
    replacement: 'vehicle',
    reason: "Corrected typo -> 'vehicle'"
  },
  {
    pattern: /\bvehcles|vehilces|vechiles\b/gi,
    replacement: 'vehicles',
    reason: "Corrected typo -> 'vehicles'"
  },
  {
    pattern: /\breneweble|renewable|renewble\b/gi,
    replacement: 'renewable',
    reason: "Corrected typo -> 'renewable'"
  },
  {
    pattern: /\belectrisity|electicity|electricty\b/gi,
    replacement: 'electricity',
    reason: "Corrected typo -> 'electricity'"
  },
  {
    pattern: /\beletric|electic\b/gi,
    replacement: 'electric',
    reason: "Corrected typo -> 'electric'"
  },
  {
    pattern: /\bsealevel\b/gi,
    replacement: 'sea level',
    reason: "Separated compound -> 'sea level'"
  },
  {
    pattern: /\bpolution\b/gi,
    replacement: 'pollution',
    reason: "Corrected typo: 'polution' -> 'pollution'"
  },
  {
    pattern: /\bpoluted\b/gi,
    replacement: 'polluted',
    reason: "Corrected typo: 'poluted' -> 'polluted'"
  },
  {
    pattern: /\breducion|reduciton\b/gi,
    replacement: 'reduction',
    reason: "Corrected typo -> 'reduction'"
  },
  {
    pattern: /\btransprot|transporation\b/gi,
    replacement: 'transportation',
    reason: "Corrected typo -> 'transportation'"
  },
  {
    pattern: /\bsitiuation|situasion\b/gi,
    replacement: 'situation',
    reason: "Corrected typo -> 'situation'"
  },
  {
    pattern: /\bwat if\b/gi,
    replacement: 'What if',
    reason: "Corrected phrase: 'wat if' -> 'What if'"
  },
  {
    pattern: /\bwut if\b/gi,
    replacement: 'What if',
    reason: "Corrected phrase: 'wut if' -> 'What if'"
  },
  {
    pattern: /\bplactic\b/gi,
    replacement: 'plastic',
    reason: "Corrected typo: 'plactic' -> 'plastic'"
  },
  {
    pattern: /\bpanles|panals\b/gi,
    replacement: 'panels',
    reason: "Corrected typo -> 'panels'"
  },
  {
    pattern: /\bmangroove|mangrooves\b/gi,
    replacement: 'mangroves',
    reason: "Corrected typo -> 'mangroves'"
  },
  {
    pattern: /\bforrest|forrests\b/gi,
    replacement: 'forests',
    reason: "Corrected typo -> 'forests'"
  }
];

/**
 * Fast client-side synchronous spellcheck using contextual regex patterns & phonetic checks
 */
export function checkSpellingLocal(text: string): SpellCheckResult {
  const original = text.trim();
  if (!original) {
    return {
      hasCorrection: false,
      originalText: original,
      correctedText: original,
      changes: []
    };
  }

  let corrected = original;
  const changes: SpellCheckChange[] = [];

  for (const rule of HOMOPHONE_AND_TYPO_RULES) {
    if (rule.pattern.test(corrected)) {
      const prev = corrected;
      // @ts-ignore
      corrected = corrected.replace(rule.pattern, rule.replacement);
      if (prev !== corrected) {
        changes.push({
          original: prev,
          corrected: corrected,
          reason: rule.reason
        });
      }
    }
  }

  // Capitalize first letter if needed
  if (corrected.length > 0 && /^[a-z]/.test(corrected)) {
    corrected = corrected.charAt(0).toUpperCase() + corrected.slice(1);
  }

  // If ends without punctuation and looks like a question, add question mark if starting with 'what if'
  if (/^what if/i.test(corrected) && !/[?.!]$/.test(corrected)) {
    corrected = corrected + '?';
  }

  const hasCorrection = corrected.trim().toLowerCase() !== original.toLowerCase() ||
    (corrected.replace(/[?.!]/g, '').trim() !== original.replace(/[?.!]/g, '').trim());

  return {
    hasCorrection,
    originalText: original,
    correctedText: corrected,
    explanation: changes.length > 0 ? changes.map(c => c.reason).join(', ') : undefined,
    changes
  };
}

// In-memory cache for debounced API spellcheck requests
const spellCheckCache = new Map<string, SpellCheckResult>();

/**
 * Asynchronous server/AI spellcheck with local fallback
 */
export async function checkPromptSpelling(text: string): Promise<SpellCheckResult> {
  const trimmed = text.trim();
  if (!trimmed || trimmed.length < 4) {
    return {
      hasCorrection: false,
      originalText: trimmed,
      correctedText: trimmed,
      changes: []
    };
  }

  // Check cache
  if (spellCheckCache.has(trimmed.toLowerCase())) {
    return spellCheckCache.get(trimmed.toLowerCase())!;
  }

  // Instant local check first
  const localResult = checkSpellingLocal(trimmed);

  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 2500);

    const res = await fetch('/api/spellcheck', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ text: trimmed }),
      signal: controller.signal
    });

    clearTimeout(timeoutId);

    if (res.ok) {
      const data: SpellCheckResult = await res.json();
      spellCheckCache.set(trimmed.toLowerCase(), data);
      return data;
    }
  } catch (_err) {
    // Network or timeout - fallback to local rule-based corrector
  }

  spellCheckCache.set(trimmed.toLowerCase(), localResult);
  return localResult;
}
