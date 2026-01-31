import { ZodError } from 'zod';

export function getZodErrorMessages(error: ZodError<unknown>): string[] {
  const { formErrors, fieldErrors } = error.flatten();

  return [
    ...formErrors,
    ...Object.values(fieldErrors)
      .flat()
      .filter((msg): msg is string => Boolean(msg)),
  ];
}