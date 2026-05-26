const express = require('express');
const speakeasy = require('speakeasy');
const cors = require('cors');

const app = express();

app.use(cors());
app.use(express.json());

/*
SECRET MFA
*/
const SECRET = 'JBSWY3DPEHPK3PXP';

/*
VALIDAR TOKEN
*/
app.post('/validate', (req, res) => {

    const token = req.body.token;

    const verified = speakeasy.totp.verify({
        secret: SECRET,
        encoding: 'base32',
        token: token,
        window: 1
    });

    res.json({
        success: verified
    });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Server running on ${PORT}`);
});