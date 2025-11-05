export default function errorHanlder(err, req, res, next) {
  console.log(err);
  const status = err.statusCode || 500;
  res.status(status).json({
    message: err.message || "internal server error",
    ...(process.env.NODE_ENV !== "production" && { stack: err.stack }),
  });
}
