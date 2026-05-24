#!/usr/bin/env node

const readline = require('readline');
const path = require('path');
const fs = require('fs');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

const ROOT_DIR = path.join(__dirname, '..');
const CWD = process.cwd();
const WORKSPACE_NAME = path.basename(CWD);

/**
 * Recursively copies a directory from src to dest.
 */
function copyRecursiveSync(src, dest) {
  const exists = fs.existsSync(src);
  const stats = exists && fs.statSync(src);
  const isDirectory = exists && stats.isDirectory();
  if (isDirectory) {
    if (!fs.existsSync(dest)) {
      fs.mkdirSync(dest, { recursive: true });
    }
    fs.readdirSync(src).forEach((childItemName) => {
      copyRecursiveSync(path.join(src, childItemName), path.join(dest, childItemName));
    });
  } else {
    fs.copyFileSync(src, dest);
  }
}

console.log(`
=========================================
 🚀 Tasky AI Installation (AGY) 🚀  
=========================================
`);

rl.question(`Do you confirm tasky-ai installation in workspace ${WORKSPACE_NAME}? (y/n): `, (answer) => {
  if (answer.trim().toLowerCase() !== 'y') {
    console.log('\n❌ Installation aborted.');
    rl.close();
    return;
  }

  try {
    const targetBaseDir = path.join(CWD, '.agents');
    const skillsDestDir = path.join(targetBaseDir, 'skills');
    const agentsDestDir = path.join(targetBaseDir, 'agents');

    const taskyAgents = [
      'tasky-analysis-agent.md',
      'tasky-execution-agent.md',
      'tasky-ideation-agent.md',
      'tasky-review-agent.md'
    ];
    const taskySkills = [
      'tasky-analyse',
      'tasky-auto-implement',
      'tasky-implement',
      'tasky-review',
      'tasky-synthesize'
    ];

    // 1. Create directories
    if (!fs.existsSync(skillsDestDir)) {
      fs.mkdirSync(skillsDestDir, { recursive: true });
    }
    if (!fs.existsSync(agentsDestDir)) {
      fs.mkdirSync(agentsDestDir, { recursive: true });
    }

    // 2. Install Skills
    for (const skill of taskySkills) {
      const srcDir = path.join(ROOT_DIR, 'skills', skill);
      const destDir = path.join(skillsDestDir, skill);
      if (fs.existsSync(srcDir)) {
        copyRecursiveSync(srcDir, destDir);
      }
    }

    // 3. Install Agents
    const agentsSrcDir = path.join(ROOT_DIR, '.agents', 'agents');
    taskyAgents.forEach(agent => {
      const srcFile = path.join(agentsSrcDir, agent);
      const destFile = path.join(agentsDestDir, agent);
      if (fs.existsSync(srcFile)) {
        fs.copyFileSync(srcFile, destFile);
      }
    });

    console.log(`\n✅ Successfully installed Tasky AI to ${targetBaseDir}`);
    console.log('🚀 Tasky AI is now fully equipped for this project!');

  } catch (err) {
    console.error('\n❌ An error occurred during installation:', err.message);
  } finally {
    rl.close();
  }
});
