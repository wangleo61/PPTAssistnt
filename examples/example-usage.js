const PPTAssistant = require('../src/index');

/**
 * Example usage of PPT Assistant
 */
async function runExamples() {
    const assistant = new PPTAssistant();

    console.log('🎯 PPT Assistant Examples\n');

    // Example 1: Business Proposal
    console.log('Example 1: Business Proposal');
    try {
        const filePath1 = await assistant.generatePPT(
            "Create a business proposal presentation for implementing a new customer relationship management system. The presentation should target executive leadership and focus on ROI, implementation timeline, and expected benefits.",
            { template: 'business' }
        );
        console.log(`✅ Generated: ${filePath1}\n`);
    } catch (error) {
        console.error(`❌ Error: ${error.message}\n`);
    }

    // Example 2: Technical Presentation
    console.log('Example 2: Technical Presentation');
    try {
        const filePath2 = await assistant.generatePPT(
            "Develop a technical presentation about microservices architecture migration for our development team. Include current challenges, proposed architecture, implementation phases, and expected performance improvements.",
            { slides: 12 }
        );
        console.log(`✅ Generated: ${filePath2}\n`);
    } catch (error) {
        console.error(`❌ Error: ${error.message}\n`);
    }

    // Example 3: Startup Pitch
    console.log('Example 3: Startup Pitch');
    try {
        const filePath3 = await assistant.generatePPT(
            "Create an investor pitch deck for a fintech startup focused on mobile payment solutions for small businesses. Emphasize market opportunity, competitive advantage, and funding requirements.",
            { template: 'startup' }
        );
        console.log(`✅ Generated: ${filePath3}\n`);
    } catch (error) {
        console.error(`❌ Error: ${error.message}\n`);
    }

    // Example 4: Marketing Campaign
    console.log('Example 4: Marketing Campaign');
    try {
        const filePath4 = await assistant.generatePPT(
            "Design a marketing presentation for launching our new sustainable fashion brand targeting millennial consumers. Focus on brand values, product differentiation, and go-to-market strategy.",
            { template: 'marketing' }
        );
        console.log(`✅ Generated: ${filePath4}\n`);
    } catch (error) {
        console.error(`❌ Error: ${error.message}\n`);
    }

    // List available templates
    console.log('📋 Available Templates:');
    const templates = assistant.listTemplates();
    templates.forEach(template => {
        console.log(`  • ${template.name} (${template.id}): ${template.description}`);
    });
}

// Run examples if called directly
if (require.main === module) {
    runExamples().catch(console.error);
}

module.exports = { runExamples };