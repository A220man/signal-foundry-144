#!/usr/bin/env node
// cli/init.js - Handle the `uipro init` command

const validAI_types = [
  'claude', 'cursor', 'windsurf', 'antigravity', 'copilot',
  'roocode', 'kiro', 'codex', 'qoder', 'gemini',
  'trae', 'opencode', 'continue', 'codebuddy', 'droid',
  'kilocode', 'warp', 'augment', 'codewhale', 'universal', 'all'
];

const aiTypeMap = {
  claude: 'Claude',
  cursor: 'Cursor',
  windsurf: 'Windsurf',
  antigravity: 'Antigravity',
  copilot: 'Copilot',
  roocode: 'Roocode',
  kiro: 'Kiro',
  codex: 'Codex',
  qoder: 'Qoder',
  gemini: 'Gemini',
  trae: 'Trae',
  opencode: 'Opencode',
  continue: 'Continue',
  codebuddy: 'CodeBuddy',
  droid: 'Droid',
  kilocode: 'KiloCode',
  warp: 'Warp',
  augment: 'Augment',
  codewhale: 'CodeWhale',
  universal: 'Universal',
  all: 'All'
};

function validateAIType(type) {
  const lower = type.toLowerCase();
  if (validAI_types.includes(lower)) {
    return lower;
  }
  const validList = validAI_types.join(', ');
  throw new Error(`Invalid AI type: ${type}\nValid types: ${validList}`);
}

function handleInit(options) {
  try {
    const aiType = validateAIType(options.ai || 'claude');
    const isGlobal = options.global || false;

    console.log(`Initializing UI/UX Pro Max with ${aiTypeMap[aiType]}...`);

    if (isGlobal) {
      console.log('Global installation mode enabled');
      console.log('Global installation complete');
    } else {
      console.log('Local installation mode');
      console.log('Local initialization complete');
    }
  } catch (error) {
    console.error(error.message);
    process.exit(1);
  }
}

module.exports = { handleInit, validateAIType };
