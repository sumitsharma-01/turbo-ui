# Login Component

A flexible login modal with structured form handling and internal state management.

## Features

- 📋 **Title Prop** - Display title at the top of the form
- ❌ **Auto Close** - Close icon with internal handling
- 📞 **Phone Input** - With country code display (using TextInput)
- ✉️ **Email Input** - Email validation support (using TextInput)
- ✅ **Optional Checkbox** - For WhatsApp/marketing consent (using Checkbox)
- 🎯 **Button CTA** - Configurable variant, disabled, loading states (using Button)
- 🔒 **Auto Validation** - Country-specific phone validation (UAE: 9 digits, India: 10 digits, Australia: 9 digits)
- 🚫 **Smart Disabled State** - Button automatically disabled until input is valid
- 🌐 **Social Login Buttons** - Optional social login with Truecaller, Google, Apple, Facebook (uses `@cspl/social-button`)
  - Single button: Shows with text (e.g., "Continue with Truecaller")
  - Multiple buttons: Shows as icon-only buttons in a row
  - Accepts image URLs for icons
- ➗ **OR Divider** - Optional "OR" divider before social login buttons
- 📄 **Terms & Conditions** - Optional bottom text with auto-styled links
  - Supports full JSX/React nodes
  - Auto-styles `<p>` tags (gray, small text)
  - Auto-styles `<a>` tags (brand blue, underlined, with hover effect)
- 📊 **Form Values** - Return data via onChange/onSubmit handlers
- 🎨 **Banner Layout** - Optional banner image on the left
- 📱 **Responsive** - Banner hidden on mobile
- 🧩 **CSPL Components** - Uses existing TextInput, Button, Checkbox components
- 🔢 **OTP Screen** - Built-in OTP verification with 4 or 6 digit support
  - Auto-switch from login to OTP screen
  - Configurable retry timer
  - Auto-focus and paste support
  - Dash separator between digits
- 📐 **Fixed Dimensions** - Modal width: 720px, height: 424px

## Installation

```bash
npm install @cspl/login
```

## Usage

### Basic Phone Login (UAE)

```tsx
import Login from "@cspl/login";
import { useState } from "react";

function App() {
  const [isOpen, setIsOpen] = useState(false);
  const [phone, setPhone] = useState("");

  return (
    <>
      <button onClick={() => setIsOpen(true)}>Login</button>

      <Login
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        title="Login or sign up"
        loginScreen={{
          input: {
            type: "phone",
            value: phone,
            countryCode: {
              code: "AE",
              dialCode: "+971",
            },
            placeholder: "99998 99999",
          },
          button: {
            title: "Get OTP",
            variant: "primary",
            // Note: Button is automatically disabled based on validation
          },
          onSubmit: (data) => {
            console.log("Phone:", data.phone);
            console.log("Country:", data.countryCode);
            // Navigate to OTP screen or call API
          },
          onChange: (data) => {
            setPhone(data.phone || "");
          },
        }}
        bannerImage={{
          url: "https://static-cdn.cars24.com/prod/cms/...",
          alt: "Cars24",
          type: "image",
        }}
      />
    </>
  );
}
```

### Email Login (Australia)

```tsx
<Login
  isOpen={isOpen}
  onClose={() => setIsOpen(false)}
  title="Login or sign up"
  loginScreen={{
    input: {
      type: "email",
      value: email,
      placeholder: "name@email.com",
    },
    button: {
      title: "Get OTP",
      variant: "primary",
      // Note: Button is automatically disabled until valid email
    },
    onSubmit: (data) => {
      console.log("Email:", data.email);
    },
    onChange: (data) => {
      setEmail(data.email || '');
    },
  }}
  bannerImage={{...}}
/>
```

### With WhatsApp Checkbox

```tsx
<Login
  isOpen={isOpen}
  onClose={() => setIsOpen(false)}
  title="Login or sign up"
  loginScreen={{
    input: {
      type: "phone",
      value: phone,
      countryCode: { code: "IN", dialCode: "+91" },
    },
    checkbox: {
      title: "Get updates on",
      linkText: "WhatsApp",
      linkUrl: "#",
      checked: whatsappChecked,
    },
    button: {
      title: "Get OTP",
      variant: "primary",
    },
    onSubmit: (data) => {
      console.log("Phone:", data.phone);
      console.log("WhatsApp consent:", data.checkboxChecked);
    },
    onChange: (data) => {
      if (data.phone !== undefined) setPhone(data.phone);
      if (data.checkboxChecked !== undefined) setWhatsappChecked(data.checkboxChecked);
    },
  }}
  bannerImage={{...}}
/>
```

### With Single Social Login (Text Button)

```tsx
<Login
  isOpen={isOpen}
  onClose={() => setIsOpen(false)}
  title="Login or sign up"
  loginScreen={{
    input: {
      type: "phone",
      value: phone,
      countryCode: { code: "IN", dialCode: "+91" },
    },
    button: { title: "Get OTP", variant: "primary" },
    showOr: true, // Show "OR" divider
    socialButtons: [
      {
        provider: "truecaller",
        leftIcon: {
          url: "https://example.com/truecaller-icon.png",
          alt: "Truecaller",
          type: "image",
        },
        text: "Continue with Truecaller", // Text shown for single button
        onClick: () => console.log("Truecaller login"),
      },
    ],
    onSubmit: (data) => console.log(data),
  }}
/>
```

### With Multiple Social Logins (Icon-Only)

```tsx
<Login
  isOpen={isOpen}
  onClose={() => setIsOpen(false)}
  title="Login or sign up"
  loginScreen={{
    input: { type: "email", value: email, placeholder: "name@email.com" },
    button: { title: "Get OTP", variant: "primary" },
    showOr: true, // Show "OR" divider
    socialButtons: [
      {
        provider: "apple",
        leftIcon: {
          url: "https://example.com/apple-icon.png",
          alt: "Apple",
          type: "image",
        },
        onClick: () => console.log("Apple login"),
      },
      {
        provider: "google",
        leftIcon: {
          url: "https://developers.google.com/identity/images/g-logo.png",
          alt: "Google",
          type: "image",
        },
        onClick: () => console.log("Google login"),
      },
      {
        provider: "facebook",
        leftIcon: {
          url: "https://example.com/facebook-icon.png",
          alt: "Facebook",
          type: "image",
        },
        onClick: () => console.log("Facebook login"),
      },
    ],
    onSubmit: (data) => console.log(data),
  }}
/>
```

### With Terms and Conditions

```tsx
<Login
  isOpen={isOpen}
  onClose={() => setIsOpen(false)}
  title="Login or sign up"
  loginScreen={{
    input: {
      type: "phone",
      value: phone,
      countryCode: { code: "AE", dialCode: "+971" },
    },
    button: { title: "Get OTP", variant: "primary" },
    onSubmit: (data) => console.log(data),
  }}
  termsText={
    <p>
      By continuing, you agree to our{" "}
      <a href="/terms" target="_blank" rel="noopener noreferrer">
        Terms of service
      </a>{" "}
      &{" "}
      <a href="/privacy" target="_blank" rel="noopener noreferrer">
        Privacy policy
      </a>
      .
    </p>
  }
/>
```

**Terms Text Styling:**

- Paragraph tags: Small text, gray color (`text-sm text-slate-500`)
- Link tags: Brand blue color with underline, hover state
- Centered at the bottom of the modal
- Supports full JSX/React nodes

### With Loading State

```tsx
const [isLoading, setIsLoading] = useState(false);

<Login
  {...props}
  loginScreen={{
    input: {...},
    button: {
      title: "Get OTP",
      variant: "primary",
      isLoading: isLoading,
      loadingText: "Sending...",
    },
    onSubmit: async (data) => {
      setIsLoading(true);
      await sendOTP(data.phone);
      setIsLoading(false);
    },
  }}
/>
```

### With Error State

```tsx
const [hasError, setHasError] = useState(false);

<Login
  {...props}
  loginScreen={{
    input: {
      type: "phone",
      value: phone,
      error: hasError,
      errorText: "Please enter a valid phone number",
      countryCode: {...},
    },
    button: {...},
    onSubmit: (data) => {
      if (!data.phone || data.phone.length < 5) {
        setHasError(true);
        return;
      }
      // Proceed with OTP
    },
  }}
/>
```

## Props

### LoginProps

| Prop          | Type              | Required | Description                                         |
| ------------- | ----------------- | -------- | --------------------------------------------------- |
| `isOpen`      | `boolean`         | ✅       | Modal visibility                                    |
| `onClose`     | `() => void`      | ✅       | Close handler                                       |
| `title`       | `string`          | ✅       | Title displayed at top                              |
| `loginScreen` | `LoginScreen`     | ✅       | Login screen config                                 |
| `bannerImage` | `Media`           | ❌       | Optional banner                                     |
| `termsText`   | `React.ReactNode` | ❌       | Terms and conditions text (supports JSX with links) |
| `className`   | `string`          | ❌       | Custom className                                    |
| `width`       | `string`          | ❌       | Modal width (default: "880px")                      |

### LoginScreen

| Prop            | Type                              | Required | Description                                                |
| --------------- | --------------------------------- | -------- | ---------------------------------------------------------- |
| `input`         | `InputConfig`                     | ✅       | Input field config                                         |
| `checkbox`      | `CheckboxConfig`                  | ❌       | Optional checkbox                                          |
| `button`        | `ButtonCTA`                       | ✅       | Submit button config                                       |
| `showOr`        | `boolean`                         | ❌       | Show "OR" divider before social buttons                    |
| `socialButtons` | `SocialButton[]`                  | ❌       | Social login buttons (Truecaller, Google, Apple, Facebook) |
| `onSubmit`      | `(data: LoginScreenData) => void` | ✅       | Form submit handler                                        |
| `onChange`      | `(data: LoginScreenData) => void` | ❌       | Real-time change handler                                   |

### InputConfig

| Prop                    | Type                                                                                 | Required | Description                                                |
| ----------------------- | ------------------------------------------------------------------------------------ | -------- | ---------------------------------------------------------- |
| `type`                  | `"phone" \| "email"`                                                                 | ✅       | Input type                                                 |
| `value`                 | `string`                                                                             | ❌       | Input value                                                |
| `label`                 | `string`                                                                             | ❌       | Input label (e.g., "Enter phone number")                   |
| `placeholder`           | `string`                                                                             | ❌       | Placeholder text                                           |
| `error`                 | `boolean`                                                                            | ❌       | Error state                                                |
| `errorText`             | `string`                                                                             | ❌       | Error message                                              |
| `countryCode`           | `CountryCode`                                                                        | ❌       | Required for phone type (displays flag + dial code)        |
| `validate`              | `(value: string, countryCode?: CountryCode) => { valid: boolean; message?: string }` | ❌       | Custom validation function (overrides internal validation) |
| `enableCountrySelector` | `boolean`                                                                            | ❌       | Enable/disable country selector (default: false)           |

### CountryCode

| Prop       | Type     | Required | Description                                                                      |
| ---------- | -------- | -------- | -------------------------------------------------------------------------------- |
| `code`     | `string` | ✅       | Country code (e.g., "AE", "IN", "AU")                                            |
| `dialCode` | `string` | ✅       | Dial code (e.g., "+971", "+91", "+61")                                           |
| `flag`     | `string` | ❌       | Icon name for flag (e.g., "uae-flag", currently "android-filled" as placeholder) |

### CheckboxConfig

| Prop       | Type      | Required | Description                  |
| ---------- | --------- | -------- | ---------------------------- |
| `title`    | `string`  | ✅       | Checkbox label               |
| `checked`  | `boolean` | ❌       | Checked state                |
| `linkText` | `string`  | ❌       | Link text (e.g., "WhatsApp") |
| `linkUrl`  | `string`  | ❌       | Link URL                     |

### SocialButton

| Prop       | Type                                                | Required | Description                                                                  |
| ---------- | --------------------------------------------------- | -------- | ---------------------------------------------------------------------------- |
| `provider` | `"truecaller" \| "google" \| "facebook" \| "apple"` | ✅       | Social provider identifier                                                   |
| `leftIcon` | `Media`                                             | ❌       | Icon media object (url, type, alt) - defaults to Google logo                 |
| `text`     | `string`                                            | ❌       | Button text (shown only for single button, e.g., "Continue with Truecaller") |
| `onClick`  | `() => void`                                        | ✅       | Click handler                                                                |

**Behavior:**

- Uses `@cspl/social-button` component for consistent styling
- **Single button** (length = 1):
  - Displays as a full-width button with icon + text
  - Size: `large`
- **Multiple buttons** (length > 1):
  - Displays as equal-width icon-only buttons spanning full width
  - Each button takes equal space (`flex-1`)
  - Distributed evenly across the container
  - Icon-only display (text prop ignored)
  - Size: `medium`

**Note:**

- `leftIcon` is optional and defaults to Google logo (https://developers.google.com/identity/images/g-logo.png) if not provided
- Should be a `Media` object with `url`, `type`, and `alt` properties
- Icon will be displayed as 20x20px image

### ButtonCTA

| Prop          | Type                                     | Required | Description                                                              |
| ------------- | ---------------------------------------- | -------- | ------------------------------------------------------------------------ |
| `title`       | `string`                                 | ✅       | Button text                                                              |
| `variant`     | `"primary" \| "secondary" \| "tertiary"` | ❌       | Button variant (default: "primary")                                      |
| `disabled`    | `boolean`                                | ❌       | Explicitly disable button (overrides automatic validation-based disable) |
| `isLoading`   | `boolean`                                | ❌       | Loading state                                                            |
| `loadingText` | `string`                                 | ❌       | Loading text                                                             |

**Note:** The button is automatically disabled based on input validation. Set `disabled: true` to explicitly disable it regardless of validation state.

### LoginScreenData (Returned)

| Prop              | Type          | Description                        |
| ----------------- | ------------- | ---------------------------------- |
| `phone`           | `string`      | Phone number (if type is "phone")  |
| `email`           | `string`      | Email address (if type is "email") |
| `countryCode`     | `CountryCode` | Country code (if type is "phone")  |
| `checkboxChecked` | `boolean`     | Checkbox state                     |

## Layout

The modal uses a horizontal split layout (720px × 424px):

- **Left (360px)**: Banner image (hidden on mobile)
- **Right (360px)**: Title + Form + Close button

## Key Features

### Internal State Management

The component manages form state internally and returns values via handlers:

```tsx
loginScreen={{
  input: { type: "phone", value: phone },
  onSubmit: (data) => {
    // data.phone - current phone value
    // data.countryCode - selected country
    // data.checkboxChecked - checkbox state
  },
  onChange: (data) => {
    // Real-time updates as user types
    setPhone(data.phone || '');
  },
}}
```

### Auto Close Handling

Close icon is automatically rendered and handled internally - no need to wire it up!

### Automatic Validation

The component includes built-in validation rules:

**Phone Numbers:**

- **UAE**: 9 digits starting with 5 (e.g., 501234567)
- **India**: 10 digits starting with 6-9 (e.g., 9876543210)
- **Australia**: 9 digits starting with 4 (e.g., 412345678)

**Email:**

- Standard email format validation (e.g., name@email.com)

**Button State:**
The submit button is automatically disabled when:

- Input field is empty
- Phone number doesn't match country-specific requirements
- Email doesn't match valid email format

You can override this behavior by explicitly setting `button.disabled = true` in props.

### Custom Validation

If you need custom validation logic, provide a `validate` function:

```tsx
loginScreen={{
  input: {
    type: "phone",
    validate: (value, countryCode) => {
      // Your custom validation logic
      if (value.length < 8) {
        return { valid: false, message: "Too short" };
      }
      return { valid: true };
    },
  },
}}
```

### Button Variants

Three variants available:

- `primary` - Blue background (default)
- `secondary` - White with border
- `tertiary` - Transparent with blue text

## Examples

See Storybook for interactive examples:

- **UAE**: Phone with WhatsApp checkbox (no social login)
- **India**: Phone with WhatsApp checkbox + Truecaller button (single social login with text)
- **Australia**: Email + multiple social logins (Apple, Google, Facebook icons)
- **WithError**: Error state handling
- **NoBanner**: Full-width without banner

## License

MIT
