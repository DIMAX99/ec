export class AppError extends Error{
    public readonly statusCode:number;
    public readonly isOperational:boolean;
    public readonly message:string;
    constructor(message:string="Unknown error",statusCode:number,isOperational:boolean=true){
        super(message);
        this.statusCode=statusCode;
        this.isOperational=isOperational;
        this.message=message;
        Error.captureStackTrace(this,this.constructor);
    }
}
export class ValidationError extends AppError{
    constructor(message:string){
        super(message,400);
    }
}
export class NotFoundError extends AppError{
    constructor(message:string){
        super(message,404);
    }
}
export class UnauthorizedError extends AppError{
    constructor(message:string){
        super(message,401);
    }
}
