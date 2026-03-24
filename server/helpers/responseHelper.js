// Bygger ett standardsvar för lyckade anrop.
function createResponseSuccess(data) {
  return { status: 200, data };
}
// Bygger ett standardsvar för felhantering.
function createResponseError(status, message) {
  return { status: status || 500, data: { error: message || "okänt fel" } };
}
// Bygger ett standardsvar med meddelande utan payload.
function createResponseMessage(status, message) {
  return { status: status || 200, data: { message } };
}

module.exports = {
  createResponseSuccess,
  createResponseError,
  createResponseMessage,
};
