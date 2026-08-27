import { Box, Button, Card, CardContent, Container, Divider, Stack, Typography } from '@mui/material';
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutline';
import { formatCurrency } from '../utils/formatting';

/**
 * DetailRow component
 *
 * Displays a label-value pair for account details.
 *
 * @component
 * @param {Object} props
 * @param {string} props.label - The label text
 * @param {string} props.value - The value to display
 */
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

/**
 * SuccessScreen component
 *
 * Displays the success state after account creation, showing account details
 * and providing an option to create another account.
 *
 * @component
 * @param {Object} props
 * @param {Object} props.account - Account data to display
 * @param {string} props.account.accountNumber - Generated account number
 * @param {string} props.account.companyName - Company name
 * @param {string} props.account.accountType - Account type label
 * @param {string} props.account.contactEmail - Contact email
 * @param {number} props.account.initialDeposit - Initial deposit amount
 * @param {string} props.account.openedAt - Date/time account was opened
 * @param {Function} props.onReset - Callback to reset and start new account creation
 *
 * @example
 * <SuccessScreen
 *   account={createdAccount}
 *   onReset={handleReset}
 * />
 */
export default function SuccessScreen({ account, onReset }) {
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

            {/* Account Details */}
            <Stack spacing={1.5} width="100%" textAlign="left">
              <DetailRow label="Account number" value={account.accountNumber} />
              <DetailRow label="Company" value={account.companyName} />
              <DetailRow label="Product" value={account.accountType} />
              <DetailRow label="Contact" value={account.contactEmail} />
              <DetailRow label="Opening balance" value={formatCurrency(account.initialDeposit)} />
              <DetailRow label="Opened" value={account.openedAt} />
            </Stack>

            <Button variant="contained" onClick={onReset} sx={{ mt: 1 }}>
              Open another account
            </Button>
          </Stack>
        </CardContent>
      </Card>
    </Container>
  );
}
