import z from 'zod';

export const healthRecordSchema = z.object({
  note: z.string(),
  type: z.string().min(1),
  unit: z.string(),
  value: z.string(),
});

export type HealthRecordSchema = z.infer<typeof healthRecordSchema>;
