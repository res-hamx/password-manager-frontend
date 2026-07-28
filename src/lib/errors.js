export function parseApiError(error) {
  const data = error?.response?.data;

  if (Array.isArray(data?.errors) && data.errors.length > 0) {
    const fieldErrors = {};

    for (const item of data.errors) {
      const field = item.path ?? item.param;

      if (field && !fieldErrors[field]) {
        fieldErrors[field] = item.msg;
      }
    }

    if (Object.keys(fieldErrors).length > 0) {
      return { fieldErrors, message: "" };
    }
  }

  if (data?.message) {
    return { fieldErrors: {}, message: data.message };
  }

  if (error?.request) {
    return {
      fieldErrors: {},
      message: "Unable to reach the server. Check your connection and try again.",
    };
  }

  return { fieldErrors: {}, message: "Something went wrong. Please try again." };
}
