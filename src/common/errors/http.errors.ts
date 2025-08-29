// DEfine a custom error type for better error handling
export class HttpError extends Error {
  status: number;
  constructor(status: number, message: string) {
    super(message);
    this.status = status;
  }
}

export class InternalServerError extends HttpError {
  constructor(message:string = 'Internal Server Error'){
    super(500,message)
  }
}

export class ConflictError extends HttpError {
    constructor(message:string = 'Conflict Error'){
        super(409,message)
    }
}
