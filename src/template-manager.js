const fs = require('fs-extra');
const path = require('path');
const yaml = require('yaml');

/**
 * Template Manager
 * Manages presentation templates and theme configurations
 */
class TemplateManager {
    constructor() {
        this.templatesDir = path.join(process.cwd(), 'templates');
        this.templates = this.loadTemplates();
    }

    /**
     * Load all available templates
     */
    loadTemplates() {
        const defaultTemplates = {
            business: {
                id: 'business',
                name: 'Business Professional',
                description: 'Professional business presentations, proposals, and reports',
                theme: 'professional',
                structure: [
                    'Title & Overview',
                    'Executive Summary',
                    'Current Situation',
                    'Proposed Solution',
                    'Benefits & ROI',
                    'Implementation Plan',
                    'Next Steps'
                ],
                colors: {
                    primary: '#2E86AB',
                    secondary: '#A23B72',
                    accent: '#F18F01',
                    background: '#FFFFFF',
                    text: '#333333'
                },
                fonts: {
                    heading: 'Arial',
                    body: 'Arial'
                },
                suitableFor: ['proposal', 'report', 'strategy', 'corporate']
            },

            technical: {
                id: 'technical',
                name: 'Technical Documentation',
                description: 'Technical presentations, product demos, and specifications',
                theme: 'modern',
                structure: [
                    'Title & Agenda',
                    'Problem Statement',
                    'Technical Approach',
                    'Architecture Overview',
                    'Implementation Details',
                    'Demo/Examples',
                    'Q&A'
                ],
                colors: {
                    primary: '#6C5CE7',
                    secondary: '#00B894',
                    accent: '#FDCB6E',
                    background: '#F8F9FA',
                    text: '#2D3436'
                },
                fonts: {
                    heading: 'Consolas',
                    body: 'Arial'
                },
                suitableFor: ['technical', 'demo', 'specification', 'tutorial']
            },

            marketing: {
                id: 'marketing',
                name: 'Marketing Campaign',
                description: 'Marketing presentations, product launches, and brand materials',
                theme: 'creative',
                structure: [
                    'Title & Hook',
                    'Market Opportunity',
                    'Product Overview',
                    'Value Proposition',
                    'Target Audience',
                    'Go-to-Market Strategy',
                    'Success Metrics'
                ],
                colors: {
                    primary: '#D63031',
                    secondary: '#74B9FF',
                    accent: '#00B894',
                    background: '#FFEAA7',
                    text: '#2D3436'
                },
                fonts: {
                    heading: 'Impact',
                    body: 'Arial'
                },
                suitableFor: ['marketing', 'launch', 'campaign', 'brand']
            },

            educational: {
                id: 'educational',
                name: 'Educational Training',
                description: 'Training materials, workshops, and educational content',
                theme: 'corporate',
                structure: [
                    'Title & Learning Objectives',
                    'Introduction',
                    'Core Concepts',
                    'Practical Examples',
                    'Hands-on Exercise',
                    'Summary',
                    'Resources & Next Steps'
                ],
                colors: {
                    primary: '#1F4E79',
                    secondary: '#70AD47',
                    accent: '#FFC000',
                    background: '#FFFFFF',
                    text: '#404040'
                },
                fonts: {
                    heading: 'Calibri',
                    body: 'Calibri'
                },
                suitableFor: ['training', 'workshop', 'educational', 'tutorial']
            },

            startup: {
                id: 'startup',
                name: 'Startup Pitch Deck',
                description: 'Investor pitches, startup presentations, and funding proposals',
                theme: 'modern',
                structure: [
                    'Company Overview',
                    'Problem & Market Size',
                    'Solution',
                    'Business Model',
                    'Traction & Metrics',
                    'Team',
                    'Funding Ask & Use of Funds',
                    'Appendix'
                ],
                colors: {
                    primary: '#6C5CE7',
                    secondary: '#00B894',
                    accent: '#FDCB6E',
                    background: '#F8F9FA',
                    text: '#2D3436'
                },
                fonts: {
                    heading: 'Montserrat',
                    body: 'Open Sans'
                },
                suitableFor: ['pitch', 'startup', 'investor', 'funding']
            }
        };

        // Try to load custom templates from filesystem
        try {
            const customTemplatesPath = path.join(this.templatesDir, 'custom-templates.yaml');
            if (fs.existsSync(customTemplatesPath)) {
                const customTemplatesContent = fs.readFileSync(customTemplatesPath, 'utf8');
                const customTemplates = yaml.parse(customTemplatesContent);
                return { ...defaultTemplates, ...customTemplates };
            }
        } catch (error) {
            console.warn('Could not load custom templates:', error.message);
        }

        return defaultTemplates;
    }

    /**
     * Select appropriate template based on analysis
     * @param {Object} analysis - Requirement analysis result
     * @param {string} preferredTemplate - Optional preferred template ID
     * @returns {Object} - Selected template
     */
    async selectTemplate(analysis, preferredTemplate = null) {
        // Use preferred template if specified and exists
        if (preferredTemplate && this.templates[preferredTemplate]) {
            return this.templates[preferredTemplate];
        }

        // Auto-select based on presentation type
        const presentationType = analysis.presentationType;

        if (this.templates[presentationType]) {
            return this.templates[presentationType];
        }

        // Fallback to scoring system
        return this.scoreAndSelectTemplate(analysis);
    }

    /**
     * Score templates and select the best match
     */
    scoreAndSelectTemplate(analysis) {
        let bestScore = 0;
        let bestTemplate = this.templates.business; // default fallback

        for (const template of Object.values(this.templates)) {
            const score = this.calculateTemplateScore(template, analysis);
            if (score > bestScore) {
                bestScore = score;
                bestTemplate = template;
            }
        }

        return bestTemplate;
    }

    /**
     * Calculate template compatibility score
     */
    calculateTemplateScore(template, analysis) {
        let score = 0;

        // Check if presentation type matches template suitability
        if (template.suitableFor.includes(analysis.presentationType)) {
            score += 50;
        }

        // Check keyword matches
        const templateKeywords = template.suitableFor.join(' ').toLowerCase();
        const analysisKeywords = analysis.keyTopics.join(' ').toLowerCase();

        for (const topic of analysis.keyTopics) {
            if (templateKeywords.includes(topic.toLowerCase())) {
                score += 10;
            }
        }

        // Audience type bonus
        if (analysis.audienceType === 'executives' && template.id === 'business') {
            score += 20;
        }
        if (analysis.audienceType === 'technical' && template.id === 'technical') {
            score += 20;
        }
        if (analysis.audienceType === 'investors' && template.id === 'startup') {
            score += 30;
        }

        // Tone compatibility
        if (analysis.tone === 'formal' && ['business', 'corporate'].includes(template.theme)) {
            score += 15;
        }
        if (analysis.tone === 'creative' && template.theme === 'creative') {
            score += 15;
        }

        return score;
    }

    /**
     * Get template by ID
     * @param {string} templateId - Template identifier
     * @returns {Object|null} - Template object or null if not found
     */
    getTemplate(templateId) {
        return this.templates[templateId] || null;
    }

    /**
     * List all available templates
     * @returns {Array} - Array of template information
     */
    listTemplates() {
        return Object.values(this.templates).map(template => ({
            id: template.id,
            name: template.name,
            description: template.description,
            theme: template.theme,
            suitableFor: template.suitableFor
        }));
    }

    /**
     * Create custom template
     * @param {Object} templateConfig - Template configuration
     * @returns {string} - Template ID
     */
    async createCustomTemplate(templateConfig) {
        const templateId = `custom_${Date.now()}`;

        const template = {
            id: templateId,
            ...templateConfig,
            createdAt: new Date().toISOString()
        };

        // Add to in-memory templates
        this.templates[templateId] = template;

        // Save to filesystem
        await this.saveCustomTemplates();

        return templateId;
    }

    /**
     * Save custom templates to filesystem
     */
    async saveCustomTemplates() {
        try {
            await fs.ensureDir(this.templatesDir);

            // Filter custom templates (those with custom_ prefix or createdAt field)
            const customTemplates = {};
            for (const [id, template] of Object.entries(this.templates)) {
                if (id.startsWith('custom_') || template.createdAt) {
                    customTemplates[id] = template;
                }
            }

            const yamlContent = yaml.stringify(customTemplates, {
                indent: 2,
                lineWidth: 100
            });

            const customTemplatesPath = path.join(this.templatesDir, 'custom-templates.yaml');
            await fs.writeFile(customTemplatesPath, yamlContent, 'utf8');

        } catch (error) {
            console.error('Failed to save custom templates:', error);
        }
    }

    /**
     * Delete custom template
     * @param {string} templateId - Template ID to delete
     * @returns {boolean} - Success status
     */
    async deleteCustomTemplate(templateId) {
        if (!templateId.startsWith('custom_') && !this.templates[templateId]?.createdAt) {
            throw new Error('Cannot delete built-in templates');
        }

        if (!this.templates[templateId]) {
            return false;
        }

        delete this.templates[templateId];
        await this.saveCustomTemplates();
        return true;
    }

    /**
     * Get template suggestions based on keywords
     * @param {Array} keywords - Array of keywords
     * @returns {Array} - Suggested templates sorted by relevance
     */
    getTemplateSuggestions(keywords) {
        const suggestions = [];

        for (const template of Object.values(this.templates)) {
            let relevanceScore = 0;

            for (const keyword of keywords) {
                const keywordLower = keyword.toLowerCase();

                // Check in suitableFor array
                if (template.suitableFor.some(suitable => suitable.includes(keywordLower))) {
                    relevanceScore += 3;
                }

                // Check in name and description
                if (template.name.toLowerCase().includes(keywordLower)) {
                    relevanceScore += 2;
                }
                if (template.description.toLowerCase().includes(keywordLower)) {
                    relevanceScore += 1;
                }
            }

            if (relevanceScore > 0) {
                suggestions.push({
                    template,
                    score: relevanceScore
                });
            }
        }

        // Sort by relevance score (descending)
        suggestions.sort((a, b) => b.score - a.score);

        return suggestions.map(s => s.template);
    }
}

module.exports = TemplateManager;