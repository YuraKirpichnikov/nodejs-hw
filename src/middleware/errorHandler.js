export const errorHandler = (err, req, res, next) => {
  req.log.error(err);
  res.status(err.status || 500).json({ message: err.message });
};
