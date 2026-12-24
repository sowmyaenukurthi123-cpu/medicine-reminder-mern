import HttpError from "../utils/HttpError.js";

export function notFoundHandler(request, response) {
  response.status(404).json({ message: "The requested endpoint was not found." });
}

export function errorHandler(error, request, response, next) {
  if (response.headersSent) {
    return next(error);
  }

  if (error?.type === "entity.parse.failed") {
    return response.status(400).json({ message: "Request body must contain valid JSON." });
  }
  if (error?.type === "entity.too.large") {
    return response.status(413).json({ message: "Request body is too large." });
  }

  if (error?.code === 11000) {
    return response.status(409).json({ message: "An account with this email already exists." });
  }

  if (error?.name === "ValidationError" || error?.name === "CastError") {
    return response.status(400).json({ message: "Please check the submitted information." });
  }

  const status = error instanceof HttpError ? error.status : 500;
  const message =
    status === 500
      ? "Something went wrong. Please try again."
      : error.message;

  if (status === 500) {
    console.error(error);
  }

  return response.status(status).json({ message });
}
