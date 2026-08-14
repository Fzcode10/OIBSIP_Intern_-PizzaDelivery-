/**
 * Wraps an async route handler to automatically catch errors
 * and pass them to Express's next(err) error handler.
 * Eliminates try/catch boilerplate in every controller.
 *
 * Usage:
 *   router.get('/route', catchAsync(async (req, res) => { ... }));
 */
const catchAsync = (fn) => (req, res, next) => {
  Promise.resolve(fn(req, res, next)).catch(next);
};

module.exports = catchAsync;
