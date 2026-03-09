# PPT Assistant Usage Guide

## Quick Start

### Using as a Skill in Claude Code

The easiest way to use PPT Assistant is through the `/ppt-generate` skill:

```bash
/ppt-generate "Create a business proposal presentation for implementing AI-powered customer service chatbot targeting executive audience"
```

### Command Line Interface

You can also use the CLI directly:

```bash
# Basic usage
node ppt-generate.js "your presentation requirements"

# With specific template
node ppt-generate.js "technical presentation about microservices" --template=technical

# With custom slide count
node ppt-generate.js "marketing campaign presentation" --template=marketing --slides=15

# With specific theme
node ppt-generate.js "startup pitch deck" --template=startup --theme=modern
```

## Available Options

### Templates
- `business` - Professional corporate presentations
- `technical` - Technical documentation and demos
- `marketing` - Marketing campaigns and launches
- `educational` - Training and educational content
- `startup` - Investor pitch decks

### Themes
- `professional` - Clean, corporate design
- `modern` - Contemporary styling with vibrant colors
- `corporate` - Traditional business appearance
- `creative` - Bold and colorful design

### Additional Parameters
- `--slides=N` - Specify number of slides (auto-determined if not provided)
- `--template=ID` - Force specific template
- `--theme=NAME` - Override template theme

## Example Use Cases

### 1. Business Proposal
```bash
/ppt-generate "Create a comprehensive business proposal for implementing blockchain technology in supply chain management. Target C-level executives and focus on ROI, implementation timeline, and risk mitigation."
```

### 2. Technical Architecture Review
```bash
node ppt-generate.js "Technical presentation about migrating from monolithic to microservices architecture. Include current challenges, proposed solution, migration phases, and expected performance improvements." --template=technical --slides=20
```

### 3. Product Launch
```bash
/ppt-generate "Product launch presentation for our new sustainable packaging solution targeting retail partners. Emphasize environmental benefits, cost savings, and market differentiation." --template=marketing
```

### 4. Investor Pitch
```bash
node ppt-generate.js "Create an investor pitch deck for a healthtech startup focused on AI-powered diagnostic tools. Include market size, competitive advantage, team background, and funding requirements." --template=startup
```

### 5. Training Workshop
```bash
/ppt-generate "Design a training presentation about cybersecurity best practices for remote workers. Include real-world examples, practical exercises, and implementation guidelines." --template=educational --slides=25
```

## Tips for Better Results

### Writing Effective Requirements

**Be Specific About:**
- Target audience (executives, developers, customers, etc.)
- Presentation purpose (proposal, training, launch, etc.)
- Key messages you want to convey
- Desired outcomes or call-to-action

**Good Example:**
> "Create a technical presentation about implementing DevOps practices for our development team of 20 engineers. Focus on CI/CD pipeline improvements, automated testing strategies, and expected productivity gains. Include practical implementation steps and timeline."

**Poor Example:**
> "Make a presentation about DevOps."

### Template Selection Guidelines

| Audience Type | Recommended Template |
|---------------|---------------------|
| C-level Executives | `business` |
| Development Teams | `technical` |
| Sales & Marketing | `marketing` |
| Training Sessions | `educational` |
| Investors | `startup` |

### Optimizing Content

The AI will automatically:
- ✅ Analyze your requirements and select appropriate structure
- ✅ Generate relevant bullet points and content
- ✅ Suggest appropriate visuals and diagrams
- ✅ Apply consistent formatting and branding
- ✅ Create speaker notes for each slide

You can enhance the results by:
- 📝 Adding your own images to the `assets/` directory
- 🎨 Customizing colors and fonts after generation
- 📊 Replacing placeholder charts with real data
- 🗣️ Expanding speaker notes based on your expertise

## File Output

Generated presentations are saved to:
```
PPTAssistnt/output/your-presentation-title-YYYY-MM-DD.pptx
```

The filename is automatically generated based on:
- Sanitized version of your presentation topic
- Current date for version tracking
- `.pptx` format for PowerPoint compatibility

## Troubleshooting

### Common Issues

**"Module not found" errors:**
```bash
npm install  # Reinstall dependencies
```

**Permission denied:**
```bash
chmod +x ppt-generate.js  # Add execute permission
```

**Output directory doesn't exist:**
```bash
node scripts/setup.js  # Reinitialize project structure
```

### Getting Help

1. **View available templates:**
   ```bash
   node src/index.js templates
   ```

2. **Check skill usage:**
   ```bash
   node ppt-generate.js
   ```

3. **Run examples:**
   ```bash
   node examples/example-usage.js
   ```

## Advanced Usage

### Custom Templates

Create custom templates by editing `templates/custom-templates.yaml`:

```yaml
my_company_template:
  id: my_company_template
  name: "My Company Brand"
  description: "Branded template with company colors"
  theme: professional
  colors:
    primary: "#1E40AF"    # Company blue
    secondary: "#059669"  # Company green
    accent: "#DC2626"     # Company red
    background: "#FFFFFF"
    text: "#374151"
  suitableFor:
    - corporate
    - branded
```

### Programmatic Usage

```javascript
const PPTAssistant = require('./src/index');

const assistant = new PPTAssistant();

// Generate with custom options
const filePath = await assistant.generatePPT(
    "Your requirements here",
    {
        template: 'business',
        slides: 12,
        theme: 'corporate'
    }
);

console.log(`Generated: ${filePath}`);
```

### Integration with Other Tools

The generated `.pptx` files are compatible with:
- Microsoft PowerPoint (Windows/Mac)
- LibreOffice Impress (Linux/Windows/Mac)
- Google Slides (with import)
- Apple Keynote (with import)

## Performance Notes

- **Generation Time:** Typically 2-5 seconds per presentation
- **File Size:** Usually 50-200KB depending on content complexity
- **Slide Limit:** Recommended maximum of 25 slides for optimal performance
- **Concurrent Usage:** Multiple presentations can be generated simultaneously