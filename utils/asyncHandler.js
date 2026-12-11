// Jembatan handler eror dari app ke koleksi service di folder services
export function asyncHandler(fn) {
  return (req, res, next) => {
    Promise.resolve(fn(req, res, next)).catch(next);
  };
}
