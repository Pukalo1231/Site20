import { z } from "zod"

export const leadSchema = z.object({
  name: z.string().trim().min(1).max(200),
  phone: z.string().trim().min(3).max(50),
  source: z.string().trim().min(1).max(100).optional(),
  message: z.string().trim().max(2000).optional(),
})

export type LeadPayload = z.infer<typeof leadSchema>

