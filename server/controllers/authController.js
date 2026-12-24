import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import User from "../models/User.js";
import HttpError from "../utils/HttpError.js";

function createToken(userId) {
  return jwt.sign({ userId }, process.env.JWT_SECRET, { expiresIn: "7d" });
}

export async function register(request, response) {
  const body = request.body && typeof request.body === "object" && !Array.isArray(request.body)
    ? request.body
    : {};
  const { name, email, password, confirmPassword } = body;

  if (
    typeof name !== "string" ||
    typeof email !== "string" ||
    typeof password !== "string" ||
    typeof confirmPassword !== "string"
  ) {
    throw new HttpError(400, "Name, email, password, and password confirmation are required.");
  }

  const normalizedName = name.trim();
  const normalizedEmail = email.trim().toLowerCase();
  if (normalizedName.length < 2 || normalizedName.length > 80) {
    throw new HttpError(400, "Name must be between 2 and 80 characters.");
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizedEmail)) {
    throw new HttpError(400, "Enter a valid email address.");
  }
  if (password.length < 8 || password.length > 72) {
    throw new HttpError(400, "Password must be between 8 and 72 characters.");
  }
  if (password !== confirmPassword) {
    throw new HttpError(400, "Passwords do not match.");
  }

  const existingUser = await User.findOne({ email: normalizedEmail }).lean();
  if (existingUser) {
    throw new HttpError(409, "An account with this email already exists.");
  }

  const hashedPassword = await bcrypt.hash(password, 12);
  const user = await User.create({
    name: normalizedName,
    email: normalizedEmail,
    password: hashedPassword
  });

  return response.status(201).json({
    token: createToken(user.id),
    user: { id: user.id, name: user.name, email: user.email }
  });
}

export async function login(request, response) {
  const body = request.body && typeof request.body === "object" && !Array.isArray(request.body)
    ? request.body
    : {};
  const { email, password } = body;
  if (typeof email !== "string" || typeof password !== "string" || !email.trim() || !password) {
    throw new HttpError(400, "Email and password are required.");
  }

  const user = await User.findOne({ email: email.trim().toLowerCase() }).select("+password");
  if (!user || !(await bcrypt.compare(password, user.password))) {
    throw new HttpError(401, "Email or password is incorrect.");
  }

  return response.json({
    token: createToken(user.id),
    user: { id: user.id, name: user.name, email: user.email }
  });
}
