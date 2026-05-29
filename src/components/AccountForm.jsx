import { useState } from 'react';
import { Alert, Box, Button, Card, CardContent, Container, Stack, Typography } from '@mui/material';
import AccountBalanceIcon from '@mui/icons-material/AccountBalance';
import FormField from './FormField';
import { validateForm } from '../utils/validation';

const ACCOUNT_TYPES = [
  { value: 'checking', label: 'Business Checking' },
  { value: 'savings', label: 'Business Savings' },
  { value: 'treasury', label: 'Treasury Management' },
];

const initialForm = {
  companyName: '',
  taxId: '',
  contactEmail: '',
  accountType: 'checking',
  initialDeposit: '',
};

/**
 * AccountForm component
 *
 * Renders a form for creating a new business account. Handles form state,
 * validation, and submission. On successful submission, calls onAccountCreated.
 *
 * @component
 * @param {Object} props
 * @param {Function} props.onAccountCreated - Callback fired when form is successfully submitted
 *                                              Receives form data and generated account details
 *
 * @example
 * <AccountForm onAccountCreated={handleAccountCreated} />
 */
export default function AccountForm({ onAccountCreated }) {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});

  const handleChange = (field) => (event) => {
    setForm((prev) => ({ ...prev, [field]: event.target.value }));
    // Clear error for this field when user starts typing
    setErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    const validationErrors = validateForm(form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    // Form is valid - invoke callback with form data
    const typeLabel = ACCOUNT_TYPES.find((t) => t.value === form.accountType)?.label;
    onAccountCreated({
      companyName: form.companyName.trim(),
      accountType: typeLabel,
      contactEmail: form.contactEmail.trim(),
      initialDeposit: parseFloat(form.initialDeposit),
      openedAt: new Date().toLocaleString(),
    });
  };

  const handleReset = () => {
    setForm(initialForm);
    setErrors({});
  };

  return (
    <Box sx={{ minHeight: '100vh', py: 6 }}>
      <Container maxWidth="sm">
        {/* Header */}
        <Stack spacing={1} alignItems="center" mb={4}>
          <AccountBalanceIcon color="primary" sx={{ fontSize: 48 }} />
          <Typography variant="h4" fontWeight={600} textAlign="center">
            Open a business account
          </Typography>
          <Typography color="text.secondary" textAlign="center">
            Complete the form to register a new commercial banking account.
          </Typography>
        </Stack>

        {/* Form Card */}
        <Card elevation={2}>
          <CardContent sx={{ p: { xs: 3, sm: 4 } }}>
            <Box component="form" onSubmit={handleSubmit} noValidate>
              <Stack spacing={3}>
                <Alert severity="info" variant="outlined">
                  This is a sample app — no data is sent to a server.
                </Alert>

                <FormField
                  label="Company name"
                  value={form.companyName}
                  onChange={handleChange('companyName')}
                  error={errors.companyName}
                  required
                />

                <FormField
                  label="Employer ID (EIN)"
                  placeholder="12-3456789"
                  value={form.taxId}
                  onChange={handleChange('taxId')}
                  error={errors.taxId}
                  helperText="Federal tax ID for your business"
                  required
                />

                <FormField
                  type="email"
                  label="Primary contact email"
                  value={form.contactEmail}
                  onChange={handleChange('contactEmail')}
                  error={errors.contactEmail}
                  required
                />

                <FormField
                  type="select"
                  label="Account type"
                  value={form.accountType}
                  onChange={handleChange('accountType')}
                  options={ACCOUNT_TYPES}
                  required
                />

                <FormField
                  type="number"
                  label="Initial deposit"
                  value={form.initialDeposit}
                  onChange={handleChange('initialDeposit')}
                  error={errors.initialDeposit}
                  helperText="Minimum $500"
                  startAdornment="$"
                  inputProps={{ min: 0, step: '0.01' }}
                  required
                />

                <Button type="submit" variant="contained" size="large" fullWidth>
                  Create account
                </Button>
              </Stack>
            </Box>
          </CardContent>
        </Card>
      </Container>
    </Box>
  );
}
