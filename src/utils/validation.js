export function validateEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
}

export function validateSurvey(values) {
  const errors = {}

  if (!values.name.trim()) {
    errors.name = 'โปรดใส่ชื่อของคุณ'
  }

  if (!values.email.trim()) {
    errors.email = 'โปรดใส่อีเมลของคุณ'
  } else if (!validateEmail(values.email)) {
    errors.email = 'รูปแบบอีเมลไม่ถูกต้อง'
  }

  if (!values.favoriteMovie) {
    errors.favoriteMovie = 'กรุณาเลือกหนังที่คุณชอบ'
  }

  return errors
}
