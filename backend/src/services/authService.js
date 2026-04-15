const crypto = require("crypto");
const jwt = require("jsonwebtoken");

const prisma = require("../lib/prisma");

function hashPassword(password) {
  const iterations = 120000;
  const keylen = 64;
  const digest = "sha512";
  const salt = crypto.randomBytes(16).toString("hex");
  const derivedKey = crypto
    .pbkdf2Sync(password, salt, iterations, keylen, digest)
    .toString("hex");
  return `${iterations}:${salt}:${derivedKey}`;
}

function verifyPassword(password, storedHash) {
  const [iterationsRaw, salt, originalHash] = storedHash.split(":");
  const iterations = Number(iterationsRaw);
  if (!iterations || !salt || !originalHash) {
    return false;
  }
  const keylen = originalHash.length / 2;
  const digest = "sha512";
  const calculatedHash = crypto
    .pbkdf2Sync(password, salt, iterations, keylen, digest)
    .toString("hex");
  return crypto.timingSafeEqual(
    Buffer.from(originalHash, "hex"),
    Buffer.from(calculatedHash, "hex"),
  );
}

function validateAuthFields({ name, email, password }, isRegister = false) {
  if (!email || !password || (isRegister && !name)) {
    throw new Error("Preencha todos os campos obrigatorios");
  }
}

async function register({ name, email, password }) {
  validateAuthFields({ name, email, password }, true);

  const existingUser = await prisma.user.findUnique({
    where: { email },
  });

  if (existingUser) {
    throw new Error("Email ja cadastrado");
  }

  const passwordHash = hashPassword(password);

  const user = await prisma.user.create({
    data: {
      name,
      email,
      passwordHash,
      role: "USER",
    },
    select: {
      id: true,
      name: true,
      email: true,
      role: true,
    },
  });

  return user;
}

async function login({ email, password }) {
  validateAuthFields({ email, password });

  const user = await prisma.user.findUnique({
    where: { email },
  });

  if (!user) {
    throw new Error("Credenciais invalidas");
  }

  const passwordMatch = verifyPassword(password, user.passwordHash);

  if (!passwordMatch) {
    throw new Error("Credenciais invalidas");
  }

  const token = jwt.sign({ id: user.id, role: user.role }, process.env.JWT_SECRET, {
    expiresIn: "1d",
  });

  return {
    user: {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
    },
    token,
  };
}

module.exports = {
  register,
  login,
};
