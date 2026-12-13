const handleApiError = (
  res,
  error,
  action,
  resource,
  duplicateMessage
) => {
  if (error.code === 11000) {
    return res.status(409).json({
      message: duplicateMessage || `A ${resource} with this value already exists`,
    });
  }

  if (error.name === 'ValidationError' || error.name === 'CastError') {
    return res.status(400).json({ message: error.message });
  }

  console.error(`Failed to ${action} ${resource}: ${error.message}`);
  return res.status(500).json({ message: `Failed to ${action} ${resource}` });
};

module.exports = handleApiError;
