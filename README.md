<!-- Improved compatibility of back to top link: See: https://github.com/othneildrew/Best-README-Template/pull/73 -->
<a id="readme-top"></a>
<!--

<!-- PROJECT LOGO -->
<br />
<div align="center">
  <a href="https://github.com/MR-2026-FT-Feb-L5ADV/mission-0-Lharry95.git">
  </a>

<h3 align="center">My Mission-1 - Turners Insurance Image Analysis </h3>

  <p align="center">
    project_description
    <br />
    <a href="https://github.com/MR-2026-FT-Feb-L5ADV/mission-0-Lharry95.git"><strong>Explore the docs »</strong></a>
    <br />
  </p>
</div>

<!-- ABOUT THE PROJECT -->
## About The Project
This is an application built using react and Microsoft Azure - Custom Vision. 

It is an protype application designed to recognize images of cars that have been uploaded by the user and be able to determine the type of car using the custom vision resource (Cloud AI based).

The front end is very basic but the overall application is functional and displays the back end result from the prediction model. 



<p align="right">(<a href="#readme-top">back to top</a>)</p>



### Built With


* [![React][React.js]][React-url]


<p align="right">(<a href="#readme-top">back to top</a>)</p>



<!-- GETTING STARTED -->
## Getting Started

To get a local copy up and running follow these simple example steps.


### Installation

1. Get a free API Key at [https://example.com](https://example.com)
2. Intall
 ```sh
   npm init -y
   ```
3. Clone the repo
   ```sh
   git clone https://github.com/MR-2026-FT-Feb-L5ADV/mission-0-Lharry95.git
   ```
4. Install NPM packages
   ```sh
   npm install cors, dotenv, express, axios, multer
   ```
5. Enter your API in `index.js`
   ```js
   const predictionKey = process.env["VISION_PREDICTION_KEY"];
   const projectId = process.env["VISION_PROJECT_ID"];
   const predictionEndpoint = process.env["VISION_PREDICTION_ENDPOINT"];
   const publishedName = "carClassifier";
   ```
6. Enter your API-Keys in `.env`
   ```js
   VISION_PREDICTION_KEY=<your-prediction-key>
   VISION_PROJECT_ID=<your-prediction-id>
   VISION_PREDICTION_ENDPOINT=<your-prediction-endpoint>
   const publishedName = "<your-project-publish-name> e.g. classify";
   ```
7. Change git remote url to avoid accidental pushes to base project
   ```sh
   git remote set-url origin github_username/repo_name
   git remote -v # confirm the changes
   ```

<p align="right">(<a href="#readme-top">back to top</a>)</p>


<!-- CONTRIBUTING -->
## Contributing

Contributions are what make the open source community such an amazing place to learn, inspire, and create. Any contributions you make are **greatly appreciated**.

If you have a suggestion that would make this better, please fork the repo and create a pull request. You can also simply open an issue with the tag "enhancement".
Don't forget to give the project a star! Thanks again!

1. Fork the Project
2. Create your Feature Branch (`git checkout -b feature/AmazingFeature`)
3. Commit your Changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the Branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

<p align="right">(<a href="#readme-top">back to top</a>)</p>







