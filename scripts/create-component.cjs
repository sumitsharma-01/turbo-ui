#!/usr/bin/env node

const fs = require("fs");
const path = require("path");

// Helper function to get the current theme version
function getThemeVersion() {
  try {
    const themePackagePath = path.join(
      __dirname,
      "..",
      "packages",
      "theme",
      "package.json",
    );
    const themePackage = JSON.parse(fs.readFileSync(themePackagePath, "utf8"));
    return `^${themePackage.version}`;
  } catch (error) {
    console.warn("⚠️  Could not read theme package version, using fallback");
    return "^0.0.0";
  }
}

// Get component name from command line arguments
const componentName = process.argv[2];

if (!componentName) {
  console.error("❌ Please provide a component name");
  console.log("Usage: npm run create:component <component-name>");
  console.log("Example: npm run create:component card");
  process.exit(1);
}

// Validate component name
if (!/^[a-z0-9-]+$/.test(componentName)) {
  console.error(
    "❌ Component name must be lowercase and can only contain letters, numbers, and hyphens",
  );
  console.log("Valid examples: card, user-profile, data-table, card123");
  console.log("Invalid examples: Card, userProfile, user_profile, MyComponent");
  process.exit(1);
}

// Check for invalid patterns
if (componentName.includes("_")) {
  console.error(
    "❌ Component name cannot contain underscores. Use hyphens instead.",
  );
  console.log("Use: user-profile instead of user_profile");
  process.exit(1);
}

if (/[A-Z]/.test(componentName)) {
  console.error(
    "❌ Component name cannot contain uppercase letters. Use lowercase only.",
  );
  console.log("Use: user-profile instead of UserProfile");
  process.exit(1);
}

const componentDir = path.join(
  __dirname,
  "..",
  "packages",
  "components",
  componentName,
);
const srcDir = path.join(componentDir, "src");

// Check if component already exists
if (fs.existsSync(componentDir)) {
  console.error(
    `❌ Component "${componentName}" already exists at ${componentDir}`,
  );
  process.exit(1);
}

console.log(`🚀 Creating component: ${componentName}`);
console.log(`📁 Directory: ${componentDir}`);

// Create directories
fs.mkdirSync(componentDir, { recursive: true });
fs.mkdirSync(srcDir, { recursive: true });

// Helper function to replace placeholders in templates
function replacePlaceholders(content, componentName) {
  // Convert kebab-case to PascalCase for React component name
  const pascalCase = componentName
    .split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join("");

  // Convert kebab-case to camelCase for CSS classes and variables
  const camelCase = componentName
    .split("-")
    .map((word, index) =>
      index === 0 ? word : word.charAt(0).toUpperCase() + word.slice(1),
    )
    .join("");

  return content
    .replace(/{{COMPONENT_NAME}}/g, pascalCase)
    .replace(/{{COMPONENT_KEBAB}}/g, componentName)
    .replace(/{{COMPONENT_CAMEL}}/g, camelCase)
    .replace(/{{COMPONENT_LOWER}}/g, componentName);
}

// Template files
const templates = {
  // Package.json for the component
  "package.json": `{
  "name": "@cspl/{{COMPONENT_LOWER}}",
  "version": "0.0.0",
  "description": "{{COMPONENT_NAME}} component for Turbo UI",
  "type": "module",
  "main": "dist/index.js",
  "module": "dist/index.js",
  "types": "dist/index.d.ts",
  "exports": {
    ".": {
      "types": "./dist/index.d.ts",
      "import": "./dist/index.js",
      "require": "./dist/index.js"
    },
    "./package.json": "./package.json"
  },
  "files": [
    "dist/",
    "README.md"
  ],
  "keywords": [
    "react",
    "component",
    "{{COMPONENT_LOWER}}",
    "ui",
    "design-system",
    "typescript"
  ],
  "peerDependencies": {
    "react": "^18.0.0"
  },
  "dependencies": {
    "@cspl/theme": "${getThemeVersion()}",
    "class-variance-authority": "^0.7.0",
    "clsx": "^2.1.1",
    "tailwind-merge": "^3.3.1"
  }
}`,

  // TypeScript build configuration
  "tsconfig.build.json": `{
  "extends": "../../../tsconfig.json",
  "compilerOptions": {
    "outDir": "./dist",
    "declaration": true,
    "declarationMap": true,
    "sourceMap": true,
    "jsx": "react-jsx"
  },
  "include": ["src/**/*"],
  "exclude": [
    "src/**/*.test.ts",
    "src/**/*.test.tsx",
    "src/**/*.spec.ts", 
    "src/**/*.spec.tsx",
    "src/**/*.stories.ts",
    "src/**/*.stories.tsx"
  ]
}`,

  // Main component file
  "src/index.tsx": `import React from 'react';
import { cva } from 'class-variance-authority';
import { cn } from '@/utils/cn';

export interface {{COMPONENT_NAME}}Props {
  children: React.ReactNode;
  variant?: 'default' | 'primary' | 'secondary';
  size?: 'sm' | 'md' | 'lg';
  disabled?: boolean;
  className?: string;
}

const {{COMPONENT_CAMEL}}Variants = cva(
  'inline-flex items-center justify-center font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2',
  {
    variants: {
      variant: {
        default: 'bg-gray-100 text-gray-900 hover:bg-gray-200 focus:ring-gray-500',
        primary: 'bg-blue-600 text-white hover:bg-blue-700 focus:ring-blue-500',
        secondary: 'bg-gray-600 text-white hover:bg-gray-700 focus:ring-gray-500',
      },
      size: {
        sm: 'px-3 py-1.5 text-sm',
        md: 'px-4 py-2 text-sm',
        lg: 'px-6 py-3 text-base',
      },
      disabled: {
        true: 'opacity-50 cursor-not-allowed',
        false: '',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'md',
      disabled: false,
    },
  }
);

const {{COMPONENT_NAME}}: React.FC<{{COMPONENT_NAME}}Props> = ({
  children,
  variant = 'default',
  size = 'md',
  disabled = false,
  className,
}) => {
  return (
    <div
      className={cn(
        {{COMPONENT_CAMEL}}Variants({
          variant,
          size,
          disabled,
        }),
        className
      )}
    >
      {children}
    </div>
  );
};

// Default export for convenience (still tree-shakable)
export default {{COMPONENT_NAME}};
`,

  // CSS Module (empty since we're using Tailwind classes directly)
  "src/index.module.css": `/* This component uses CVA (class-variance-authority) with Tailwind CSS classes */
/* All styling is handled via the CVA variants and className prop */
/* Add any custom CSS here if needed for component-specific styles */
`,

  // Test file
  "src/index.test.tsx": `import React from 'react';
import { render, screen } from '@testing-library/react';
import {{COMPONENT_NAME}}, { {{COMPONENT_CAMEL}}Variants } from './index';

describe('{{COMPONENT_NAME}}', () => {
  it('renders children correctly', () => {
    render(<{{COMPONENT_NAME}}>Test Content</{{COMPONENT_NAME}}>);
    expect(screen.getByText('Test Content')).toBeInTheDocument();
  });

  it('applies default variant styling', () => {
    render(<{{COMPONENT_NAME}}>Default</{{COMPONENT_NAME}}>);
    const element = screen.getByText('Default');
    expect(element).toHaveClass('bg-gray-100', 'text-gray-900');
  });

  it('applies primary variant styling', () => {
    render(<{{COMPONENT_NAME}} variant="primary">Primary</{{COMPONENT_NAME}}>);
    const element = screen.getByText('Primary');
    expect(element).toHaveClass('bg-blue-600', 'text-white');
  });

  it('applies secondary variant styling', () => {
    render(<{{COMPONENT_NAME}} variant="secondary">Secondary</{{COMPONENT_NAME}}>);
    const element = screen.getByText('Secondary');
    expect(element).toHaveClass('bg-gray-600', 'text-white');
  });

  it('applies size classes correctly', () => {
    render(<{{COMPONENT_NAME}} size="lg">Large</{{COMPONENT_NAME}}>);
    const element = screen.getByText('Large');
    expect(element).toHaveClass('px-6', 'py-3', 'text-base');
  });

  it('applies small size classes correctly', () => {
    render(<{{COMPONENT_NAME}} size="sm">Small</{{COMPONENT_NAME}}>);
    const element = screen.getByText('Small');
    expect(element).toHaveClass('px-3', 'py-1.5', 'text-sm');
  });

  it('applies disabled styling when disabled', () => {
    render(<{{COMPONENT_NAME}} disabled>Disabled</{{COMPONENT_NAME}}>);
    const element = screen.getByText('Disabled');
    expect(element).toHaveClass('opacity-50', 'cursor-not-allowed');
  });

  it('applies custom className', () => {
    render(<{{COMPONENT_NAME}} className="custom-class">Custom</{{COMPONENT_NAME}}>);
    const element = screen.getByText('Custom');
    expect(element).toHaveClass('custom-class');
  });

  it('renders with multiple props correctly', () => {
    render(
      <{{COMPONENT_NAME}} 
        variant="primary" 
        size="lg" 
        className="test-class"
      >
        Multi Props
      </{{COMPONENT_NAME}}>
    );
    const element = screen.getByText('Multi Props');
    expect(element).toHaveClass('bg-blue-600', 'text-white', 'px-6', 'py-3', 'text-base', 'test-class');
  });
});

describe('{{COMPONENT_CAMEL}}Variants', () => {
  it('generates correct classes for different variants', () => {
    expect({{COMPONENT_CAMEL}}Variants({ variant: 'primary' })).toContain('bg-blue-600');
    expect({{COMPONENT_CAMEL}}Variants({ variant: 'secondary' })).toContain('bg-gray-600');
    expect({{COMPONENT_CAMEL}}Variants({ variant: 'default' })).toContain('bg-gray-100');
  });

  it('generates correct classes for different sizes', () => {
    expect({{COMPONENT_CAMEL}}Variants({ size: 'sm' })).toContain('px-3');
    expect({{COMPONENT_CAMEL}}Variants({ size: 'md' })).toContain('px-4');
    expect({{COMPONENT_CAMEL}}Variants({ size: 'lg' })).toContain('px-6');
  });

  it('generates correct classes for disabled state', () => {
    expect({{COMPONENT_CAMEL}}Variants({ disabled: true })).toContain('opacity-50');
    expect({{COMPONENT_CAMEL}}Variants({ disabled: false })).not.toContain('opacity-50');
  });
});
`,

  // Storybook stories
  "src/{{COMPONENT_NAME}}.stories.tsx": `import type { Meta, StoryObj } from '@storybook/react-vite';
import {{COMPONENT_NAME}} from './index';

const meta: Meta<typeof {{COMPONENT_NAME}}> = {
  title: 'Components/{{COMPONENT_NAME}}',
  component: {{COMPONENT_NAME}},
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: { type: 'select' },
      options: ['default', 'primary', 'secondary'],
      description: 'Visual style variant of the component',
    },
    size: {
      control: { type: 'select' },
      options: ['sm', 'md', 'lg'],
      description: 'Size of the component',
    },
    disabled: {
      control: { type: 'boolean' },
      description: 'Whether the component is disabled',
    },
    children: {
      control: { type: 'text' },
      description: 'Content to display inside the component',
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    children: 'Default {{COMPONENT_NAME}}',
  },
};

export const Primary: Story = {
  args: {
    variant: 'primary',
    children: 'Primary {{COMPONENT_NAME}}',
  },
};

export const Secondary: Story = {
  args: {
    variant: 'secondary',
    children: 'Secondary {{COMPONENT_NAME}}',
  },
};

export const Small: Story = {
  args: {
    size: 'sm',
    children: 'Small {{COMPONENT_NAME}}',
  },
};

export const Medium: Story = {
  args: {
    size: 'md',
    children: 'Medium {{COMPONENT_NAME}}',
  },
};

export const Large: Story = {
  args: {
    size: 'lg',
    children: 'Large {{COMPONENT_NAME}}',
  },
};

export const Disabled: Story = {
  args: {
    disabled: true,
    children: 'Disabled {{COMPONENT_NAME}}',
  },
};

export const AllVariants: Story = {
  render: (args) => (
    <div className="space-y-4">
      <div className="space-x-2">
        <{{COMPONENT_NAME}} {...args} variant="default">Default</{{COMPONENT_NAME}}>
        <{{COMPONENT_NAME}} {...args} variant="primary">Primary</{{COMPONENT_NAME}}>
        <{{COMPONENT_NAME}} {...args} variant="secondary">Secondary</{{COMPONENT_NAME}}>
      </div>
      <div className="space-x-2">
        <{{COMPONENT_NAME}} {...args} size="sm">Small</{{COMPONENT_NAME}}>
        <{{COMPONENT_NAME}} {...args} size="md">Medium</{{COMPONENT_NAME}}>
        <{{COMPONENT_NAME}} {...args} size="lg">Large</{{COMPONENT_NAME}}>
      </div>
      <div className="space-x-2">
        <{{COMPONENT_NAME}} disabled>Disabled</{{COMPONENT_NAME}}>
        <{{COMPONENT_NAME}} {...args}>Enabled</{{COMPONENT_NAME}}>
      </div>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: 'Overview of all available variants, sizes, and states.',
      },
    },
  },
};

export const CustomStyling: Story = {
  render: (args) => (
    <div className="space-y-4">
      <{{COMPONENT_NAME}} 
        {...args} 
        className="border-2 border-dashed border-purple-500 bg-purple-50"
      >
        Custom Styled
      </{{COMPONENT_NAME}}>
      <{{COMPONENT_NAME}} 
        {...args} 
        variant="primary"
        className="shadow-lg transform hover:scale-105 transition-transform"
      >
        Enhanced Primary
      </{{COMPONENT_NAME}}>
    </div>
  ),
  parameters: {
    docs: {
      description: {
        story: 'Examples showing how to extend the component with custom className styles.',
      },
    },
  },
};
`,
};

// Create all template files
Object.entries(templates).forEach(([filePath, content]) => {
  const fullPath = path.join(
    componentDir,
    filePath.replace("{{COMPONENT_NAME}}", componentName),
  );
  const dir = path.dirname(fullPath);

  // Create directory if it doesn't exist
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }

  // Write file with replaced placeholders
  const processedContent = replacePlaceholders(content, componentName);
  fs.writeFileSync(fullPath, processedContent);
});

// Generate dynamic exports
try {
  const { execSync } = require("child_process");
  execSync("node scripts/generate-exports.cjs", { stdio: "inherit" });
} catch (updateError) {
  console.warn(`⚠️  Could not generate exports: ${updateError.message}`);
}

console.log(`✅ Component "${componentName}" created successfully!`);
console.log("");
console.log("📁 Generated files:");
Object.keys(templates).forEach((filePath) => {
  const displayPath = filePath.replace("{{COMPONENT_NAME}}", componentName);
  console.log(`   ${displayPath}`);
});

console.log("");
console.log("🚀 Next steps:");
console.log(`   npm run build:component ${componentName}`);
console.log(`   npm run test:component ${componentName}`);
console.log("   npm run lint");
console.log("");
console.log("📚 Don't forget to:");
console.log(
  "   - Update the component logic and CVA variants in src/index.tsx",
);
console.log("   - Customize the CSS styles in src/index.module.css");
console.log("   - Add more comprehensive tests");
console.log("   - Update the Storybook stories");
console.log("   - Test CVA variants and combinations");
console.log(`   - Release the component: npm run release`);
