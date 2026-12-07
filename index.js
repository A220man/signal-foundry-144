#!/usr/bin/env node
// uipro CLI - AI skill that provides design intelligence for building professional UI/UX across multiple platforms

const { program } = require('commander');
const initHandler = require('./cli/init').handleInit;

program
  .name('uipro')
  .description('AI skill that provides design intelligence for building professional UI/UX across multiple platforms')
  .version('2.15.0');

// Initialize command
program
  .command('init [action]')
  .description('Initialize a new UI/UX project with specified AI platform')
  .option('--ai <type>', 'AI platform type (claude, cursor, windsurf, antigravity, copilot, roocode, kiro, codex, qoder, gemini, trae, opencode, continue, codebuddy, droid, kilocode, warp, augment, codewhale, universal, all)')
  .option('--global', 'Install globally')
  .action((action, options) => {
    if (action === 'init' || !action) {
      initHandler(options);
    } else {
      console.error(`Unknown action: ${action}`);
      process.exit(1);
    }
  });

program.parse();
