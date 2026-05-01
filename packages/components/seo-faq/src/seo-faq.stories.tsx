import type { Meta, StoryObj } from "@storybook/react-vite";
import SEOFAQ from ".";
import type { Configuration, SEOFAQItem, WidgetHeader } from "./types";

const meta: Meta<typeof SEOFAQ> = {
  title: "Components/SEOFAQ",
  component: SEOFAQ,
  parameters: {
    layout: "padded",
  },
  tags: ["autodocs"],
  argTypes: {
    widgetHeader: {
      control: { type: "object" },
    },
    configuration: {
      control: { type: "object" },
    },
    items: {
      control: { type: "object" },
    },
    className: {
      control: { type: "text" },
    },
    onView: {
      action: "viewed",
      description: "Callback function when an SEO FAQ item is viewed",
    },
  },
};

export default meta;
type Story = StoryObj<typeof meta>;

const defaultWidgetHeader: WidgetHeader = {
  title: "Frequently Asked Questions",
  cta: {
    text: "View all",
    redirection: {
      action: "DEEP_LINK",
      data: {
        url: "https://www.cars24.com/faq/",
      },
      ga: {},
    },
  },
};

const defaultConfiguration: Configuration = {
  gap: 16,
  backgroundColor: "#ffffff",
  theme: "light",
};

const defaultItems: SEOFAQItem[] = [
  {
    id: "1",
    title: "What is your return policy?",
    description:
      "<p>Our return policy allows you to return items within <a href='https://www.cars24.com/return-policy/'>30 days</a> of purchase for a full refund. Items must be in original condition with tags attached.</p><ul><li>Free return shipping for defective items</li><li>Original packaging required</li></ul>",
  },
  {
    id: "2",
    title: "How long does shipping take?",
    description:
      "<p><strong>Standard shipping:</strong> 3-5 business days within the continental US.</p><p><strong>Express shipping:</strong> 1-2 business days.</p><p><em>International shipping</em> varies by location but typically takes 7-14 business days.</p>",
  },
  {
    id: "3",
    title: "Do you offer international shipping?",
    description:
      "<p>Yes, we ship to over <strong>50 countries</strong> worldwide. Shipping costs and delivery times vary by destination.</p><p><em>Please note:</em> International orders may be subject to customs duties and taxes.</p>",
  },
  {
    id: "4",
    title: "What payment methods do you accept?",
    description:
      "<p>We accept all major payment methods:</p><ul><li>Credit cards (Visa, MasterCard, American Express)</li><li>PayPal</li><li>Apple Pay & Google Pay</li><li>Bank transfers</li></ul><p>All payments are processed securely through our <strong>encrypted payment gateway</strong>.</p>",
  },
];

export const Default: Story = {
  args: {
    widgetHeader: defaultWidgetHeader,
    configuration: defaultConfiguration,
    items: defaultItems,
  },
};

export const FirstOpenByDefault: Story = {
  args: {
    widgetHeader: {
      title: "SEO FAQ with First Item Open",
    },
    configuration: {
      gap: 16,
      backgroundColor: "#ffffff",
      openFirstByDefault: true,
      theme: "light",
    },
    items: [
      {
        id: "1",
        title: "What makes this SEO FAQ special?",
        description:
          "<p>This SEO FAQ demonstrates the <code>openFirstByDefault</code> feature. The first accordion starts in an open state automatically.</p><p>The description supports <strong>HTML formatting</strong> for better SEO.</p>",
      },
      {
        id: "2",
        title: "How does the default open behavior work?",
        description:
          "<p>When <code>openFirstByDefault</code> is set to <strong>true</strong> in the configuration, the first FAQ item will be expanded when the component initially renders.</p>",
      },
      {
        id: "3",
        title: "Can I still toggle other items?",
        description:
          "<p><strong>Yes!</strong> You can still click on any accordion to open it. Only one accordion can be open at a time, maintaining the standard FAQ behavior.</p>",
      },
    ],
  },
};

export const DarkTheme: Story = {
  args: {
    widgetHeader: {
      title: "Dark Theme SEO FAQ",
      cta: {
        text: "View all",
        redirection: {
          action: "DEEP_LINK",
          data: {
            url: "https://www.cars24.com/faq/",
          },
          ga: {},
        },
      },
    },
    configuration: {
      gap: 16,
      backgroundColor: "#1f2937",
      theme: "dark",
    },
    items: [
      {
        id: "1",
        title: "How does dark theme work?",
        description:
          "<p>The dark theme provides a <strong>sleek, modern appearance</strong> with dark backgrounds and light text.</p><p>It's perfect for:</p><ul><li>Low-light environments</li><li>Better contrast for accessibility</li><li>Reduced eye strain</li></ul>",
      },
      {
        id: "2",
        title: "Is dark theme better for your eyes?",
        description:
          "<p>Dark themes can reduce eye strain in low-light conditions and may help <em>conserve battery life</em> on OLED displays.</p><p>However, the best choice depends on your <strong>personal preference</strong> and environment.</p>",
      },
      {
        id: "3",
        title: "Can I switch between themes?",
        description:
          "<p><strong>Yes!</strong> The SEO FAQ component supports both light and dark themes.</p><p>You can easily switch between them by changing the <code>theme</code> configuration property.</p>",
      },
      {
        id: "4",
        title: "What about accessibility?",
        description:
          "<p>Both light and dark themes are designed with <strong>accessibility</strong> in mind:</p><ul><li>Sufficient contrast ratios</li><li>Clear visual hierarchy</li><li>Screen reader friendly</li></ul>",
      },
    ],
  },
  parameters: {
    docs: {
      description: {
        story:
          "SEO FAQ component with dark theme styling. Perfect for dark mode interfaces and low-light environments.",
      },
    },
  },
};

export const DarkThemeWithFirstOpen: Story = {
  args: {
    widgetHeader: {
      title: "Dark Theme SEO FAQ - First Open",
    },
    configuration: {
      gap: 20,
      backgroundColor: "#111827",
      openFirstByDefault: true,
      theme: "dark",
    },
    items: [
      {
        id: "1",
        title: "Dark theme with first item open",
        description:
          "<p>This demonstrates the dark theme combined with the <code>openFirstByDefault</code> feature.</p><p>The first accordion starts <strong>expanded automatically</strong>.</p>",
      },
      {
        id: "2",
        title: "Custom gap spacing",
        description:
          "<p>Notice the increased gap spacing (<strong>20px</strong>) between accordion items, providing better visual separation in dark mode.</p>",
      },
      {
        id: "3",
        title: "Consistent dark styling",
        description:
          "<p>All accordion elements maintain consistent dark theme styling including:</p><ul><li>Borders</li><li>Backgrounds</li><li>Text colors</li></ul>",
      },
    ],
  },
  parameters: {
    docs: {
      description: {
        story:
          "Dark theme SEO FAQ with the first item open by default, demonstrating both dark theme and openFirstByDefault features together.",
      },
    },
  },
};

export const RichHTMLContent: Story = {
  args: {
    widgetHeader: {
      title: "SEO FAQ with Rich HTML Content",
      subTitle: "Showcasing various HTML elements",
    },
    configuration: {
      gap: 16,
      backgroundColor: "#ffffff",
      theme: "light",
    },
    items: [
      {
        id: "1",
        title: "What HTML elements are supported?",
        description: `
          <div>
            <p>This SEO FAQ component supports various HTML elements for rich content:</p>
            <h4>Text Formatting</h4>
            <p><strong>Bold text</strong>, <em>italic text</em>, <u>underlined text</u>, and <code>inline code</code>.</p>
            <h4>Lists</h4>
            <ul>
              <li>Unordered list item 1</li>
              <li>Unordered list item 2</li>
            </ul>
            <ol>
              <li>Ordered list item 1</li>
              <li>Ordered list item 2</li>
            </ol>
          </div>
        `,
      },
      {
        id: "2",
        title: "Can I include links?",
        description: `
          <p>Yes! You can include <a href="https://example.com" target="_blank" rel="noopener noreferrer">external links</a> in your FAQ content.</p>
          <p>Links can be styled and will be clickable within the accordion content.</p>
        `,
      },
      {
        id: "3",
        title: "How about tables?",
        description: `
          <p>Tables are also supported:</p>
          <table style="width: 100%; border-collapse: collapse; margin-top: 8px;">
            <thead>
              <tr>
                <th style="border: 1px solid #ddd; padding: 8px; text-align: left;">Feature</th>
                <th style="border: 1px solid #ddd; padding: 8px; text-align: left;">Supported</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td style="border: 1px solid #ddd; padding: 8px;">HTML Content</td>
                <td style="border: 1px solid #ddd; padding: 8px;">✅ Yes</td>
              </tr>
              <tr>
                <td style="border: 1px solid #ddd; padding: 8px;">SEO Friendly</td>
                <td style="border: 1px solid #ddd; padding: 8px;">✅ Yes</td>
              </tr>
            </tbody>
          </table>
        `,
      },
    ],
  },
  parameters: {
    docs: {
      description: {
        story:
          "SEO FAQ demonstrating rich HTML content support including various formatting, lists, links, and tables.",
      },
    },
  },
};

export const AllHTMLTags: Story = {
  args: {
    widgetHeader: {
      title: "All Supported HTML Tags",
      subTitle: "Complete showcase of HTML elements",
    },
    configuration: {
      gap: 16,
      backgroundColor: "#ffffff",
      openFirstByDefault: true,
      theme: "light",
    },
    items: [
      {
        id: "1",
        title: "All HTML Tags Showcase",
        description: `
<h1>Heading 1</h1>
<h2>Heading 2</h2>
<h3>Heading 3</h3>
<h4>Heading 4</h4>
<h5>Heading 5</h5>
<h6>Heading 6</h6>

<p>This is a <strong>paragraph</strong> with <em>italic text</em>, <b>bold text</b>, <i>italicized</i>, <u>underlined</u>, and <mark>highlighted</mark> content.</p>

<p>Here is an <a href="https://www.cars24.com">anchor link</a> that should be styled in brand blue color.</p>

<p>Inline <code>code snippet</code> looks like this.</p>

<pre><code>// Code block
function hello() {
  console.log("Hello World!");
}</code></pre>

<blockquote>This is a blockquote. It should have a left border and italic styling.</blockquote>

<h4>Unordered List (ul)</h4>
<ul>
  <li>First item</li>
  <li>Second item</li>
  <li>Third item with <a href="#">a link</a></li>
</ul>

<h4>Ordered List (ol)</h4>
<ol>
  <li>Step one</li>
  <li>Step two</li>
  <li>Step three</li>
</ol>

<h4>Nested List</h4>
<ul>
  <li>Parent item 1
    <ul>
      <li>Child item 1.1</li>
      <li>Child item 1.2</li>
    </ul>
  </li>
  <li>Parent item 2</li>
</ul>

<h4>Table</h4>
<table>
  <thead>
    <tr>
      <th>Feature</th>
      <th>Status</th>
      <th>Notes</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>HTML Support</td>
      <td>✅ Yes</td>
      <td>Full HTML rendering</td>
    </tr>
    <tr>
      <td>SEO Friendly</td>
      <td>✅ Yes</td>
      <td>Crawlable content</td>
    </tr>
    <tr>
      <td>Dark Theme</td>
      <td>✅ Yes</td>
      <td>Automatic styling</td>
    </tr>
  </tbody>
</table>

<hr />

<p><small>This is small text.</small></p>
<p><sub>Subscript</sub> and <sup>Superscript</sup> text.</p>
<p><s>Strikethrough text</s> and <del>deleted text</del>.</p>
<p><abbr title="Abbreviation">ABBR</abbr> with title attribute.</p>
                `,
      },
    ],
  },
  parameters: {
    docs: {
      description: {
        story:
          "Complete showcase of all supported HTML tags including headings, paragraphs, lists, tables, code blocks, blockquotes, and more.",
      },
    },
  },
};

export const AllHTMLTagsDark: Story = {
  args: {
    widgetHeader: {
      title: "All Supported HTML Tags (Dark)",
      subTitle: "Complete showcase in dark theme",
    },
    configuration: {
      gap: 16,
      backgroundColor: "#1f2937",
      openFirstByDefault: true,
      theme: "dark",
    },
    items: [
      {
        id: "1",
        title: "All HTML Tags Showcase - Dark Theme",
        description: `
<h1>Heading 1</h1>
<h2>Heading 2</h2>
<h3>Heading 3</h3>
<h4>Heading 4</h4>
<h5>Heading 5</h5>
<h6>Heading 6</h6>

<p>This is a <strong>paragraph</strong> with <em>italic text</em>, <b>bold text</b>, <i>italicized</i>, <u>underlined</u>, and <mark>highlighted</mark> content.</p>

<p>Here is an <a href="https://www.cars24.com">anchor link</a> that should be styled in brand blue color.</p>

<p>Inline <code>code snippet</code> looks like this.</p>

<pre><code>// Code block
function hello() {
  console.log("Hello World!");
}</code></pre>

<blockquote>This is a blockquote. It should have a left border and italic styling.</blockquote>

<h4>Unordered List (ul)</h4>
<ul>
  <li>First item</li>
  <li>Second item</li>
  <li>Third item with <a href="#">a link</a></li>
</ul>

<h4>Ordered List (ol)</h4>
<ol>
  <li>Step one</li>
  <li>Step two</li>
  <li>Step three</li>
</ol>

<h4>Nested List</h4>
<ul>
  <li>Parent item 1
    <ul>
      <li>Child item 1.1</li>
      <li>Child item 1.2</li>
    </ul>
  </li>
  <li>Parent item 2</li>
</ul>

<h4>Table</h4>
<table>
  <thead>
    <tr>
      <th>Feature</th>
      <th>Status</th>
      <th>Notes</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>HTML Support</td>
      <td>✅ Yes</td>
      <td>Full HTML rendering</td>
    </tr>
    <tr>
      <td>SEO Friendly</td>
      <td>✅ Yes</td>
      <td>Crawlable content</td>
    </tr>
    <tr>
      <td>Dark Theme</td>
      <td>✅ Yes</td>
      <td>Automatic styling</td>
    </tr>
  </tbody>
</table>

<hr />

<p><small>This is small text.</small></p>
<p><sub>Subscript</sub> and <sup>Superscript</sup> text.</p>
<p><s>Strikethrough text</s> and <del>deleted text</del>.</p>
<p><abbr title="Abbreviation">ABBR</abbr> with title attribute.</p>
                `,
      },
    ],
  },
  parameters: {
    docs: {
      description: {
        story: "Complete showcase of all supported HTML tags in dark theme.",
      },
    },
  },
};

export const WithLeadingIcons: Story = {
  args: {
    widgetHeader: {
      title: "SEO FAQ with Leading Icons",
      cta: {
        text: "View all",
        redirection: {
          action: "DEEP_LINK",
          data: {
            url: "https://www.cars24.com/faq/",
          },
          ga: {},
        },
      },
    },
    configuration: {
      gap: 16,
      backgroundColor: "#ffffff",
      theme: "light",
    },
    items: [
      {
        id: "1",
        title: "Vehicle Information & Specifications",
        description: `
          <p>Get <strong>detailed information</strong> about vehicle specifications, history, and condition reports.</p>
          <ul>
            <li>Complete vehicle history</li>
            <li>Technical specifications</li>
            <li>Condition assessment reports</li>
          </ul>
          <p>Our comprehensive reports include <a href="#">everything you need to know</a>.</p>
        `,
        leadingIcon: "car-filled",
        leadingIconColor: "#3C8BFB",
      },
      {
        id: "2",
        title: "Flexible Financing Options",
        description: `
          <p>Explore <em>flexible financing options</em> with competitive rates:</p>
          <ul>
            <li><strong>Low interest rates</strong> starting from 6.9%</li>
            <li>Flexible payment terms up to 7 years</li>
            <li>Quick approval process</li>
          </ul>
          <p>We offer various payment plans to suit your <strong>budget and needs</strong>.</p>
        `,
        leadingIcon: "wallet-outline",
        leadingIconColor: "#4CAF50",
      },
      {
        id: "3",
        title: "Comprehensive Warranty Coverage",
        description: `
          <p>Learn about our <strong>comprehensive warranty coverage</strong> and protection plans:</p>
          <ol>
            <li>Standard 6-month warranty on all vehicles</li>
            <li>Extended warranty options available</li>
            <li>24/7 roadside assistance included</li>
          </ol>
          <p>We provide <a href="#">extended warranty options</a> for peace of mind.</p>
        `,
        leadingIcon: "shield-checkmark-outline",
        leadingIconColor: "#FF9800",
      },
      {
        id: "4",
        title: "Convenient Delivery & Pickup Services",
        description: `
          <p>We offer <strong>convenient home delivery</strong> and pickup services:</p>
          <ul>
            <li>Free home delivery within city limits</li>
            <li>Flexible scheduling options</li>
            <li>Professional and courteous staff</li>
          </ul>
          <p>Schedule a time that <em>works best for you</em>, and we'll handle the rest.</p>
        `,
        leadingIcon: "location-outline",
        leadingIconColor: "#F44336",
      },
    ],
  },
  parameters: {
    docs: {
      description: {
        story:
          "SEO FAQ component with leading icons and custom colors, demonstrating rich HTML content with visual categorization.",
      },
    },
  },
};

export const WithLeadingIconsDarkTheme: Story = {
  args: {
    widgetHeader: {
      title: "SEO FAQ with Icons - Dark Theme",
    },
    configuration: {
      gap: 16,
      backgroundColor: "#1f2937",
      theme: "dark",
      openFirstByDefault: true,
    },
    items: [
      {
        id: "1",
        title: "Account Management & Settings",
        description: `
          <p>Manage your <strong>account settings</strong>, preferences, and personal information:</p>
          <ul>
            <li>Update profile information</li>
            <li>Change security settings</li>
            <li>Manage notification preferences</li>
          </ul>
          <p>Update your profile and <a href="#">security settings</a> anytime.</p>
        `,
        leadingIcon: "person-circle-outline",
        leadingIconColor: "#60A5FA",
      },
      {
        id: "2",
        title: "Payment Methods & Billing",
        description: `
          <p>Add, remove, or update your <strong>payment methods</strong>:</p>
          <ul>
            <li>Credit and debit cards</li>
            <li>Digital wallets (Apple Pay, Google Pay)</li>
            <li>Bank transfers and UPI</li>
          </ul>
          <p>We support <em>multiple payment options</em> for your convenience.</p>
        `,
        leadingIcon: "card-outline",
        leadingIconColor: "#34D399",
      },
      {
        id: "3",
        title: "24/7 Customer Support",
        description: `
          <p>Our <strong>support team</strong> is available 24/7 to assist you:</p>
          <ol>
            <li>Phone support: <a href="tel:1800-123-4567">1800-123-4567</a></li>
            <li>Email support: <a href="mailto:support@example.com">support@example.com</a></li>
            <li>Live chat available on website</li>
          </ol>
          <p>Contact us for <em>immediate help</em> with any questions.</p>
        `,
        leadingIcon: "chatbubble-ellipses-outline",
        leadingIconColor: "#FBBF24",
      },
    ],
  },
  parameters: {
    docs: {
      description: {
        story:
          "SEO FAQ component with leading icons in dark theme, showcasing how icons enhance visual hierarchy with rich HTML content in dark mode.",
      },
    },
  },
};

export const MixedWithAndWithoutIcons: Story = {
  args: {
    widgetHeader: {
      title: "Mixed SEO FAQ Items",
    },
    configuration: {
      gap: 16,
      backgroundColor: "#ffffff",
      theme: "light",
    },
    items: [
      {
        id: "1",
        title: "Featured: Premium Services & Benefits",
        description: `
          <p>Explore our <strong>premium services</strong> with exclusive benefits:</p>
          <ul>
            <li>Priority customer support</li>
            <li>Exclusive deals and offers</li>
            <li>Early access to new features</li>
          </ul>
          <p><a href="#">Upgrade your experience</a> today!</p>
        `,
        leadingIcon: "star-outline",
        leadingIconColor: "#FFD700",
      },
      {
        id: "2",
        title: "How does the basic plan work?",
        description: `
          <p>The <strong>basic plan</strong> includes all essential features at no cost:</p>
          <ul>
            <li>Access to core features</li>
            <li>Standard customer support</li>
            <li>Regular updates</li>
          </ul>
          <p>Perfect for <em>getting started</em> with our platform.</p>
        `,
      },
      {
        id: "3",
        title: "Special: Limited Time Promotional Offers",
        description: `
          <p>Take advantage of our <strong>limited time</strong> promotional offers:</p>
          <ol>
            <li>Save up to <strong>30%</strong> on annual plans</li>
            <li>Get 3 months free with yearly subscription</li>
            <li>Exclusive bundle discounts available</li>
          </ol>
          <p><a href="#">View all offers</a> before they expire!</p>
        `,
        leadingIcon: "pricetag-outline",
        leadingIconColor: "#E91E63",
      },
      {
        id: "4",
        title: "What are the system requirements?",
        description: `
          <p>Our platform works on <strong>all modern browsers</strong> and devices:</p>
          <ul>
            <li>Chrome, Firefox, Safari, Edge (latest versions)</li>
            <li>iOS 12+ and Android 8+</li>
            <li>No special software required</li>
          </ul>
          <p>Compatible with <em>desktop, tablet, and mobile</em> devices.</p>
        `,
      },
    ],
  },
  parameters: {
    docs: {
      description: {
        story:
          "SEO FAQ component demonstrating mixed items with rich HTML content - some with leading icons for emphasis and others without.",
      },
    },
  },
};
