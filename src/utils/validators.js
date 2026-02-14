const validateEmail = (email) => {
  if (!email || typeof email !== "string") return false;
  const trimmed = email.trim();
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed);
};

const validatePassword = (password) => {
  if (!password || typeof password !== "string") return false;
  return password.length > 0;
};

const validateTextField = (value) => {
  if (!value || typeof value !== "string") return false;
  return value.trim().length > 0;
};

const validateAmenities = (amenities) => {
  if (!Array.isArray(amenities)) return false;

  return amenities.every((item) => {
    if (!item || typeof item !== "object") return false;
    return validateTextField(item.title) && validateTextField(item.description);
  });
};

const validateFaqs = (faqs) => {
  if (!Array.isArray(faqs)) return false;

  return faqs.every((item) => {
    if (!item || typeof item !== "object") return false;
    return validateTextField(item.question) && validateTextField(item.answer);
  });
};

const validateContentUpdate = (data) => {
  const errors = [];

  if (!data || typeof data !== "object") {
    return { isValid: false, errors: ["Invalid data format"] };
  }

  const textFields = [
    "heroText",
    "projectOverview",
    "connectivity",
    "aboutUs",
    "constructionUpdates",
  ];

  textFields.forEach((field) => {
    if (field in data && !validateTextField(data[field])) {
      errors.push(`${field} cannot be empty`);
    }
  });

  if ("amenities" in data && !validateAmenities(data.amenities)) {
    errors.push("All amenities must have a title and description");
  }

  if ("faqs" in data && !validateFaqs(data.faqs)) {
    errors.push("All FAQs must have a question and answer");
  }

  return { isValid: errors.length === 0, errors };
};

export {
  validateEmail,
  validatePassword,
  validateTextField,
  validateContentUpdate,
};
