export const sanitizeName = (value: string) => {
  return value.replace(/[<>]/g, '');
};
