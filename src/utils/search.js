const normalize = (text) => String(text ?? "").toLowerCase();

export const searchItems = (items, query, getFields) => {
  const tokens = normalize(query).split(/\s+/).filter(Boolean);
  if (tokens.length === 0) return [];

  return items
    .map((item) => {
      const fields = (getFields(item) || []).map((f) => ({
        text: normalize(f.text),
        weight: f.weight ?? 50,
      }));

      let score = 0;
      for (const token of tokens) {
        let best = 0;
        for (const field of fields) {
          if (!field.text.includes(token)) continue;
          let value = field.weight;
          if (field.text === token) value += 25;
          else if (field.text.startsWith(token)) value += 15;
          if (value > best) best = value;
        }
        if (best === 0) return null;
        score += best;
      }

      return { item, score };
    })
    .filter(Boolean)
    .sort((a, b) => b.score - a.score)
    .map((entry) => entry.item);
};

export const searchFields = (title, subtitle, category) => [
  { text: title, weight: 100 },
  { text: subtitle, weight: 60 },
  { text: category, weight: 40 },
];
