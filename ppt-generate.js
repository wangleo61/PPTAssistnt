#!/usr/bin/env node

/**
 * PPT Generate Skill Entry Point
 * This file serves as the skill entry point for Claude Code
 */

const PPTAssistant = require('./src/index');
const path = require('path');

async function main() {
    try {
        // Get arguments from command line
        const args = process.argv.slice(2);
        let requirements = '';
        let options = {};

        // Parse arguments
        for (let i = 0; i < args.length; i++) {
            const arg = args[i];

            if (arg.startsWith('--template=')) {
                options.template = arg.split('=')[1];
            } else if (arg.startsWith('--slides=')) {
                options.slides = parseInt(arg.split('=')[1]);
            } else if (arg.startsWith('--theme=')) {
                options.theme = arg.split('=')[1];
            } else if (!arg.startsWith('--')) {
                // This is the requirements text
                requirements += (requirements ? ' ' : '') + arg;
            }
        }

        // If no requirements provided, show usage
        if (!requirements.trim()) {
            console.log(`
🎯 PPT Assistant - AI-Powered Presentation Generator

Usage:
  /ppt-generate "your requirements here" [options]

Options:
  --template=<id>    Specify template (business, technical, marketing, educational, startup)
  --slides=<number>  Specify number of slides
  --theme=<name>     Specify theme (professional, modern, corporate, creative)

Examples:
  /ppt-generate "Create a business proposal for AI implementation"
  /ppt-generate "Technical presentation about microservices" --template=technical --slides=15
  /ppt-generate "Startup pitch deck for fintech company" --template=startup

Available Templates:
            `);

            const assistant = new PPTAssistant();
            const templates = assistant.listTemplates();
            templates.forEach(template => {
                console.log(`  • ${template.name} (${template.id}): ${template.description}`);
            });

            return;
        }

        console.log('🚀 PPT Assistant Starting...\n');
        console.log(`📝 Requirements: ${requirements}`);

        if (options.template) {
            console.log(`🎨 Template: ${options.template}`);
        }
        if (options.slides) {
            console.log(`📄 Slides: ${options.slides}`);
        }
        if (options.theme) {
            console.log(`🎭 Theme: ${options.theme}`);
        }

        console.log(''); // Empty line

        // Create PPT Assistant instance
        const assistant = new PPTAssistant();

        // Generate presentation
        const filePath = await assistant.generatePPT(requirements, options);

        // Success message
        console.log(`\n🎉 Success! Presentation generated:`);
        console.log(`📁 File: ${path.basename(filePath)}`);
        console.log(`📍 Location: ${filePath}`);

        // Additional info
        console.log(`\n💡 Tips:`);
        console.log(`   • Open the file in PowerPoint or LibreOffice Impress`);
        console.log(`   • Review and customize the content as needed`);
        console.log(`   • Add your own images and branding`);
        console.log(`   • Practice your presentation delivery`);

    } catch (error) {
        console.error('\n❌ Error generating presentation:');
        console.error(`   ${error.message}`);

        if (error.stack && process.env.DEBUG) {
            console.error('\n🔍 Debug information:');
            console.error(error.stack);
        }

        console.error('\n💡 Troubleshooting:');
        console.error('   • Check your requirements are clear and specific');
        console.error('   • Try a different template if the current one doesn\'t fit');
        console.error('   • Ensure you have write permissions to the output directory');

        process.exit(1);
    }
}

// Run the skill
if (require.main === module) {
    main();
}

module.exports = { main };