import joi from 'joi';
const regex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).+$/
const phoneRegex = /^(\+62|62|0)8[1-9][0-9]{7,11}$/;

const registerModel = joi.object().keys({
  firstName: joi.string().max(50).required().messages({
    'string.base': 'Nama depan harus berupa teks.',
    'string.empty': 'Nama depan tidak boleh kosong.',
    'string.max': 'Nama depan maksimal harus {#limit} karakter.',
    'any.required': 'Nama depan wajib diisi.',
  }),

  lastName: joi.string().max(50).required().messages({
    'string.base': 'Nama Belakang harus berupa teks.',
    'string.empty': 'Nama Belakang tidak boleh kosong.',
    'string.base': 'Nama belakang harus berupa teks.',
    'string.max': 'Nama belakang maksimal harus {#limit} karakter.',
  }),

  email: joi.string().email({ tlds: { allow: false } }).required().messages({
    'string.base': 'Email harus berupa teks.',
    'string.empty': 'Email tidak boleh kosong.',
    'string.email': 'Format email tidak valid.',
    'any.required': 'Email wajib diisi.',
  }),

  password: joi.string().min(8).pattern(regex).required().messages({
    'string.base': 'Password harus berupa teks.',
    'string.empty': 'Password tidak boleh kosong.',
    'string.min': 'Password minimal harus {#limit} karakter.',
    'string.pattern.base': 'Password harus mengandung setidaknya satu huruf besar, satu huruf kecil, dan satu angka.',
    'any.required': 'Password wajib diisi.',
  }),

  phone: joi.string().pattern(phoneRegex).optional().allow(null, '').messages({
    'string.base': 'Nomor telepon harus berupa teks.',
    'string.pattern.base': 'Format nomor telepon yang Anda masukkan tidak valid.',
  }),
});

const loginModel = joi.object().keys({
  email: joi.string().required().messages({
    'string.empty': 'Harap isi Username atau Email',
    'any.required': 'Username atau Email wajib diisi.',
  }),
  password: joi.string().required().messages({
    'string.empty': 'Harap isi Password',
    'any.required': 'Password wajib diisi.',
  })
});

export { registerModel, loginModel }
