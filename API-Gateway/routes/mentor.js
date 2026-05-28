const express = require('express');
const axios = require('axios');

const router = express.Router();

const URL_SERVICE_MENTOR = process.env.URL_SERVICE_MENTOR;

router.get('/', async (req, res) => {
    try {
        const response = await axios.get(URL_SERVICE_MENTOR);
        return res.json(response.data);
    } catch (error) {
        if (error.response) {
            return res.status(error.response.status).json(error.response.data);
        }
        return res.status(500).json({
            status: 'error',
            message: 'Service Unavailable',
        });
    }
});

router.post('/', async (req, res) => {
    try {
        const response = await axios.post(URL_SERVICE_MENTOR, req.body);
        return res.status(response.status).json(response.data);
    } catch (error) {
        if (error.response) {
            return res.status(error.response.status).json(error.response.data);
        }
        return res.status(500).json({
            status: 'error',
            message: 'Service Unavailable',
        });
    }
});

router.put('/:id', async (req, res) => {
    try {
        const response = await axios.put(`${URL_SERVICE_MENTOR}/${req.params.id}`, req.body);
        return res.status(response.status).json(response.data);
    } catch (error) {
        if (error.response) {
            return res.status(error.response.status).json(error.response.data);
        }
        return res.status(500).json({
            status: 'error',
            message: 'Service Unavailable',
        });
    }
});

router.delete('/:id', async (req, res) => {
    try {
        const response = await axios.delete(`${URL_SERVICE_MENTOR}/${req.params.id}`);
        return res.status(response.status).json(response.data);
    } catch (error) {
        if (error.response) {
            return res.status(error.response.status).json(error.response.data);
        }
        return res.status(500).json({
            status: 'error',
            message: 'Service Unavailable',
        });
    }
});

module.exports = router;