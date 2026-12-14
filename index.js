const starts = new Map([['ltr', '\u2066'], ['rtl', '\u2067'], ['auto', '\u2068']]);
const end = '\u2069';
const controls = /[\u061c\u200e\u200f\u202a-\u202e\u2066-\u2069]/gu;
const breaks = /(\r\n|[\r\n\v\f\u001c-\u001e\u0085\u2028\u2029])/u;

function stringValue(value) {
  if (!['string', 'number', 'bigint'].includes(typeof value)) {
    throw new TypeError('Expected a string, number or bigint');
  }
  return String(value);
}

/** Strip explicit bidi controls while preserving Arabic letters and joiners. */
export function stripDirection(value) {
  return stringValue(value).replace(controls, '');
}

/** Isolate each line independently. Explicit marks in interpolations are replaced. */
export function isolate(value, direction = 'auto') {
  const start = starts.get(direction);
  if (!start) throw new RangeError('Use auto, rtl or ltr');
  return stripDirection(value).split(breaks).map((part, i) =>
    i % 2 || !part ? part : start + part + end
  ).join('');
}

/** Create a tagged template with one direction per interpolation, defaulting to auto. */
export function template(...directions) {
  for (const direction of directions) {
    if (!starts.has(direction)) throw new RangeError('Use auto, rtl or ltr');
  }
  return (parts, ...values) => {
    if (directions.length > values.length) throw new RangeError('Too many directions');
    let result = parts[0];
    for (const [i, value] of values.entries()) {
      result += isolate(value, directions[i]) + parts[i + 1];
    }
    return result;
  };
}

export const bidi = template();
