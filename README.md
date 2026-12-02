# ChemAR

### **Project Repository:** https://git.cs.dal.ca/belcher/chemar-winter-2023
**Project Demo: ** http://localhost:8000/demo

## Table of Contents:
- [ChemAR-Winter-2023](#chemar-winter-2023)
  - [Molecular AR Viewer Application](#molecular-ar-viewer-application)
    - [Description](#description)
    - [Minimum Requirements](#minimum-requirements)
    - [Installation](#installation)
  - [Running the application](#running-the-application)
  - [Technical Inventory](#technical-inventory)
    - [Client-side Technologies:](#client-side-technologies)
  - [Server-side Technologies:](#server-side-technologies)
  - [Database Technologies:](#database-technologies)
  - [Routing](#routing)
- [Deployment](#deployment)
  - [Local Deployments](#local-deployments)
  - [Remote Deployment (Hosting)](#remote-deployment)
- [References](#references)
  - [Blogs, tutorials and videos](#blogs-tutorials-and-videos)
  - [Documentation](#documentation)


## Molecular AR Viewer Application

### Description

ChemAR is a web application that allows users to view 3D models of molecules in Augmented Reality. The application uses the AR.js library to detect markers and display 3D models in the browser. The models are generated from a mol file and are intended to look like classic "ball and stick" models.

### Minimum Requirements

Before running the program, make sure you have [Node.js](https://nodejs.org/en/) installed on your computer. You can check if you have Node.js installed by running the following command in your terminal:

```bash
node -v
```

### Quickstart
1. Install dependencies:`npm install`
2. Start the server: `npm run start`
3. Open the application in your browser: https://localhost:4000


### Installation

Clone the repository:

```bash
git clone https://git.cs.dal.ca/belcher/chemar-winter-2023
```

Install the dependencies:

```bash
cd <project-root-directory>
```

```bash
npm install
```

## Running the application

To start the server, run the following command:

```bash
npm start
```

The server will start listening on port 4000. You can now access the web application by visiting https://localhost:4000 in your browser.



## Technical Inventory
### Client-Side Technologies
* **Bootstrap**: A CSS and JS framework and UI toolkit for styling web applications
* **jQuery**: A JavaScript library for manipulating the DOM
* **jQuery Datatables**: A jQuery plugin for displaying, filtering, paginating and searching tabular data
* **Three.js**: A JavaScript library for creating 3D graphics in a web browser
* **WebXR**: A JavaScript API for accessing augmented reality and virtual reality devices, like cameras and motion sensors

## Server-Side Technologies
* **Node.js**: A JavaScript runtime engine https://nodejs.org/
* **Express**: A web application framework for Node.js https://expressjs.com/
* **EJS**: A templating engine for Node.js https://ejs.co/
**API:** PubChem, an external API used for fetching chemical formula data

## Database Technologies
* Data is stored in files, and on the host environment Azure.


### Routing

A route maps a URL path and an HTTP method (GET, POST, etc.) to code that handles the incoming request. Routes define how your server responds when users visit pages or interact with the app.
https://expressjs.com/en/guide/routing.html
```
https://localhost:4000/users/
```


# Deployment
## Local Deployments
### CORS and HTTPS:
The AR.js library requires that the application is served over HTTPs. This is because the AR.js library uses the WebRTC API, which requires special permissions to be granted by the user. This is why we need to use HTTPS. If you want to develop locally, you can ignore the warnings about the SSL certificate being invalid.
 
If you want to secure the application locally, you will need to generate some unique SSL certificate credentials. For instruction on how to do this (particularly, generating `cert.pem`, `csr.pem` and `key.pem` files), and how to use them with NodeJS, [take a look at this article](https://adamtheautomator.com/https-nodejs/)

When deploying to a cloud service like Azure Websites, HTTPS is enabled by default, which means that you don't need to worry about this.

## Remote Deployment
### Deploying to Azure Websites:

Site is currently hosted on Microsoft's Azure and can be accessed at:
https://archemapp.azurewebsites.net/

For account login credentials refer to the closing document.

# References
## Blogs, tutorials and videos:

- Net Ninja Express Tutorials:
https://www.youtube.com/watch?v=yXEesONd_54
- FreeCodeCamp Data Structures and Algorithms Course:
https://www.freecodecamp.org/learn/javascript-algorithms-and-data-structures/


## Documentation:

- Node.js:
https://nodejs.org/en/
- Express:
https://expressjs.com/en/guide/using-template-engines.html

- AR.js:
  - Custom AR.js marker generator:
https://jeromeetienne.github.io/AR.js/three.js/examples/marker-training/examples/generator.html

  - Stemkoski AR.js examples:
https://stemkoski.github.io/AR.js-examples/index.html

- Three.js docs:
  - https://threejs.org/
  - https://threejs.org/docs/#examples/en/controls/OrbitControls 


**Libraries:**
- https://github.com/dataarts/dat.gui
- https://github.com/artoolkitx/jsartoolkit5
- https://github.com/jeromeetienne/threex.domevents
