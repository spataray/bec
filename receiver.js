const express = require('express');
const bodyParser = require('body-parser');
const fs = require('fs');
const path = require('path');
const cors = require('cors');

const app = express();
const port = 3000;

app.use(cors());
app.use(bodyParser.json());

app.post('/save', (req, res) => {
    const { name, md } = req.body;
    const fileName = `BEC_Review_${name.replace(/ /g, '_')}_${Date.now()}.md`;
    const filePath = path.join('/home/steven/Documents/projects/youtube/BEC/docs/reviews', fileName);

    fs.writeFile(filePath, md, (err) => {
        if (err) {
            console.error('Failed to save file:', err);
            return res.status(500).send('Error saving file');
        }
        console.log(`Saved review from ${name} to ${filePath}`);
        res.send('Review saved successfully');
    });
});

app.listen(port, () => {
    console.log(`BEC Review Receiver running at http://localhost:${port}`);
    console.log(`Ready to save incoming reviews to BEC/docs/reviews/`);
});
