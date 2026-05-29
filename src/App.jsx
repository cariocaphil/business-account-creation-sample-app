import { useState } from 'react';
import AccountForm from './components/AccountForm';
import SuccessScreen from './components/SuccessScreen';
import { generateAccountNumber } from './utils/formatting';

/**
 * App component
 *
 * Main application component that manages the account creation workflow.
 * Toggles between the form view and the success screen based on application state.
 *
 * Data flow:
 * 1. User fills AccountForm → onAccountCreated fires
 * 2. App generates account number and stores account data
 * 3. SuccessScreen displays and allows reset
 * 4. onReset clears state and returns to AccountForm
 */
export default function App() {
  const [createdAccount, setCreatedAccount] = useState(null);

  const handleAccountCreated = (formData) => {
    // Combine form data with generated account number
    setCreatedAccount({
      accountNumber: generateAccountNumber(),
      ...formData,
    });
  };

  const handleReset = () => {
    setCreatedAccount(null);
  };

  // Show success screen if account was created
  if (createdAccount) {
    return <SuccessScreen account={createdAccount} onReset={handleReset} />;
  }

  // Show form for account creation
  return <AccountForm onAccountCreated={handleAccountCreated} />;
}
