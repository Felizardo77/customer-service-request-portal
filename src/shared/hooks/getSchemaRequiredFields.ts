import z from "zod";

/**
 * search for all required fields on a zod schema and returns them into an array like ["name", "birth_date"]
 * @param schema
 * @returns string[]
 */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const getRequiredFields = (schema: z.ZodObject<any>) => {
  return Object.keys(schema.shape).filter((key) => {
    const fieldSchema = schema.shape[key];
    return !fieldSchema.safeParse(undefined).success;
  });
};

/**
 * search for all required fields on a zod schema and returns them into an object like {field : true, field-2: false}
 * @param schema
 * @returns Record<string, boolean>
 */
export const getRequiredFieldsMap = (
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  schema: z.ZodObject<any>,
): Record<string, boolean> => {
  return Object.keys(schema.shape).reduce(
    (acc, key) => {
      const fieldSchema = schema.shape[key];

      acc[key] = !fieldSchema.safeParse(undefined).success;

      return acc;
    },
    {} as Record<string, boolean>,
  );
};
