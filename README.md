# PPT Assistant - AI-Powered Presentation Generator

An intelligent AI Agent that generates professional PowerPoint presentations based on user requirements and predefined templates.

## Features

🎯 **Smart Requirement Analysis**
- Automatically analyzes user needs and presentation context
- Detects presentation type, audience, and tone
- Suggests optimal structure and content flow

📋 **Template-Based Generation**
- Multiple professional templates (Business, Technical, Marketing, Educational, Startup)
- Customizable themes and color schemes
- Consistent formatting and visual hierarchy

✨ **Intelligent Content Creation**
- Generates compelling titles and bullet points
- Creates logical slide structures
- Suggests relevant visuals and diagrams

🎨 **Professional Output**
- High-quality PowerPoint (.pptx) files
- Multiple design themes (Professional, Modern, Corporate, Creative)
- Proper formatting and visual appeal

## Installation

```bash
# Clone the repository
git clone <repository-url>
cd PPTAssistnt

# Install dependencies
npm install

# Run examples
npm run dev
```

## Usage

### As a Skill (Recommended)

Use the `/ppt-generate` skill in your Claude Code environment:

```bash
/ppt-generate "Create a business proposal presentation for implementing a new CRM system targeting executive leadership"
```

### Programmatic Usage

```javascript
const PPTAssistant = require('./src/index');

const assistant = new PPTAssistant();

// Generate presentation
const filePath = await assistant.generatePPT(
    "Create a technical presentation about microservices architecture",
    { template: 'technical', slides: 10 }
);

console.log(`Presentation saved to: ${filePath}`);
```

### CLI Usage

```bash
# Generate presentation
node src/index.js generate "Your presentation requirements here"

# List available templates
node src/index.js templates
```

## Available Templates

| Template | Description | Best For |
|----------|-------------|----------|
| **Business** | Professional corporate presentations | Proposals, reports, strategy |
| **Technical** | Technical documentation and demos | Product demos, specifications |
| **Marketing** | Marketing campaigns and launches | Product launches, campaigns |
| **Educational** | Training and educational content | Workshops, training materials |
| **Startup** | Investor pitch decks | Funding pitches, company overviews |

## Examples

### Business Proposal
```javascript
await assistant.generatePPT(
    "Create a business proposal for implementing AI automation in customer service, targeting C-level executives with focus on ROI and implementation timeline"
);
```

### Technical Presentation
```javascript
await assistant.generatePPT(
    "Develop a technical presentation about cloud migration strategy for our development team, including current architecture, proposed changes, and migration phases"
);
```

### Startup Pitch
```javascript
await assistant.generatePPT(
    "Create an investor pitch deck for a sustainable energy startup, emphasizing market opportunity, technology advantage, and funding requirements",
    { template: 'startup' }
);
```

## Project Structure

```
PPTAssistnt/
├── src/
│   ├── index.js              # Main PPT Assistant class
│   ├── requirement-analyzer.js # Analyzes user requirements
│   ├── ppt-generator.js      # Creates PowerPoint files
│   └── template-manager.js   # Manages templates and themes
├── skills/
│   └── ppt-generate.md       # Skill definition for Claude Code
├── templates/
│   └── template-examples.yaml # Custom template configurations
├── examples/
│   └── example-usage.js      # Usage examples
└── output/                   # Generated presentations
```

## Configuration

### Custom Templates

Create custom templates by adding them to `templates/custom-templates.yaml`:

```yaml
my_template:
  id: my_template
  name: "My Custom Template"
  description: "Custom template for specific use case"
  theme: professional
  colors:
    primary: "#1E40AF"
    secondary: "#059669"
    accent: "#DC2626"
    background: "#FFFFFF"
    text: "#374151"
  suitableFor:
    - custom
    - specialized
```

### Environment Variables

```bash
# Optional: Set output directory
export PPT_OUTPUT_DIR="/path/to/output"

# Optional: Set default template
export PPT_DEFAULT_TEMPLATE="business"
```

## API Reference

### PPTAssistant

Main class for generating presentations.

#### Methods

- `generatePPT(requirements, options)` - Generate a presentation
- `listTemplates()` - Get available templates
- `getTemplateInfo(templateId)` - Get template details

### RequirementAnalyzer

Analyzes user requirements and generates content structure.

#### Methods

- `analyze(requirements)` - Analyze requirements
- `generateContent(analysis, template)` - Generate slide content

### TemplateManager

Manages templates and theme configurations.

#### Methods

- `selectTemplate(analysis, preferred)` - Select optimal template
- `getTemplate(templateId)` - Get specific template
- `createCustomTemplate(config)` - Create custom template

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests for new functionality
5. Submit a pull request

## License

MIT License - see LICENSE file for details.

## Support

For issues, questions, or feature requests, please create an issue on GitHub.