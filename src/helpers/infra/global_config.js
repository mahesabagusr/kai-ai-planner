import dotnev from 'dotenv';

dotnev.config({ path: '.env' })

export const config = {
  port: process.env.EXPRESS_PORT,
  jwtPrivateKey: process.env.JWT_PRIVATE_KEY,
  jwtPublicKey: process.env.JWT_PUBLIC_KEY,
  nodeEnv: process.env.NODE_ENV,
  geminiApiKey: process.env.GEMINI_API_KEY,
  nodemailerConfig: {
    email: process.env.NODEMAILER_EMAIL,
    password: process.env.NODEMAILER_PASSWORD
  },
  cloudinaryConfig: {
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET,
    secure: true
  }
};
