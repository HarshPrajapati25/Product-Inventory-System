/**
 * Uniform API Response Formatter
 * 
 * @param {object} res - Express response object
 * @param {*} data - Payload data to return
 * @param {string} message - User feedback message
 * @param {string} responseType - 'success' or 'error'
 * @param {number} statusCode - HTTP status code
 * @param {object} [pagination] - Optional pagination metadata
 */
const generalResponse = (res, data = null, message = '', responseType = 'success', statusCode = 200, pagination = null) => {
  const responseBody = {
    meta: {
      message: message,
      success: responseType === 'success',
      status: statusCode,
    },
    data: data,
  };

  if (pagination) {
    responseBody.pagination = pagination;
  }

  res.status(statusCode).json(responseBody);
};

module.exports = generalResponse;
