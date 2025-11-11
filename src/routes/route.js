import express from 'express';
const router = express.Router();

router.get ('/', (_req, res) => {
    res.json({
        produto: 'produto',
        discricao: 'descricao do produto',
    })
});

export default router;