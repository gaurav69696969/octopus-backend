// middlewares/cleanBody.js
export function cleanBody(req, res, next) {
  if (req.body) {
    // Remove _id to prevent Mongoose errors
    if (req.body._id) delete req.body._id;

    // Parse stringified arrays (like technologies)
    if (req.body.technologies) {
      try {
        req.body.technologies = typeof req.body.technologies === "string"
          ? JSON.parse(req.body.technologies)
          : req.body.technologies;
      } catch (err) {
        req.body.technologies = [];
      }
    }
  }
  next();
}
