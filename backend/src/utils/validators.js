const validateEmail = (email) => {
  return typeof email === 'string' && /\S+@\S+\.\S+/.test(email);
};

const validatePassword = (pw) => {
  return typeof pw === 'string' && pw.length >= 6;
};

module.exports = { validateEmail, validatePassword };
