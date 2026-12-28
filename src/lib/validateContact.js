const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Returns an object of error messages by field name. Empty means the form is valid.
export function validateContact({ name, email, message }) {
  const errors = {};

  if (!name.trim()) errors.name = "Please tell us your name.";
  if (!emailPattern.test(email.trim()))
    errors.email = "Please enter a valid email.";
  if (message.trim().length < 10)
    errors.message = "Please give us a little more detail (10+ characters).";

  return errors;
}
