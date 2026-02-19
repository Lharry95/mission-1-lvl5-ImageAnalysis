import express from "express";
import dotenv from "dotenv";
dotenv.config();
import cors from "cors";
import axios from "axios";
import multer from "multer";

const app = express();

app.use(cors());

// ENV variables
// const trainingKey = process.env["VISION_TRAINING_KEY"];
// const trainingEndpoint = process.env["VISION_TRAINING_ENDPOINT"];
const predictionKey = process.env["VISION_PREDICTION_KEY"];
const projectId = process.env["VISION_PROJECT_ID"];
const predictionEndpoint = process.env["VISION_PREDICTION_ENDPOINT"];
const publishedName = "carClassifier";

// to store files in memory
const upload = multer({storage: multer.memoryStorage() });

// route
app.post("/predict", upload.single("image"), async (req,res) => {
    try {
        // if no file was sent
        if (!req.file){
            return res.status(400).json({error: "No image uploaded"});
        }

        // send image buffer to cloud
        const responseFromCloud = await axios.post(
            `${predictionEndpoint}/customvision/v3.0/Prediction/${projectId}/classify/iterations/${publishedName}/image`, 
            req.file.buffer,
            {
                headers: {
                    "Prediction-Key": predictionKey,
                    "Content-Type": "application/octet-stream"
                }
            }
        );
        res.json(responseFromCloud.data);
    } catch (error) {
        console.error("Prediction Error:", error.response?.data || error.message);
        res.status(500).json({error: "Prediction has failed"});
    }
});

// port for server to connect to
const PORT = process.env.PORT || 4000;

app.listen(PORT, () => {
  console.log(`Server is listening on http://localhost:${PORT}`);
});

