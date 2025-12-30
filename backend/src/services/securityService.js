const crypto = require('crypto');

const SECRET_KEY = process.env.STREAM_SECRET || 'super_secret_stream_key_888';

exports.generateSignedUrl = (resourcePath, expiresInMinutes = 60) => {
    const expires = Math.floor(Date.now() / 1000) + (expiresInMinutes * 60);
    const data = `${resourcePath}:${expires}`;
    const signature = crypto.createHmac('sha256', SECRET_KEY).update(data).digest('hex');

    return `${resourcePath}?exp=${expires}&sig=${signature}`;
};

exports.verifySignature = (req, res, next) => {
    const { exp, sig } = req.query;
    // const resourcePath = req.path; // Exact path match
    // For simplicity handling /stream/ID/file match, we might need adjustments based on routing
    // But generally the resourcePath passed to generate should match here.
    // Let's assume the router passes the base path or we reconstruct it.

    // Current naive verify matching the full request URL path
    const resourcePath = req.baseUrl + req.path;

    if (!exp || !sig) {
        return res.status(403).json({ message: "Missing signature" });
    }

    if (Date.now() / 1000 > parseInt(exp)) {
        return res.status(403).json({ message: "Token expired" });
    }

    const data = `${resourcePath}:${exp}`;
    const expectedSig = crypto.createHmac('sha256', SECRET_KEY).update(data).digest('hex');

    if (sig !== expectedSig) {
        return res.status(403).json({ message: "Invalid signature" });
    }

    next();
};

// Helper for generating just the query params for appending to master.m3u8 internal links if needed,
// though usually we just sign the master manifest request and the player handles segment requests with same cookies or we rely on session.
// For HLS token auth often sticking the token in the manifest is needed or using cookies.
// For this MVP, we will sign the Master Manifest URL. The segments might need to be unprotected OR we pass the token.
// Simplest Public Stream: Sign the MASTER. Segments check Referer or same token if propagated.
