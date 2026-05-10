import { pgTable, text, timestamp, uuid, varchar } from 'drizzle-orm/pg-core';

export const leads = pgTable('leads', {
  id: uuid('id').defaultRandom().primaryKey(),
  clinicId: varchar('clinic_id', { length: 64 }).notNull(),
  fullName: varchar('full_name', { length: 160 }),
  email: varchar('email', { length: 255 }),
  phone: varchar('phone', { length: 32 }),
  treatmentInterest: varchar('treatment_interest', { length: 120 }),
  qualificationSummary: text('qualification_summary'),
  createdAt: timestamp('created_at', { withTimezone: true }).defaultNow().notNull()
});

