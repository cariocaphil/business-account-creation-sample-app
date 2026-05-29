import { FormControl, InputAdornment, InputLabel, MenuItem, Select, TextField } from '@mui/material';

/**
 * FormField component
 *
 * Reusable wrapper for form inputs that handles common field types and validation.
 * Supports text fields, email, number, and select dropdowns.
 *
 * @component
 * @param {Object} props
 * @param {string} props.type - Field type: 'text' (default), 'email', 'number', 'select'
 * @param {string} props.label - Field label
 * @param {string} props.value - Current field value
 * @param {Function} props.onChange - Handler for value changes
 * @param {string} [props.error] - Error message (if present, field is marked as error state)
 * @param {string} [props.helperText] - Helper text below the field
 * @param {boolean} [props.required] - Whether field is required (default: false)
 * @param {boolean} [props.fullWidth] - Whether field should be full width (default: true)
 * @param {Array} [props.options] - For select type: array of {value, label} objects
 * @param {string} [props.placeholder] - Placeholder text
 * @param {string} [props.startAdornment] - Text/icon to display at field start
 * @param {Object} [props.inputProps] - Additional props to pass to input element
 *
 * @example
 * <FormField
 *   type="email"
 *   label="Email"
 *   value={email}
 *   onChange={handleChange}
 *   error={errors.email}
 * />
 */
export default function FormField({
  type = 'text',
  label,
  value,
  onChange,
  error,
  helperText,
  required = false,
  fullWidth = true,
  options = [],
  placeholder,
  startAdornment,
  inputProps = {},
  ...rest
}) {
  // Select field
  if (type === 'select') {
    return (
      <FormControl fullWidth={fullWidth} required={required} {...rest}>
        <InputLabel id={`${label}-label`}>{label}</InputLabel>
        <Select
          labelId={`${label}-label`}
          label={label}
          value={value}
          onChange={onChange}
        >
          {options.map(({ value: optionValue, label: optionLabel }) => (
            <MenuItem key={optionValue} value={optionValue}>
              {optionLabel}
            </MenuItem>
          ))}
        </Select>
      </FormControl>
    );
  }

  // Text input field
  return (
    <TextField
      type={type}
      label={label}
      placeholder={placeholder}
      value={value}
      onChange={onChange}
      error={Boolean(error)}
      helperText={error || helperText}
      required={required}
      fullWidth={fullWidth}
      slotProps={
        startAdornment
          ? {
              input: {
                startAdornment: (
                  <InputAdornment position="start">{startAdornment}</InputAdornment>
                ),
              },
            }
          : {}
      }
      inputProps={inputProps}
      {...rest}
    />
  );
}
