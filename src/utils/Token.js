import jwt from "jsonwebtoken";

class Token {
    generateAccessToken(payload) {
        return jwt.sign(payload, 'accsessKey', {
            expiresIn: '24h'
        })
    }
}

export default new Token();