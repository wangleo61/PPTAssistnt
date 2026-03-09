const PptxGenJS = require('pptxgenjs');
const fs = require('fs-extra');
const path = require('path');

/**
 * PPT Generator
 * Creates PowerPoint presentations using the pptxgenjs library
 */
class PPTGenerator {
    constructor() {
        this.outputDir = path.join(process.cwd(), 'output');
        this.ensureOutputDir();
    }

    /**
     * Ensure output directory exists
     */
    async ensureOutputDir() {
        await fs.ensureDir(this.outputDir);
    }

    /**
     * Create PowerPoint presentation
     * @param {Object} content - Structured content for the presentation
     * @param {Object} template - Template configuration
     * @param {Object} options - Additional options
     * @returns {Promise<string>} - Path to generated file
     */
    async create(content, template, options = {}) {
        const pptx = new PptxGenJS();

        // Configure presentation properties
        this.configurePresentation(pptx, content.metadata, template);

        // Generate slides
        for (const slide of content.slides) {
            this.createSlide(pptx, slide, template);
        }

        // Generate filename
        const filename = this.generateFilename(content.metadata.title);
        const filepath = path.join(this.outputDir, filename);

        // Save presentation
        await pptx.writeFile({ fileName: filepath });

        return filepath;
    }

    /**
     * Configure presentation properties
     */
    configurePresentation(pptx, metadata, template) {
        // Set presentation properties
        pptx.author = metadata.author || 'PPT Assistant';
        pptx.company = 'AI Generated';
        pptx.revision = '1';
        pptx.subject = metadata.title;
        pptx.title = metadata.title;

        // Configure layout
        pptx.layout = 'LAYOUT_16x9';

        // Apply theme if available
        if (template.theme) {
            this.applyTheme(pptx, template.theme);
        }
    }

    /**
     * Apply theme to presentation
     */
    applyTheme(pptx, theme) {
        const themes = {
            professional: {
                background: 'FFFFFF',
                primary: '2E86AB',
                secondary: 'A23B72',
                accent: 'F18F01',
                text: '333333'
            },
            modern: {
                background: 'F8F9FA',
                primary: '6C5CE7',
                secondary: '00B894',
                accent: 'FDCB6E',
                text: '2D3436'
            },
            corporate: {
                background: 'FFFFFF',
                primary: '1F4E79',
                secondary: '70AD47',
                accent: 'FFC000',
                text: '404040'
            },
            creative: {
                background: 'FFEAA7',
                primary: 'D63031',
                secondary: '74B9FF',
                accent: '00B894',
                text: '2D3436'
            }
        };

        const themeColors = themes[theme] || themes.professional;

        // Store theme colors for slide creation
        pptx.theme = themeColors;
    }

    /**
     * Create individual slide
     */
    createSlide(pptx, slideData, template) {
        const slide = pptx.addSlide();
        const theme = pptx.theme || {
            background: 'FFFFFF',
            primary: '2E86AB',
            secondary: 'A23B72',
            text: '333333'
        };

        switch (slideData.type) {
            case 'title':
                this.createTitleSlide(slide, slideData, theme);
                break;
            case 'agenda':
                this.createAgendaSlide(slide, slideData, theme);
                break;
            case 'content':
                this.createContentSlide(slide, slideData, theme);
                break;
            case 'demo':
                this.createDemoSlide(slide, slideData, theme);
                break;
            case 'summary':
                this.createSummarySlide(slide, slideData, theme);
                break;
            default:
                this.createContentSlide(slide, slideData, theme);
        }
    }

    /**
     * Create title slide
     */
    createTitleSlide(slide, slideData, theme) {
        // Background
        slide.background = { color: theme.background };

        // Main title
        slide.addText(slideData.title, {
            x: 1,
            y: 2,
            w: 8,
            h: 1.5,
            fontSize: 44,
            bold: true,
            color: theme.primary,
            align: 'center',
            fontFace: 'Arial'
        });

        // Subtitle (if exists in content)
        if (slideData.content.bullets.length > 0) {
            slide.addText(slideData.content.bullets[0], {
                x: 1,
                y: 4,
                w: 8,
                h: 1,
                fontSize: 24,
                color: theme.text,
                align: 'center',
                fontFace: 'Arial'
            });
        }

        // Date
        const date = new Date().toLocaleDateString();
        slide.addText(date, {
            x: 7,
            y: 6.5,
            w: 2,
            h: 0.5,
            fontSize: 14,
            color: theme.secondary,
            align: 'right',
            fontFace: 'Arial'
        });
    }

    /**
     * Create agenda slide
     */
    createAgendaSlide(slide, slideData, theme) {
        slide.background = { color: theme.background };

        // Title
        slide.addText(slideData.title, {
            x: 0.5,
            y: 0.5,
            w: 9,
            h: 1,
            fontSize: 36,
            bold: true,
            color: theme.primary,
            fontFace: 'Arial'
        });

        // Agenda items
        slideData.content.bullets.forEach((bullet, index) => {
            slide.addText(`${index + 1}. ${bullet}`, {
                x: 1,
                y: 2 + (index * 0.7),
                w: 8,
                h: 0.6,
                fontSize: 20,
                color: theme.text,
                fontFace: 'Arial'
            });
        });
    }

    /**
     * Create content slide
     */
    createContentSlide(slide, slideData, theme) {
        slide.background = { color: theme.background };

        // Title
        slide.addText(slideData.title, {
            x: 0.5,
            y: 0.5,
            w: 9,
            h: 1,
            fontSize: 32,
            bold: true,
            color: theme.primary,
            fontFace: 'Arial'
        });

        // Content bullets
        slideData.content.bullets.forEach((bullet, index) => {
            slide.addText(`• ${bullet}`, {
                x: 1,
                y: 2 + (index * 0.8),
                w: 7.5,
                h: 0.7,
                fontSize: 18,
                color: theme.text,
                fontFace: 'Arial',
                bullet: { type: 'number', style: '•' }
            });
        });

        // Add visual placeholder if suggested
        if (slideData.content.visuals && slideData.content.visuals.length > 0) {
            slide.addText('[Visual: ' + slideData.content.visuals[0] + ']', {
                x: 8.5,
                y: 2.5,
                w: 2,
                h: 3,
                fontSize: 12,
                color: theme.secondary,
                align: 'center',
                fontFace: 'Arial',
                fill: { color: 'F0F0F0' },
                border: { pt: 1, color: theme.secondary }
            });
        }
    }

    /**
     * Create demo slide
     */
    createDemoSlide(slide, slideData, theme) {
        slide.background = { color: theme.background };

        // Title
        slide.addText(slideData.title, {
            x: 0.5,
            y: 0.5,
            w: 9,
            h: 1,
            fontSize: 32,
            bold: true,
            color: theme.primary,
            fontFace: 'Arial'
        });

        // Large demo area
        slide.addText('DEMO AREA', {
            x: 1,
            y: 2,
            w: 8,
            h: 3.5,
            fontSize: 48,
            color: theme.secondary,
            align: 'center',
            valign: 'middle',
            fontFace: 'Arial',
            fill: { color: 'F8F9FA' },
            border: { pt: 2, color: theme.secondary }
        });

        // Demo notes
        slideData.content.bullets.forEach((bullet, index) => {
            slide.addText(`• ${bullet}`, {
                x: 1,
                y: 6 + (index * 0.5),
                w: 8,
                h: 0.4,
                fontSize: 14,
                color: theme.text,
                fontFace: 'Arial'
            });
        });
    }

    /**
     * Create summary slide
     */
    createSummarySlide(slide, slideData, theme) {
        slide.background = { color: theme.background };

        // Title
        slide.addText(slideData.title, {
            x: 0.5,
            y: 0.5,
            w: 9,
            h: 1,
            fontSize: 36,
            bold: true,
            color: theme.primary,
            fontFace: 'Arial'
        });

        // Key takeaways
        slideData.content.bullets.forEach((bullet, index) => {
            slide.addText(`${index + 1}. ${bullet}`, {
                x: 1,
                y: 2.5 + (index * 0.9),
                w: 8,
                h: 0.8,
                fontSize: 20,
                bold: true,
                color: theme.text,
                fontFace: 'Arial'
            });
        });

        // Call to action
        slide.addText('Next Steps & Questions', {
            x: 1,
            y: 6,
            w: 8,
            h: 1,
            fontSize: 24,
            bold: true,
            color: theme.accent,
            align: 'center',
            fontFace: 'Arial',
            fill: { color: theme.background },
            border: { pt: 2, color: theme.accent }
        });
    }

    /**
     * Generate filename for presentation
     */
    generateFilename(title) {
        const sanitized = title
            .toLowerCase()
            .replace(/[^a-z0-9\s-]/g, '')
            .replace(/\s+/g, '-')
            .substring(0, 50);

        const timestamp = new Date().toISOString().slice(0, 10);
        return `${sanitized}-${timestamp}.pptx`;
    }
}

module.exports = PPTGenerator;