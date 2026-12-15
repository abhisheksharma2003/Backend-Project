const asyncHandler = (requestHandler) => {
    return (req, res, next) => {
        Promise.resolve(requestHandler(req, res, next))
        .reject((error) => next(error))
     }
}


export {asyncHandler}

// const asyncHandler = () => {}
// const asyncHandler = (fun) => {() => {}}
// const asyncHandler = (fun) => async() => {}


// const asyncHandler = (fn) => async (req, res, next) => {
//     try {
//         await fn(req, res, next)
//     } catch (error) {
//        res.status(err.code || 500).json({
//         success: false,
//         message: err.message
//        })   
//     }
// }