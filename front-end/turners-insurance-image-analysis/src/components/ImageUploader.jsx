import React from 'react'
import { useState } from 'react'
import axios from "axios"
import styles from "./ImageUploader.module.css"

function ImageUploader() {

    // state to sotre selected image file
    const [imageFile, setImageFile] = useState(null)
    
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
                "https://mission1turnerscars-prediction.cognitiveservices.azure.com/customvision/v3.0/Prediction/df120258-e53f-47fa-9cfc-f7fb96614ef8/classify/iterations/Turners%20Insurance%20-%20Car%20type%20classifier%20Iteration%208/image", formData,
                {
                    headers: {
                        // tells cloud I'm sending a file
                    'Content-Type' : 'application/octet-stream'
                    }
                    
                }
            );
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
    </div>
  )
}

export default ImageUploader