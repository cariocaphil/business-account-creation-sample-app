import { useState } from 'react';
import {
  Alert,
  Box,
  Button,
  Card,
  CardContent,
  Container,
  Divider,
  FormControl,
  InputAdornment,
  InputLabel,
  MenuItem,
  Select,
  Stack,
  TextField,
  Typography,
} from '@mui/material';
import AccountBalanceIcon from '@mui/icons-material/AccountBalance';
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutline';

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

function formatCurrency(value) {
  const num = parseFloat(value);
  if (Number.isNaN(num)) return '—';
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(num);
}

function generateAccountNumber() {
  return `BUS-${Math.random().toString(36).slice(2, 6).toUpperCase()}-${Date.now().toString().slice(-6)}`;
}

export default function App() {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [createdAccount, setCreatedAccount] = useState(null);

  const handleChange = (field) => (event) => {
    setForm((prev) => ({ ...prev, [field]: event.target.value }));
    setErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  const validate = () => {
    const next = {};
    if (!form.companyName.trim()) next.companyName = 'Company name is required';
    if (!/^\d{2}-\d{7}$/.test(form.taxId.trim()))
      next.taxId = 'Use format XX-XXXXXXX (EIN)';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.contactEmail.trim()))
      next.contactEmail = 'Enter a valid email';
    const deposit = parseFloat(form.initialDeposit);
    if (form.initialDeposit === '' || Number.isNaN(deposit) || deposit < 0)
      next.initialDeposit = 'Enter a valid amount (0 or more)';
    else if (deposit < 500) next.initialDeposit = 'Minimum opening deposit is $500';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!validate()) return;

    const typeLabel = ACCOUNT_TYPES.find((t) => t.value === form.accountType)?.label;
    setCreatedAccount({
      accountNumber: generateAccountNumber(),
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
    setCreatedAccount(null);
  };

  if (createdAccount) {
    return (
      <Container maxWidth="sm" sx={{ py: 6 }}>
        <Card elevation={2}>
          <CardContent sx={{ p: 4 }}>
            <Stack spacing={3} alignItems="center" textAlign="center">
              <CheckCircleOutlineIcon color="success" sx={{ fontSize: 64 }} />
              <Typography variant="h5" fontWeight={600}>
                Account created
              </Typography>
              <Typography color="text.secondary">
                Your business account is ready. Details below are for demo purposes only.
              </Typography>
              <Divider flexItem />
              <Stack spacing={1.5} width="100%" textAlign="left">
                <DetailRow label="Account number" value={createdAccount.accountNumber} />
                <DetailRow label="Company" value={createdAccount.companyName} />
                <DetailRow label="Product" value={createdAccount.accountType} />
                <DetailRow label="Contact" value={createdAccount.contactEmail} />
                <DetailRow
                  label="Opening balance"
                  value={formatCurrency(createdAccount.initialDeposit)}
                />
                <DetailRow label="Opened" value={createdAccount.openedAt} />
              </Stack>
              <Button variant="contained" onClick={handleReset} sx={{ mt: 1 }}>
                Open another account
              </Button>
            </Stack>
          </CardContent>
        </Card>
      </Container>
    );
  }

  return (
    <Box sx={{ minHeight: '100vh', py: 6 }}>
      <Container maxWidth="sm">
        <Stack spacing={1} alignItems="center" mb={4}>
          <AccountBalanceIcon color="primary" sx={{ fontSize: 48 }} />
          <Typography variant="h4" fontWeight={600} textAlign="center">
            Open a business account
          </Typography>
          <Typography color="text.secondary" textAlign="center">
            Complete the form to register a new commercial banking account.
          </Typography>
        </Stack>

        <Card elevation={2}>
          <CardContent sx={{ p: { xs: 3, sm: 4 } }}>
            <Box component="form" onSubmit={handleSubmit} noValidate>
              <Stack spacing={3}>
                <Alert severity="info" variant="outlined">
                  This is a sample app — no data is sent to a server.
                </Alert>

                <TextField
                  label="Company name"
                  value={form.companyName}
                  onChange={handleChange('companyName')}
                  error={Boolean(errors.companyName)}
                  helperText={errors.companyName}
                  fullWidth
                  required
                />

                <TextField
                  label="Employer ID (EIN)"
                  placeholder="12-3456789"
                  value={form.taxId}
                  onChange={handleChange('taxId')}
                  error={Boolean(errors.taxId)}
                  helperText={errors.taxId || 'Federal tax ID for your business'}
                  fullWidth
                  required
                />

                <TextField
                  label="Primary contact email"
                  type="email"
                  value={form.contactEmail}
                  onChange={handleChange('contactEmail')}
                  error={Boolean(errors.contactEmail)}
                  helperText={errors.contactEmail}
                  fullWidth
                  required
                />

                <FormControl fullWidth required>
                  <InputLabel id="account-type-label">Account type</InputLabel>
                  <Select
                    labelId="account-type-label"
                    label="Account type"
                    value={form.accountType}
                    onChange={handleChange('accountType')}
                  >
                    {ACCOUNT_TYPES.map(({ value, label }) => (
                      <MenuItem key={value} value={value}>
                        {label}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>

                <TextField
                  label="Initial deposit"
                  type="number"
                  value={form.initialDeposit}
                  onChange={handleChange('initialDeposit')}
                  error={Boolean(errors.initialDeposit)}
                  helperText={errors.initialDeposit || 'Minimum $500'}
                  slotProps={{
                    input: {
                      startAdornment: (
                        <InputAdornment position="start">$</InputAdornment>
                      ),
                    },
                  }}
                  inputProps={{ min: 0, step: '0.01' }}
                  fullWidth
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

function DetailRow({ label, value }) {
  return (
    <Stack direction="row" justifyContent="space-between" spacing={2}>
      <Typography color="text.secondary" variant="body2">
        {label}
      </Typography>
      <Typography variant="body2" fontWeight={500} textAlign="right">
        {value}
      </Typography>
    </Stack>
  );
}
