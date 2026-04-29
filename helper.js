function getRoute(req) {
    return req.baseUrl + (req.route?.path || req.path || "");
}

export {getRoute}