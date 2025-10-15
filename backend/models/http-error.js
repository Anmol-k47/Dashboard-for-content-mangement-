class HttpError extends Error{
    constructor(message,errorCode){
        super(message);// all constructor of base class and forward the message to it 
        this.code=errorCode;
    }
}

module.exports=HttpError;