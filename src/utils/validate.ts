export const validateName = (value: string) => {
  if (!value) return 'Name is required';

  if (!/^[a-zA-Z\s]*$/.test(value)) {
    return 'Name can only contain letters (no numbers or special characters)';
  }

  if (value.length < 2) {
    return 'Name is too short';
  }

  if (value.length > 50) {
    return 'Name is too long';
  }

  return null;
};
