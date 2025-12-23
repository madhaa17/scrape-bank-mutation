const CryptoJS = require("crypto-js");

const ENCRYPTION_KEY = process.env.ENCRYPTION_KEY;

if (!ENCRYPTION_KEY) {
  console.warn("⚠️  ENCRYPTION_KEY is not set in environment variables!");
}

exports.encrypt = (text) => {
  if (!ENCRYPTION_KEY) {
    throw new Error("ENCRYPTION_KEY is not configured");
  }
  if (!text) {
    throw new Error("Cannot encrypt empty text");
  }
  try {
    return CryptoJS.AES.encrypt(text, ENCRYPTION_KEY).toString();
  } catch (error) {
    console.error("Encryption error:", error);
    throw new Error(`Failed to encrypt: ${error.message}`);
  }
};

exports.decrypt = (ciphertext) => {
  if (!ENCRYPTION_KEY) {
    throw new Error("ENCRYPTION_KEY is not configured");
  }
  if (!ciphertext) {
    throw new Error("Cannot decrypt empty ciphertext");
  }
  try {
    const bytes = CryptoJS.AES.decrypt(ciphertext, ENCRYPTION_KEY);
    const decrypted = bytes.toString(CryptoJS.enc.Utf8);
    if (!decrypted) {
      throw new Error("Decryption resulted in empty string - invalid key or corrupted data");
    }
    return decrypted;
  } catch (error) {
    console.error("Decryption error:", error);
    throw new Error(`Failed to decrypt: ${error.message}`);
  }
};
