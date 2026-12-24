import jwt from "jsonwebtoken";
import HttpError from "../utils/HttpError.js";

export function authenticateToken(request, response, next) {
  const authorization = request.headers.authorization;
  const token = authorization?.startsWith("Bearer ")
    ? authorization.slice(7)
    : null;

  if (!token) {
    return next(new HttpError(401, "Please log in to continue."));
  }

  try {
    const payload = jwt.verify(token, process.env.JWT_SECRET);
    if (typeof payload !== "object" || typeof payload.userId !== "string") {
      throw new Error("Invalid token payload.");
    }
    request.userId = payload.userId;
    return next();
  } catch {
    return next(new HttpError(401, "Your session is invalid or has expired. Please log in again."));
  }
}
