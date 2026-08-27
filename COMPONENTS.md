# Component Architecture

This document describes the component structure and data flow for the Business Account Demo.

## Components

### `App` (src/App.jsx)
**Purpose:** Main application component managing the workflow state

**Responsibility:**
- Manages account creation state (form view vs. success view)
- Orchestrates component transitions
- Generates account numbers on successful submission

**Props:** None

**State:**
- `createdAccount` (null | Object) - Stores created account data

**Data Flow:**
```
AccountForm (onAccountCreated)
    ↓
  App.handleAccountCreated()
    ↓
  SuccessScreen (onReset)
    ↓
  App.handleReset() → back to AccountForm
```

---

### `AccountForm` (src/components/AccountForm.jsx)
**Purpose:** Renders the business account creation form

**Responsibility:**
- Collects user input for account creation
- Validates form data
- Manages form state and validation errors
- Invokes callback on successful submission

**Props:**
- `onAccountCreated` (Function) - Called when form is submitted successfully with validated data

**State:**
- `form` (Object) - Form field values
- `errors` (Object) - Validation error messages

**Form Fields:**
- Company name (text, required)
- Employer ID / EIN (text, required, format: XX-XXXXXXX)
- Primary contact email (email, required)
- Account type (select, required) - Checking, Savings, or Treasury Management
- Initial deposit (number, required, min: $500)

**Validation:** Uses `validateForm()` from utils/validation.js

---

### `SuccessScreen` (src/components/SuccessScreen.jsx)
**Purpose:** Displays account creation success confirmation

**Responsibility:**
- Shows account details in a formatted display
- Provides option to create another account

**Props:**
- `account` (Object) - Created account data
  - `accountNumber` (string) - Generated account number
  - `companyName` (string)
  - `accountType` (string)
  - `contactEmail` (string)
  - `initialDeposit` (number)
  - `openedAt` (string)
- `onReset` (Function) - Called when user wants to create another account

---

### `FormField` (src/components/FormField.jsx)
**Purpose:** Reusable form input component supporting multiple field types

**Responsibility:**
- Abstracts Material UI TextField and Select components
- Handles error display and validation states
- Supports common input types (text, email, number, select)

**Props:**
- `type` (string, default: 'text') - 'text', 'email', 'number', or 'select'
- `label` (string, required) - Field label
- `value` (string, required) - Current field value
- `onChange` (Function, required) - Change handler
- `error` (string) - Error message (presence indicates error state)
- `helperText` (string) - Helper text below field
- `required` (boolean, default: false)
- `fullWidth` (boolean, default: true)
- `options` (Array) - For select type: [{value, label}, ...]
- `placeholder` (string) - Placeholder text
- `startAdornment` (string) - Text/icon at field start (e.g., "$")
- `inputProps` (Object) - Additional input attributes

**Example:**
```jsx
<FormField
  type="email"
  label="Email"
  value={email}
  onChange={handleChange}
  error={errors.email}
  helperText="We'll use this for notifications"
  required
/>
```

---

## Utilities

### `validation.js` (src/utils/validation.js)

**`validateForm(form)`**
- Validates entire form object against VALIDATION_RULES
- Returns object with field names as keys and error messages as values
- Used by AccountForm on submission

**`validateField(field, value)`**
- Validates single field value
- Returns error message string or undefined
- Could be used for real-time field validation

**Validation Rules:**
- **companyName:** Required (non-empty)
- **taxId:** Format must match XX-XXXXXXX
- **contactEmail:** Valid email format
- **initialDeposit:** Valid number ≥ 0, minimum $500

---

### `formatting.js` (src/utils/formatting.js)

**`formatCurrency(value)`**
- Formats number as USD currency using Intl.NumberFormat
- Returns "—" for invalid values
- Used in SuccessScreen to display opening balance

**`generateAccountNumber()`**
- Generates unique demo account number
- Format: BUS-XXXX-XXXXXX
- Combines random alphanumeric + timestamp for uniqueness

---

## Folder Structure

```
src/
├── components/
│   ├── AccountForm.jsx      # Form for account creation
│   ├── FormField.jsx        # Reusable form input component
│   └── SuccessScreen.jsx    # Success confirmation screen
├── utils/
│   ├── formatting.js        # Currency and account number utilities
│   └── validation.js        # Form validation logic
├── App.jsx                  # Main app component
└── main.jsx                 # Entry point
```

---

## Adding New Features

### To add a new form field:
1. Add validation rule to `VALIDATION_RULES` in `validation.js`
2. Add field to `initialForm` in `AccountForm.jsx`
3. Add `<FormField>` component in the form
4. Update account data display in `SuccessScreen.jsx` if needed

### To add validation:
1. Define rule in `VALIDATION_RULES`
2. Export function from `validation.js` if needed
3. Call `validateForm()` or `validateField()` as appropriate

### To add a new screen/view:
1. Create component in `components/` with clear responsibility
2. Add state to `App.jsx` to manage transitions
3. Define callbacks for communication back to App

---

## Testing Considerations

### Unit Tests (by component):
- `FormField`: Verify all input types render correctly
- `validation.js`: Test each validation rule individually
- `formatting.js`: Test currency and account number formatting

### Integration Tests:
- `AccountForm`: Test complete form submission flow
- `App`: Test state transitions between form and success screens

### E2E Tests:
- Complete user journey: form → submission → success → reset → form
