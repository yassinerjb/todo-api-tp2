/**
 * Centralised custom validation error messages.
 *
 * Instead of repeating a literal string in every `@IsString()`/`@Length()`
 * decorator across every DTO of the app, every field-level constraint
 * message lives here. This keeps the wording consistent and means a message
 * only has to be changed in one place.
 */
export const VALIDATION_MESSAGES = {
  NAME_REQUIRED: 'Le nom du todo est obligatoire.',
  NAME_LENGTH: 'Le nom du todo doit contenir entre 3 et 10 caractères.',
  DESCRIPTION_REQUIRED: 'La description du todo est obligatoire.',
  DESCRIPTION_MIN_LENGTH:
    'La description du todo doit contenir au moins 10 caractères.',
  STATUS_INVALID: 'Le statut doit être l’une des valeurs autorisées.',
};
