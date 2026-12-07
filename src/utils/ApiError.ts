export class ApiError extends Error {
  public statusCode: number;
  public errors: unknown;
  public success: boolean;

  constructor(statusCode: number, message: string, errors: unknown = null) {
    super(message);
    this.statusCode = statusCode;
    this.errors = errors;
    this.success = false;
    Object.setPrototypeOf(this, ApiError.prototype);
  }
}
