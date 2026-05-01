import type { Meta, StoryObj } from "@storybook/react-vite";
import SeoSectionStaticText from "./index";

const meta: Meta<typeof SeoSectionStaticText> = {
  title: "Components/SeoSectionStaticText",
  component: SeoSectionStaticText,
  parameters: {
    layout: "padded",
  },
  tags: ["autodocs"],
  argTypes: {
    configuration: {
      control: "object",
    },
    ATF: {
      control: "text",
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

const sampleHtmlContent = `
  <h4>Trusted pre-owned vehicles in India</h4>
  <p>CARS24 offers certified, high-quality used cars in India that have been thoroughly inspected on 140 parameters, with an optional extended warranty up to 3 years alongside standard coverage, and a 7-day return policy.</p>

  <h3>Why does CARS24 stand out for used cars in India?</h3>
  <p><strong>Wide selection of pre-owned cars:</strong> CARS24 boasts of a wide range of used cars in India, ranging from hatchbacks, sedans, and SUVs with various fuel types such as petrol, diesel, and CNG, including manual and automatic transmissions.</p>

  <p><strong>CARS24 certified cars:</strong> CARS24 thoroughly inspects every car in our inventory, evaluating the cars against a 140-point checklist. This ensures that the cars we sell are of the highest quality, with optimal mechanical and electrical functionality, and with excellent exterior interior conditions.</p>
`;

const shortHtmlContent = `
  <h4>Buy used car</h4>
  <p>This is a description, This is a description, This is a description, This is a description, This is a description, This is a description, This is a description. This is a description, This is a description, This is a description, This is a description, This is a description, This is a description, This is a description. This is a description, This is a description, This is a description, This is a description, This is a description, This is a description, This is a description. This is a description, This is a description, This is a description, This is a description, This is a description, This is a description, This is a description.</p>
`;

export const Collapsible: Story = {
  args: {
    configuration: {
      isCollapsable: true,
    },
    ATF: shortHtmlContent,
  },
};

export const NonCollapsible: Story = {
  args: {
    configuration: {
      isCollapsable: false,
    },
    ATF: sampleHtmlContent,
  },
};

export const CollapsibleWithLongContent: Story = {
  args: {
    configuration: {
      isCollapsable: true,
    },
    ATF: sampleHtmlContent,
  },
};

export const DarkThemeCollapsible: Story = {
  args: {
    configuration: {
      isCollapsable: true,
      theme: "dark",
    },
    ATF: shortHtmlContent,
  },
  parameters: {
    docs: {
      description: {
        story:
          "SeoSectionStaticText component with dark theme styling. Perfect for dark mode interfaces.",
      },
    },
  },
};

export const DarkThemeNonCollapsible: Story = {
  args: {
    configuration: {
      isCollapsable: false,
      theme: "dark",
    },
    ATF: sampleHtmlContent,
  },
  parameters: {
    docs: {
      description: {
        story:
          "Non-collapsible SeoSectionStaticText component with dark theme styling.",
      },
    },
  },
};

export const DarkThemeWithLongContent: Story = {
  args: {
    configuration: {
      isCollapsable: true,
      theme: "dark",
    },
    ATF: sampleHtmlContent,
  },
  parameters: {
    docs: {
      description: {
        story:
          "Dark theme SeoSectionStaticText with long content demonstrating the collapsible functionality in dark mode.",
      },
    },
  },
};

// Comprehensive HTML content with all supported tags
const allTagsHtmlContent = `
  <h1>Heading 1 - Main Title</h1>
  <h2>Heading 2 - Section Title</h2>
  <h3>Heading 3 - Subsection</h3>
  <h4>Heading 4 - Minor Heading</h4>
  <h5>Heading 5 - Small Heading</h5>
  <h6>Heading 6 - Smallest Heading</h6>

  <p>This is a regular paragraph with <strong>bold text</strong> and <em>italic text</em>. You can also combine <strong><em>bold and italic</em></strong> together.</p>

  <p>Here is a paragraph with a <a href="https://example.com">link to example.com</a> that demonstrates anchor styling.</p>

  <h3>Unordered List</h3>
  <ul>
    <li>First item in unordered list</li>
    <li>Second item with <strong>bold</strong> text</li>
    <li>Third item with <a href="#">a link</a></li>
  </ul>

  <h3>Ordered List</h3>
  <ol>
    <li>First ordered item</li>
    <li>Second ordered item</li>
    <li>Third ordered item with <em>emphasis</em></li>
  </ol>

  <h3>Blockquote</h3>
  <blockquote>
    This is a blockquote. It can contain multiple sentences and is typically used for quotations or highlighted text that needs special attention.
  </blockquote>

  <h3>Code Examples</h3>
  <p>Inline code example: <code>const greeting = "Hello World";</code></p>

  <pre><code>// Code block example
function calculatePrice(price, discount) {
  return price - (price * discount / 100);
}
</code></pre>

  <h3>Table Example</h3>
  <table>
    <thead>
      <tr>
        <th>Feature</th>
        <th>Basic</th>
        <th>Premium</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>Warranty</td>
        <td>1 Year</td>
        <td>3 Years</td>
      </tr>
      <tr>
        <td>Inspection Points</td>
        <td>100</td>
        <td>140</td>
      </tr>
      <tr>
        <td>Return Policy</td>
        <td>3 Days</td>
        <td>7 Days</td>
      </tr>
    </tbody>
  </table>

  <hr />

  <h3>Image with Figure and Caption</h3>
  <figure>
    <img src="https://via.placeholder.com/400x200" alt="Placeholder image" />
    <figcaption>This is a figure caption describing the image above</figcaption>
  </figure>

  <p>Final paragraph to conclude the content section.</p>
`;

export const AllHtmlTags: Story = {
  args: {
    configuration: {
      isCollapsable: false,
    },
    ATF: allTagsHtmlContent,
  },
  parameters: {
    docs: {
      description: {
        story:
          "Demonstrates all supported HTML tags: headings (h1-h6), paragraphs, strong, em, anchors, lists (ul/ol), blockquote, code, pre, tables, hr, images, figure, and figcaption.",
      },
    },
  },
};

export const AllHtmlTagsDark: Story = {
  args: {
    configuration: {
      isCollapsable: false,
      theme: "dark",
    },
    ATF: allTagsHtmlContent,
  },
  parameters: {
    docs: {
      description: {
        story: "All supported HTML tags in dark theme mode.",
      },
    },
  },
};

export const AllHtmlTagsCollapsible: Story = {
  args: {
    configuration: {
      isCollapsable: true,
      lineClamp: 3,
    },
    ATF: allTagsHtmlContent,
  },
  parameters: {
    docs: {
      description: {
        story: "All HTML tags with collapsible functionality enabled.",
      },
    },
  },
};

export const AllHtmlTagsCompact: Story = {
  args: {
    configuration: {
      isCollapsable: false,
      size: "compact",
    },
    ATF: allTagsHtmlContent,
  },
  parameters: {
    docs: {
      description: {
        story: "All HTML tags in compact size mode with smaller typography.",
      },
    },
  },
};

export const AllHtmlTagsCompactDark: Story = {
  args: {
    configuration: {
      isCollapsable: false,
      size: "compact",
      theme: "dark",
    },
    ATF: allTagsHtmlContent,
  },
  parameters: {
    docs: {
      description: {
        story: "All HTML tags in compact size with dark theme.",
      },
    },
  },
};
