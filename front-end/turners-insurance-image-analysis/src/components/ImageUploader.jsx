import React from 'react'
import { useState } from 'react'
import axios from "axios"
import styles from "./ImageUploader.module.css"

function ImageUploader() {

    // state to store selected image file
    const [imageFile, setImageFile] = useState(null)

    // state to store prediction
    const [prediction, setPrediction] = useState(null);
    
// function runs when user clicks upload button
    const handleUpload = async () => {
        if (!imageFile) {
            // alert if no file was selected
            alert("Please select a file first.");
            return;
        }

// create object to send files to cloud
        const formData = new FormData();
        formData.append("image", imageFile);

        try {
            // send image to backend/cloud
            const response = await axios.post(
                "http://localhost:4000/predict", formData,
                {
                    headers: {
                        // tells cloud I'm sending a file
                    'Content-Type' : 'multipart/form-data'
                    }
                    
                }
            );

            // predictions from backend
            const predictions = response.data.predictions;

// sorting the predictions by their probability 
const bestPrediction = predictions.sort(

    //  compare top two predictions, put highest probability first
    (a,b) => b.probability - a.probability)[0];
    
    // best probability to be stored in state
    setPrediction(bestPrediction);

            // if image upload is successful then
            console.log("Image successfully uploaded:", response.data);
            alert("Image successfully uploaded!");

            // to clear the image/file after its uploaded
            setImageFile(null);
        } catch (error) {
            console.error("Error uploading:", error);
            alert("Error uploading image.");
        }
    }

  return (
    <div className={styles.imageUploaderContainer}>

        {/* where you select image - the input box */}
        <input
        className={styles.inputBox}
        type="file"
        accept="image/*" //this makes sure only image files are allowed to be uploaded
        onChange={(e) => setImageFile(e.target.files[0])}
        />

        {/* button that'll trigger the upload */}
        <button className={styles.formBtn} onClick={handleUpload}>
            Upload
        </button>

        {/* displaying the result */}

        {prediction && (
            <div className={styles.resultContainer}>
                <h2 className={styles.resultHeader}>Results:</h2>

                {/* what the car type is */}
                <p className={styles.carPara}> 
                    Car Type: <b>{prediction.tagName}</b>
                </p>
                </div>
        )}
    </div>
  )
}

export default ImageUploader