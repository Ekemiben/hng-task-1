const analyzer = require('../services/analyzer');
const store = require('../storage/inMemoryStor');
const nlParser = require('../utils/nlParser');

// POST /strings
exports.createString = (req, res) => {
  const { value } = req.body;
  if (value === undefined) return res.status(400).json({ error: 'Missing "value" field' });
  if (typeof value !== 'string') return res.status(422).json({ error: '"value" must be a string' });

  const props = analyzer.analyze(value);
  const id = props.sha256_hash;

  // conflict if already exists
  if (store.get(id)) {
    return res.status(409).json({ error: 'String already exists' });
  }

  const item = {
    id,
    value,
    properties: props,
    created_at: new Date().toISOString()
  };

  store.save(item);
  return res.status(201).json(item);
};

// GET /strings/:string_value
exports.getString = (req, res) => {
  const raw = req.params.string_value;
  if (!raw) return res.status(400).json({ error: 'Missing string in path' });

  // We compute hash from the decoded path value
  const value = decodeURIComponent(raw);
  const props = analyzer.analyze(value);
  const id = props.sha256_hash;
  const item = store.get(id);
  if (!item) return res.status(404).json({ error: 'String not found' });

  return res.status(200).json(item);
};

// GET /strings  (with query filters)
exports.getAllStrings = (req, res) => {
  try {
    const q = req.query;
    // parse boolean for is_palindrome
    const filters = {};
    if (q.is_palindrome !== undefined) {
      if (q.is_palindrome !== 'true' && q.is_palindrome !== 'false') {
        return res.status(400).json({ error: 'is_palindrome must be true or false' });
      }
      filters.is_palindrome = q.is_palindrome === 'true';
    }
    if (q.min_length !== undefined) {
      const v = Number(q.min_length);
      if (!Number.isInteger(v) || v < 0) return res.status(400).json({ error: 'min_length must be a non-negative integer' });
      filters.min_length = v;
    }
    if (q.max_length !== undefined) {
      const v = Number(q.max_length);
      if (!Number.isInteger(v) || v < 0) return res.status(400).json({ error: 'max_length must be a non-negative integer' });
      filters.max_length = v;
    }
    if (q.word_count !== undefined) {
      const v = Number(q.word_count);
      if (!Number.isInteger(v) || v < 0) return res.status(400).json({ error: 'word_count must be a non-negative integer' });
      filters.word_count = v;
    }
    if (q.contains_character !== undefined) {
      if (typeof q.contains_character !== 'string' || q.contains_character.length === 0) {
        return res.status(400).json({ error: 'contains_character must be a non-empty string' });
      }
      filters.contains_character = q.contains_character;
    }

    const all = store.getAll();
    const data = all.filter(item => {
      const p = item.properties;
      if (filters.is_palindrome !== undefined && p.is_palindrome !== filters.is_palindrome) return false;
      if (filters.min_length !== undefined && p.length < filters.min_length) return false;
      if (filters.max_length !== undefined && p.length > filters.max_length) return false;
      if (filters.word_count !== undefined && p.word_count !== filters.word_count) return false;
      if (filters.contains_character !== undefined) {
        // check if character occurs in the string case-sensitive. We'll search in the raw value.
        if (!item.value.includes(filters.contains_character)) return false;
      }
      return true;
    });

    return res.status(200).json({
      data,
      count: data.length,
      filters_applied: filters
    });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: 'Internal server error' });
  }
};

// GET /strings/filter-by-natural-language?query=...
exports.filterByNaturalLanguage = (req, res) => {
  const q = req.query.query;
  if (!q) return res.status(400).json({ error: 'Missing "query" parameter' });

  const parsed = nlParser.parse(q);
  if (!parsed.success) {
    return res.status(400).json({ error: 'Unable to parse natural language query', details: parsed.error });
  }
  // check for conflicting filters (example simple check)
  if (parsed.parsed.word_count !== undefined && parsed.parsed.min_length !== undefined) {
    // naive: not conflicting; real conflicts would be domain specific; keep it simple
  }

  // reuse the same filtering logic as getAllStrings but with parsed filters
  const all = store.getAll();
  const filters = parsed.parsed;
  const data = all.filter(item => {
    const p = item.properties;
    if (filters.is_palindrome !== undefined && p.is_palindrome !== filters.is_palindrome) return false;
    if (filters.word_count !== undefined && p.word_count !== filters.word_count) return false;
    if (filters.min_length !== undefined && p.length < filters.min_length) return false;
    if (filters.max_length !== undefined && p.length > filters.max_length) return false;
    if (filters.contains_character !== undefined) {
      if (!item.value.includes(filters.contains_character)) return false;
    }
    return true;
  });

  return res.status(200).json({
    data,
    count: data.length,
    interpreted_query: {
      original: q,
      parsed_filters: filters
    }
  });
};

// DELETE /strings/:string_value
exports.deleteString = (req, res) => {
  const raw = req.params.string_value;
  if (!raw) return res.status(400).json({ error: 'Missing string in path' });

  const value = decodeURIComponent(raw);
  const props = analyzer.analyze(value);
  const id = props.sha256_hash;

  const existed = store.delete(id);
  if (!existed) return res.status(404).json({ error: 'String not found' });

  return res.status(204).send();
};
