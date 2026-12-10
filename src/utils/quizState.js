export const OPTION_LETTERS = ['A', 'B', 'C', 'D', 'E'];

export function normalizeAnswer(str) {
  return String(str || '').trim().replace(/\s+/g, ' ');
}

export function shuffleArray(items) {
  const arr = [...items];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

export function withMcqOptions(item, savedOptionOrder = null) {
  if (!item || item.type !== 'mcq') return item;

  let orderedOptions;
  if (Array.isArray(savedOptionOrder) && savedOptionOrder.length > 0) {
    const byText = new Map(item.options.map((opt) => [opt.text, opt]));
    const matched = savedOptionOrder
      .map((text) => byText.get(text))
      .filter(Boolean);
    const remaining = item.options.filter(
      (opt) => !savedOptionOrder.includes(opt.text)
    );
    orderedOptions = [...matched, ...remaining];
  } else {
    orderedOptions = shuffleArray(item.options);
  }

  return {
    ...item,
    options: orderedOptions.map((opt, idx) => ({
      ...opt,
      uid: `${item.id}-opt-${idx}`,
      letter: OPTION_LETTERS[idx] || String(idx + 1),
    })),
  };
}

export function serializeQuestionRef(item) {
  return {
    id: item.id,
    optionOrder:
      item.type === 'mcq' && Array.isArray(item.options)
        ? item.options.map((o) => o.text)
        : null,
  };
}
