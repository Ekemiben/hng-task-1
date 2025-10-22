// very small heuristic parser for the example NL queries
// returns { success: boolean, parsed: {...}, error?: string }

function parse(query) {
  if (!query || typeof query !== 'string') return { success: false, error: 'query must be a string' };
  const q = query.toLowerCase().trim();

  const parsed = {};

  // "single word" or "single-word" -> word_count = 1
  if (q.includes('single word') || q.includes('single-word')) {
    parsed.word_count = 1;
  }

  // palindromic / palindrome
  if (q.includes('palindrom') || q.includes('is palindrome') || q.includes('palindrome')) {
    parsed.is_palindrome = true;
  }

  // "strings longer than 10 characters" / "longer than N"
  const longerMatch = q.match(/longer than (\d+)/);
  if (longerMatch) {
    const n = parseInt(longerMatch[1], 10);
    if (!Number.isNaN(n)) parsed.min_length = n + 1;
  }

  // "strings shorter than N"
  const shorterMatch = q.match(/(shorter|less than) (\d+)/);
  if (shorterMatch) {
    const n = parseInt(shorterMatch[2], 10);
    if (!Number.isNaN(n)) parsed.max_length = n - 1 >= 0 ? n - 1 : 0;
  }

  // contains letter / containing the letter z / containing the first vowel
  const containsMatch = q.match(/contain(?:ing|s)? (?:the )?letter (\w)/);
  if (containsMatch) {
    parsed.contains_character = containsMatch[1];
  }

  // "contain the first vowel" heuristics: pick 'a' as "first vowel"
  if (q.includes('first vowel')) {
    parsed.contains_character = 'a';
  }

  // "strings containing the letter z"
  const zMatch = q.match(/letter z/);
  if (zMatch) parsed.contains_character = 'z';

  // if nothing parsed -> fail
  if (Object.keys(parsed).length === 0) {
    return { success: false, error: 'No filters detected in natural language query' };
  }

  return { success: true, parsed };
}

module.exports = { parse };
