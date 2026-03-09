/**
 * Requirement Analyzer
 * Analyzes user requirements and generates structured content for presentations
 */
class RequirementAnalyzer {
    constructor() {
        this.presentationTypes = {
            business: ['proposal', 'report', 'strategy', 'financial', 'corporate'],
            technical: ['product', 'demo', 'specification', 'tutorial', 'documentation'],
            marketing: ['launch', 'campaign', 'brand', 'promotion', 'advertising'],
            educational: ['training', 'workshop', 'course', 'tutorial', 'academic'],
            startup: ['pitch', 'investor', 'funding', 'company', 'overview']
        };

        this.audienceTypes = {
            executives: ['CEO', 'executive', 'board', 'management', 'leadership'],
            technical: ['developer', 'engineer', 'technical', 'IT', 'architect'],
            clients: ['customer', 'client', 'prospect', 'buyer', 'user'],
            investors: ['investor', 'VC', 'funding', 'angel', 'stakeholder'],
            general: ['team', 'staff', 'employee', 'public', 'audience']
        };
    }

    /**
     * Analyze user requirements
     * @param {string} requirements - Raw user requirements
     * @returns {Object} - Structured analysis
     */
    async analyze(requirements) {
        const analysis = {
            originalRequirements: requirements,
            presentationType: this.detectPresentationType(requirements),
            audienceType: this.detectAudienceType(requirements),
            keyTopics: this.extractKeyTopics(requirements),
            suggestedStructure: null,
            estimatedSlides: 0,
            tone: this.detectTone(requirements),
            callToAction: this.extractCallToAction(requirements)
        };

        // Generate suggested structure based on analysis
        analysis.suggestedStructure = this.generateStructure(analysis);
        analysis.estimatedSlides = this.estimateSlideCount(analysis);

        return analysis;
    }

    /**
     * Detect presentation type from requirements
     */
    detectPresentationType(requirements) {
        const text = requirements.toLowerCase();

        for (const [type, keywords] of Object.entries(this.presentationTypes)) {
            if (keywords.some(keyword => text.includes(keyword))) {
                return type;
            }
        }

        return 'business'; // default
    }

    /**
     * Detect target audience from requirements
     */
    detectAudienceType(requirements) {
        const text = requirements.toLowerCase();

        for (const [audience, keywords] of Object.entries(this.audienceTypes)) {
            if (keywords.some(keyword => text.includes(keyword))) {
                return audience;
            }
        }

        return 'general'; // default
    }

    /**
     * Extract key topics from requirements
     */
    extractKeyTopics(requirements) {
        // Simple keyword extraction - in a real implementation,
        // this could use NLP or AI to better understand topics
        const words = requirements.toLowerCase()
            .replace(/[^\w\s]/g, ' ')
            .split(/\s+/)
            .filter(word => word.length > 3);

        // Remove common words
        const stopWords = ['this', 'that', 'with', 'from', 'they', 'been', 'have', 'will', 'would', 'could', 'should'];
        const topics = words.filter(word => !stopWords.includes(word));

        // Return unique topics, limited to most relevant
        return [...new Set(topics)].slice(0, 8);
    }

    /**
     * Detect tone of presentation
     */
    detectTone(requirements) {
        const text = requirements.toLowerCase();

        if (text.includes('formal') || text.includes('professional') || text.includes('corporate')) {
            return 'formal';
        }
        if (text.includes('casual') || text.includes('friendly') || text.includes('relaxed')) {
            return 'casual';
        }
        if (text.includes('exciting') || text.includes('dynamic') || text.includes('energetic')) {
            return 'energetic';
        }

        return 'professional'; // default
    }

    /**
     * Extract call to action
     */
    extractCallToAction(requirements) {
        const text = requirements.toLowerCase();

        const actionKeywords = {
            'buy': 'Purchase decision',
            'invest': 'Investment decision',
            'approve': 'Approval request',
            'implement': 'Implementation approval',
            'adopt': 'Adoption decision',
            'support': 'Support request',
            'sign': 'Agreement signing',
            'fund': 'Funding request'
        };

        for (const [keyword, action] of Object.entries(actionKeywords)) {
            if (text.includes(keyword)) {
                return action;
            }
        }

        return 'Engagement and discussion';
    }

    /**
     * Generate suggested presentation structure
     */
    generateStructure(analysis) {
        const baseStructures = {
            business: [
                'Title & Overview',
                'Executive Summary',
                'Current Situation',
                'Proposed Solution',
                'Benefits & ROI',
                'Implementation Plan',
                'Next Steps'
            ],
            technical: [
                'Title & Agenda',
                'Problem Statement',
                'Technical Approach',
                'Architecture Overview',
                'Implementation Details',
                'Demo/Examples',
                'Q&A'
            ],
            marketing: [
                'Title & Hook',
                'Market Opportunity',
                'Product Overview',
                'Value Proposition',
                'Target Audience',
                'Go-to-Market Strategy',
                'Success Metrics'
            ],
            educational: [
                'Title & Learning Objectives',
                'Introduction',
                'Core Concepts',
                'Practical Examples',
                'Hands-on Exercise',
                'Summary',
                'Resources & Next Steps'
            ],
            startup: [
                'Company Overview',
                'Problem & Market Size',
                'Solution',
                'Business Model',
                'Traction & Metrics',
                'Team',
                'Funding Ask & Use of Funds'
            ]
        };

        return baseStructures[analysis.presentationType] || baseStructures.business;
    }

    /**
     * Estimate slide count based on analysis
     */
    estimateSlideCount(analysis) {
        const baseCount = analysis.suggestedStructure.length;

        // Add extra slides based on complexity
        let extraSlides = 0;
        if (analysis.keyTopics.length > 5) extraSlides += 2;
        if (analysis.presentationType === 'technical') extraSlides += 3;
        if (analysis.presentationType === 'startup') extraSlides += 2;

        return Math.min(baseCount + extraSlides, 20); // Cap at 20 slides
    }

    /**
     * Generate detailed content for each slide
     */
    async generateContent(analysis, template) {
        const content = {
            metadata: {
                title: this.generateTitle(analysis),
                subtitle: this.generateSubtitle(analysis),
                author: 'PPT Assistant',
                date: new Date().toLocaleDateString(),
                theme: template.theme || 'professional'
            },
            slides: []
        };

        // Generate content for each section in the structure
        for (let i = 0; i < analysis.suggestedStructure.length; i++) {
            const sectionTitle = analysis.suggestedStructure[i];
            const slide = await this.generateSlideContent(sectionTitle, analysis, i);
            content.slides.push(slide);
        }

        return content;
    }

    /**
     * Generate title for presentation
     */
    generateTitle(analysis) {
        const { keyTopics, presentationType } = analysis;
        const mainTopic = keyTopics[0] || 'Presentation';

        const titleTemplates = {
            business: `${mainTopic} Business Proposal`,
            technical: `${mainTopic} Technical Overview`,
            marketing: `${mainTopic} Marketing Strategy`,
            educational: `${mainTopic} Training Program`,
            startup: `${mainTopic} Company Pitch`
        };

        return titleTemplates[presentationType] || `${mainTopic} Presentation`;
    }

    /**
     * Generate subtitle for presentation
     */
    generateSubtitle(analysis) {
        const subtitleTemplates = {
            business: 'Strategic Analysis and Recommendations',
            technical: 'Architecture and Implementation Guide',
            marketing: 'Campaign Strategy and Execution Plan',
            educational: 'Comprehensive Learning Materials',
            startup: 'Investment Opportunity Overview'
        };

        return subtitleTemplates[analysis.presentationType] || 'Professional Presentation';
    }

    /**
     * Generate content for individual slide
     */
    async generateSlideContent(sectionTitle, analysis, slideIndex) {
        const slide = {
            title: sectionTitle,
            type: this.determineSlideType(sectionTitle, slideIndex),
            content: {
                bullets: [],
                notes: '',
                visuals: []
            }
        };

        // Generate bullets based on slide type and section
        slide.content.bullets = this.generateBulletPoints(sectionTitle, analysis);
        slide.content.notes = this.generateSpeakerNotes(sectionTitle, analysis);
        slide.content.visuals = this.suggestVisuals(sectionTitle, analysis);

        return slide;
    }

    /**
     * Determine slide type based on title and position
     */
    determineSlideType(title, index) {
        if (index === 0) return 'title';
        if (title.toLowerCase().includes('overview') || title.toLowerCase().includes('agenda')) return 'agenda';
        if (title.toLowerCase().includes('demo') || title.toLowerCase().includes('example')) return 'demo';
        if (title.toLowerCase().includes('summary') || title.toLowerCase().includes('conclusion')) return 'summary';
        return 'content';
    }

    /**
     * Generate bullet points for slide
     */
    generateBulletPoints(sectionTitle, analysis) {
        // This is a simplified version - in production, this could use AI to generate more contextual content
        const bulletTemplates = {
            'Title & Overview': [
                `Overview of ${analysis.keyTopics[0] || 'our topic'}`,
                'Key objectives and outcomes',
                'Presentation agenda'
            ],
            'Executive Summary': [
                'Key findings and recommendations',
                'Strategic implications',
                'Expected outcomes and benefits'
            ],
            'Current Situation': [
                'Current state analysis',
                'Key challenges and opportunities',
                'Market context and trends'
            ],
            'Proposed Solution': [
                'Recommended approach',
                'Implementation strategy',
                'Resource requirements'
            ],
            'Benefits & ROI': [
                'Expected benefits and value',
                'Return on investment analysis',
                'Risk assessment and mitigation'
            ]
        };

        return bulletTemplates[sectionTitle] || [
            `Key points about ${sectionTitle.toLowerCase()}`,
            'Supporting details and evidence',
            'Implications and next steps'
        ];
    }

    /**
     * Generate speaker notes
     */
    generateSpeakerNotes(sectionTitle, analysis) {
        return `Speaker notes for ${sectionTitle}: Provide detailed explanation of the key points, include supporting data and examples, and prepare for potential questions from ${analysis.audienceType} audience.`;
    }

    /**
     * Suggest visuals for slide
     */
    suggestVisuals(sectionTitle, analysis) {
        const visualSuggestions = {
            'Executive Summary': ['summary_chart', 'key_metrics'],
            'Current Situation': ['situation_diagram', 'trend_chart'],
            'Proposed Solution': ['solution_flowchart', 'architecture_diagram'],
            'Benefits & ROI': ['roi_chart', 'benefits_comparison'],
            'Implementation Plan': ['timeline_chart', 'project_roadmap']
        };

        return visualSuggestions[sectionTitle] || ['relevant_image', 'supporting_chart'];
    }
}

module.exports = RequirementAnalyzer;