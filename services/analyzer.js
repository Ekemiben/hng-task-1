const crypto = require('crypto');

function sha256(input) {
  return crypto.createHash('sha256').update(input, 'utf8').digest('hex');
}

function analyze(value) {
  // properties required:
  // length, is_palindrome (case-insensitive), unique_characters, word_count,
  // sha256_hash, character_frequency_map
  const length = [...value].length; // counts codepoints in JS-safe way
  // is_palindrome: remove whitespace and compare lowercased chars; keep punctuation (spec not explicit).
  const normalizedForPalindrome = value.replace(/\s+/g, '').toLowerCase();
  const reversed = [...normalizedForPalindrome].reverse().join('');
  const is_palindrome = normalizedForPalindrome === reversed;

  // character frequency map (counts each character in the raw string, case-sensitive)
  const frequency = {};
  for (const ch of value) {
    frequency[ch] = (frequency[ch] || 0) + 1;
  }

  // unique characters (count keys of frequency)
  const unique_characters = Object.keys(frequency).length;

  // word count: split by whitespace, filter out empty strings
  const word_count = value.trim().length === 0 ? 0 : value.trim().split(/\s+/).length;

  const sha = sha256(value);

  return {
    length,
    is_palindrome,
    unique_characters,
    word_count,
    sha256_hash: sha,
    character_frequency_map: frequency
  };
}

module.exports = { analyze };
