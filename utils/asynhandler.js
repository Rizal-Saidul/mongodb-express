export default function asynchandler(fn) {
    return function (req, res, next) {
        promise.resolve(fn(req, res, next)).catch(next);
    };
};