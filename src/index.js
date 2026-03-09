const PPTGenerator = require('./ppt-generator');
const RequirementAnalyzer = require('./requirement-analyzer');
const TemplateManager = require('./template-manager');

/**
 * Main PPT Assistant Agent
 * Orchestrates the PPT generation process
 */
class PPTAssistant {
    constructor() {
        this.generator = new PPTGenerator();
        this.analyzer = new RequirementAnalyzer();
        this.templateManager = new TemplateManager();
    }

    /**
     * Generate PPT based on user requirements
     * @param {string} requirements - User's requirements for the presentation
     * @param {Object} options - Additional options (template, slides, etc.)
     * @returns {Promise<string>} - Path to generated PPT file
     */
    async generatePPT(requirements, options = {}) {
        try {
            console.log('🎯 Analyzing requirements...');
            const analysis = await this.analyzer.analyze(requirements);

            console.log('📋 Selecting template...');
            const template = await this.templateManager.selectTemplate(analysis, options.template);

            console.log('✨ Generating content...');
            const content = await this.analyzer.generateContent(analysis, template);

            console.log('🎨 Creating presentation...');
            const filePath = await this.generator.create(content, template, options);

            console.log(`✅ Presentation generated: ${filePath}`);
            return filePath;
        } catch (error) {
            console.error('❌ Error generating PPT:', error);
            throw error;
        }
    }

    /**
     * List available templates
     * @returns {Array} - Available template information
     */
    listTemplates() {
        return this.templateManager.listTemplates();
    }

    /**
     * Get template information
     * @param {string} templateId - Template identifier
     * @returns {Object} - Template details
     */
    getTemplateInfo(templateId) {
        return this.templateManager.getTemplate(templateId);
    }
}

module.exports = PPTAssistant;

// CLI interface when run directly
if (require.main === module) {
    const assistant = new PPTAssistant();

    const args = process.argv.slice(2);
    const command = args[0];

    switch (command) {
        case 'generate':
            const requirements = args[1];
            if (!requirements) {
                console.log('Usage: node src/index.js generate "your requirements here"');
                process.exit(1);
            }
            assistant.generatePPT(requirements)
                .then(filePath => {
                    console.log(`Presentation saved to: ${filePath}`);
                })
                .catch(error => {
                    console.error('Generation failed:', error.message);
                    process.exit(1);
                });
            break;

        case 'templates':
            console.log('Available templates:');
            assistant.listTemplates().forEach(template => {
                console.log(`- ${template.id}: ${template.name} (${template.description})`);
            });
            break;

        default:
            console.log('PPT Assistant Agent');
            console.log('Commands:');
            console.log('  generate "requirements" - Generate a presentation');
            console.log('  templates - List available templates');
    }
}