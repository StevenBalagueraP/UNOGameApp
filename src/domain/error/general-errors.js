export const ServerError = (service, value) => ({
    type: 'ServerError',
    message: `Error creating ${service}`,
    value,
    status: 500
});

export const NotFoundError = (service, value) => ({
    type: 'NotFoundError',
    message: `${service} not found`,
    value,
    status: 404
});
