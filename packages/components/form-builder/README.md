# FormBuilder PM Input Guide

Use this document to prepare values for the `FormBuilder` component.

## What You Need To Provide

| Input           | Required | What it is                                                    |
| --------------- | -------- | ------------------------------------------------------------- |
| `schema`        | Yes      | Main form definition (fields, labels, validation, defaults).  |
| `fieldRules`    | No       | Field-to-field interactions (show/hide and disable behavior). |
| `initialValues` | No       | Prefilled values when form opens.                             |
| `primaryCta`    | No       | Main bottom button (usually Submit/Continue).                 |
| `secondaryCta`  | No       | Optional secondary bottom button (Back/Cancel).               |

## Allowed Values: `schema`

### Root level

```json
{
  "id": "any-form-id",
  "fields": []
}
```

### Each field

| Key             | Required | Allowed values                                  |
| --------------- | -------- | ----------------------------------------------- |
| `id`            | Yes      | Unique text id, example: `"phoneNumber"`        |
| `type`          | Yes      | `"text"`, `"textarea"`, `"checkbox"`, `"radio"` |
| `label`         | Yes      | Any user-facing label                           |
| `configuration` | No       | Field behavior/UI values (table below)          |
| `validation`    | No       | Regex validation (table below)                  |

### `configuration` values

| Key           | For field type     | Allowed values                            |
| ------------- | ------------------ | ----------------------------------------- |
| `default`     | all                | `string`, `number`, `boolean`, or `null`  |
| `placeholder` | `text`, `textarea` | Any text                                  |
| `helperText`  | all                | Any text                                  |
| `isRequired`  | all                | `true` / `false`                          |
| `isDisabled`  | all                | `true` / `false`                          |
| `maxLength`   | `text`, `textarea` | Number (example: `10`)                    |
| `rows`        | `textarea`         | Number (example: `3`)                     |
| `options`     | `radio`            | Array of `{ "value": "x", "label": "Y" }` |

### `validation` values

| Key       | Required | Allowed values                         |
| --------- | -------- | -------------------------------------- |
| `regex`   | No       | Regex string, example: `"^[0-9]{10}$"` |
| `message` | No       | Error text shown when regex fails      |

## Allowed Values: `fieldRules`

`fieldRules` should only be used for field-to-field interaction.

### Rule keys

| Key          | What it does                                          |
| ------------ | ----------------------------------------------------- |
| `visibility` | Shows/hides a field based on another field value      |
| `disabled`   | Enables/disables a field based on another field value |

### Condition operators (`when`)

| Operator    | Use case               | Example                                                     |
| ----------- | ---------------------- | ----------------------------------------------------------- |
| `equals`    | Match one value        | `{ "field": "contactMethod", "equals": "phone" }`           |
| `notEquals` | Value should not match | `{ "field": "source", "notEquals": "organic" }`             |
| `in`        | Match any from list    | `{ "field": "contactMethod", "in": ["phone", "whatsapp"] }` |
| `exists`    | Check empty/non-empty  | `{ "field": "email", "exists": true }`                      |
| `any`       | OR between conditions  | `{ "any": [cond1, cond2] }`                                 |
| `all`       | AND between conditions | `{ "all": [cond1, cond2] }`                                 |

## Allowed Values: CTA Buttons

| Key           | Allowed values                           |
| ------------- | ---------------------------------------- |
| `text`        | Any button text, example: `"Submit"`     |
| `variant`     | `"primary"`, `"secondary"`, `"tertiary"` |
| `size`        | `"small"`, `"medium"`, `"large"`         |
| `type`        | `"button"`, `"submit"`, `"reset"`        |
| `disabled`    | `true` / `false`                         |
| `isLoading`   | `true` / `false`                         |
| `loadingText` | Any text                                 |

## Copy-Paste Templates

### 1) `schema`

```json
{
  "id": "demoForm",
  "fields": [
    {
      "id": "acceptTerms",
      "type": "checkbox",
      "label": "Accept terms",
      "configuration": {
        "default": false,
        "helperText": "Enable this to reveal the next question."
      }
    },
    {
      "id": "contactMethod",
      "type": "radio",
      "label": "Preferred contact",
      "configuration": {
        "default": "email",
        "options": [
          { "value": "email", "label": "Email" },
          { "value": "phone", "label": "Phone" }
        ]
      }
    },
    {
      "id": "phoneNumber",
      "type": "text",
      "label": "Phone number",
      "configuration": {
        "placeholder": "Enter 10 digit phone",
        "maxLength": 10
      },
      "validation": {
        "regex": "^[0-9]{10}$",
        "message": "Enter 10 digit phone"
      }
    }
  ]
}
```

### 2) `fieldRules`

```json
{
  "phoneNumber": {
    "visibility": {
      "when": { "field": "contactMethod", "equals": "phone" }
    }
  },
  "notes": {
    "disabled": {
      "when": { "field": "acceptTerms", "equals": false }
    }
  }
}
```

### 3) Optional extras

```json
{
  "initialValues": {
    "acceptTerms": false,
    "contactMethod": "email"
  },
  "primaryCta": {
    "text": "Submit",
    "variant": "primary",
    "size": "large"
  },
  "secondaryCta": {
    "text": "Cancel",
    "variant": "secondary",
    "size": "large"
  }
}
```
