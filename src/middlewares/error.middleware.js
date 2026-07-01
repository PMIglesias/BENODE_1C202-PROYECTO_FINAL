const errorMiddleware = (err, req, res, next) => {
  if (
    err &&
    typeof err.status === 'number' &&
    typeof err.message === 'string'
  ) {
    return res.status(err.status).json({ error: err.message });
  }

  if (err && err.type === 'entity.parse.failed') {
    return res.status(400).json({ error: 'Cuerpo de la solicitud no es JSON válido' });
  }

  console.error(err.stack || err);
  return res.status(500).json({ error: 'Error interno del servidor (500).' });
};

export default errorMiddleware;
