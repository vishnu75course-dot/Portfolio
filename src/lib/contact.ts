export const subjects = ['Job Opportunity', 'Internship Opportunity', 'Project Collaboration', 'Technical Discussion', 'Other'] as const
export const messageLimit = 5000
export type ContactFields = { name: string; email: string; subject: string; message: string }
export type ContactErrors = Partial<Record<keyof ContactFields, string>>

export function validateContact(fields: ContactFields): ContactErrors {
  const errors: ContactErrors = {}
  if (!fields.name.trim()) errors.name = 'Please enter your full name.'
  else if (fields.name.trim().length > 150) errors.name = 'Name must be 150 characters or fewer.'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email.trim()) || fields.email.length > 254) errors.email = 'Please enter a valid email address.'
  if (!subjects.some(subject => subject === fields.subject)) errors.subject = 'Please select a subject.'
  if (fields.message.trim().length < 10) errors.message = 'Please enter at least 10 characters.'
  else if (fields.message.length > messageLimit) errors.message = `Message must be ${messageLimit} characters or fewer.`
  return errors
}
