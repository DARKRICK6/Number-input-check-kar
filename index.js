const express = require('express');
const axios = require('axios');
const app = express();
const PORT = process.env.PORT || 3000;

app.get('/api', async (req, res) => {
    const rc = req.query.rc;

    if (!rc) {
        return res.status(400).json({
            error: "Please provide an RC number. Example: /api?rc=KL43G1669",
            owner: "Mr. Rick"
        });
    }

    try {
        const response = await axios.get(`https://vehicle-eight-vert.vercel.app/api?rc=${rc}`);
        
        res.json({
            status: "success",
            api_info: "api created by yashcodewithai",
            owner: "Mr. Rick",
            project: "DARKッKILLER",
            result: response.data
        });
    } catch (error) {
        res.status(500).json({
            error: "Failed to fetch data from source API",
            owner: "Mr. Rick"
        });
    }
});

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
