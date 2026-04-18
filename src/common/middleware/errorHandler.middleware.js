import ApiError from "../utils/api.error.utils.js";
const errorHandler = (err, req, res, next) => {
                    console.log("ERROR STACK:", err.stack);  // ← add karo

    if (err instanceof ApiError) {
        return res.status(err.statusCode).json({

            status: err.statusCode,
            success: false,
            error: {
                code: err.message.toUpperCase().replace(/ /g, "_"),
                message: err.message,
            },
        });
    }

    // unexpected errors — don't leak details
    console.error(err); // log the real error
    return res.status(500).json({
        status: 500,
        success: false,
        error: {
            code: "INTERNAL_SERVER_ERROR",
            message: "Something went wrong. Please try again later",
        },
    });
};

export default errorHandler;