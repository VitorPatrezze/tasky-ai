#!/usr/bin/env node

const readline = require('readline');
const path = require('path');
const fs = require('fs');
const os = require('os');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

const ROOT_DIR = path.join(__dirname, '..');

console.log(`
=========================================
 🚀 Welcome to Tasky AI Installation 🚀  
=========================================

  1) Gemini
  2) Cursor
  3) Claude Code
  4) Codex
`);

rl.question('Select an option (1-4): ', (toolAnswer) => {
  const toolOption = toolAnswer.trim();

  if (!['1', '2', '3', '4'].includes(toolOption)) {
    console.log('\n❌ Invalid option. Installation aborted.');
    rl.close();
    return;
  }

  console.log(`
  Where should Tasky be installed?
  1) Globally (Available across all projects)
  2) Workspace (Only in the current directory)
  `);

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

  rl.question('Select installation scope (1-2): ', (scopeAnswer) => {
    const scopeOption = scopeAnswer.trim();

    if (!['1', '2'].includes(scopeOption)) {
      console.log('\n❌ Invalid option. Installation aborted.');
      rl.close();
      return;
    }

    try {
      let toolDir;
      let toolName;
      if (toolOption === '1') { toolDir = '.gemini'; toolName = 'Gemini'; }
      else if (toolOption === '2') { toolDir = '.cursor'; toolName = 'Cursor'; }
      else if (toolOption === '3') { toolDir = '.claude'; toolName = 'Claude Code'; }
      else if (toolOption === '4') { toolDir = '.codex'; toolName = 'Codex'; }

      const targetDir = scopeOption === '1'
        ? path.join(os.homedir(), toolDir, 'skills')
        : path.join(process.cwd(), toolDir, 'skills');

      const taskyAgents = ['tasky-execution-agent.md', 'tasky-ideation-agent.md', 'tasky-review-agent.md'];
      const taskySkills = ['tasky-auto-implement', 'tasky-implement', 'tasky-review', 'tasky-synthesize'];
      
      const agentsDestDir = path.join(process.cwd(), '.ai', 'agents');
      const skillsDestDir = path.join(process.cwd(), '.ai', 'skills');

      // 1. Install Tool-Specific Skills (Discovery Layer)
      if (!fs.existsSync(targetDir)) {
        fs.mkdirSync(targetDir, { recursive: true });
      }

      for (const skill of taskySkills) {
        const srcDir = path.join(ROOT_DIR, 'skills', skill);
        const destDir = path.join(targetDir, skill);
        if (fs.existsSync(srcDir)) {
          copyRecursiveSync(srcDir, destDir);
        }
      }

      console.log(`\n✅ Successfully installed ${toolName} skills to ${targetDir}`);

      // 2. Install Specific Tasky Agents
      if (!fs.existsSync(agentsDestDir)) {
        fs.mkdirSync(agentsDestDir, { recursive: true });
      }
      taskyAgents.forEach(agent => {
        const srcFile = path.join(ROOT_DIR, '.ai', 'agents', agent);
        const destFile = path.join(agentsDestDir, agent);
        if (fs.existsSync(srcFile)) {
          fs.copyFileSync(srcFile, destFile);
        }
      });

      // 3. Install Specific Tasky Skills
      if (!fs.existsSync(skillsDestDir)) {
        fs.mkdirSync(skillsDestDir, { recursive: true });
      }
      taskySkills.forEach(skill => {
        const srcDir = path.join(ROOT_DIR, 'skills', skill);
        const destDir = path.join(skillsDestDir, skill);
        if (fs.existsSync(srcDir)) {
          copyRecursiveSync(srcDir, destDir);
        }
      });

      console.log(`✅ Successfully installed Tasky agents and skills to ${path.join(process.cwd(), '.ai')}`);

      console.log('\n🚀 Tasky AI is now fully equipped for this project!');
      console.log('You can now use the installed skills (e.g., tasky-synthesize, tasky-implement) through your preferred AI tool.');

    } catch (err) {
      console.error('\n❌ An error occurred during installation:', err.message);
    } finally {
      rl.close();
    }
  });
});
