const jwt = require('jsonwebtoken');

const taoToken = (payload) => {
    const thoiHan = payload.vai_tro === 'admin' ? '60m' : '2d';
    return jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: thoiHan });
};

const giaiMaToken = (token) => {
    return jwt.verify(token, process.env.JWT_SECRET);
};

module.exports = { taoToken, giaiMaToken };