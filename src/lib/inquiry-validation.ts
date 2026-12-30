export function inquiryError(name: string, email: string, phone: string) {
  if (name.trim().length < 2) return "Please enter your name.";
  if (!email.trim() && !phone.trim()) return "Enter your email address or phone number.";
  if (email.trim() && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email.trim())) {
    return "Please enter a valid email address.";
  }
  if (phone.trim() && (!/^\+?[\d ().-]+$/.test(phone.trim()) ||
      !/^\d{7,15}$/.test(phone.replace(/\D/g, "")))) {
    return "Enter a phone number with 7 to 15 digits, including the country code if needed.";
  }
  return "";
}
