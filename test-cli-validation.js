// Test script for CLI AI type validation

const { validateAIType } = require('./cli/init');

// All 21 valid AI types from cli/init.js
const validAI_types = [
  'claude', 'cursor', 'windsurf', 'antigravity', 'copilot',
  'roocode', 'kiro', 'codex', 'qoder', 'gemini',
  'trae', 'opencode', 'continue', 'codebuddy', 'droid',
  'kilocode', 'warp', 'augment', 'codewhale', 'universal', 'all'
];

let passed = 0;
let failed = 0;

function test(name, fn) {
  try {
    fn();
    passed++;
    console.log(`  PASS: ${name}`);
  } catch (e) {
    failed++;
    console.log(`  FAIL: ${name} — ${e.message}`);
  }
}

function assertEqual(actual, expected, msg) {
  if (actual !== expected) {
    throw new Error(`${msg || ''} expected "${expected}", got "${actual}"`);
  }
}

// Test 1: All 21 valid AI types pass validation
console.log('Testing all 21 valid AI types...');
validAI_types.forEach(type => {
  test(`validateAIType('${type}') should pass`, () => {
    const result = validateAIType(type);
    assertEqual(result, type, `Expected ${type}, got ${result}`);
  });
});

// Test 2: Case insensitivity - uppercase
console.log('\nTesting case insensitivity...');
test('validateAIType("CLAUDE") should normalize to "claude"', () => {
  const result = validateAIType('CLAUDE');
  assertEqual(result, 'claude', `Expected "claude", got "${result}"`);
});

test('validateAIType("cursor") should normalize to "cursor"', () => {
  const result = validateAIType('CURSOR');
  assertEqual(result, 'cursor', `Expected "cursor", got "${result}"`);
});

test('validateAIType("OPencode") should normalize to "opencode"', () => {
  const result = validateAIType('OPencode');
  assertEqual(result, 'opencode', `Expected "opencode", got "${result}"`);
});

// Test 3: Invalid type rejection
console.log('\nTesting invalid type rejection...');
test('validateAIType("zcode") should throw error', () => {
  try {
    validateAIType('zcode');
    throw new Error('Should have thrown');
  } catch (e) {
    if (!e.message.includes('Invalid AI type: zcode')) {
      throw new Error(`Unexpected error message: ${e.message}`);
    }
  }
});

test('validateAIType("invalid") should throw error', () => {
  try {
    validateAIType('invalid');
    throw new Error('Should have thrown');
  } catch (e) {
    if (!e.message.includes('Invalid AI type: invalid')) {
      throw new Error(`Unexpected error message: ${e.message}`);
    }
  }
});

// Test 4: 'all' is valid
console.log('\nTesting "all" type...');
test('validateAIType("all") should pass', () => {
  const result = validateAIType('all');
  assertEqual(result, 'all', `Expected "all", got "${result}"`);
});

test('validateAIType("ALL") should normalize to "all"', () => {
  const result = validateAIType('ALL');
  assertEqual(result, 'all', `Expected "all", got "${result}"`);
});

console.log(`\n${passed} passed, ${failed} failed`);
process.exit(failed > 0 ? 1 : 0);
