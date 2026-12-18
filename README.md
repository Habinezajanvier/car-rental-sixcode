# Car Rental fixcode

## Project Overview

Car Rental Sixcode is a web application developed as a collaborative project by sixcode team.
The project aims to provide a platform for managing car rental services, including vehicle listings,customer information,bookings, and user management.

## Technologies Used

The project is built using: 
- HTML: Structure of the web pages.
- CSS: Styling and responsive layouts.
- JavaScript: Interactivity and DOM manipulation.           
- Firebase:Cloud services for  integration.
- Git: Version control.
- GitHub: Team collaboration and code management.

## Prerequisites

Before setting up the Car Rental Sixcode project, make sure you have the following:

- **Git:** Required to clone and manage the repository.
- **Web Browser:** Such as Google Chrome, Firefox, or Microsoft Edge or other chromium based browsers.
- **Local Web Server:** Such as the Live Server extension in Visual Studio Code.
- **Firebase Configuration:** Access to the Firebase project configuration values.

### Important Note

This project uses plain HTML, CSS, and JavaScript.
There is no `package.json` file, so running `npm install` is not required.

## Getting Started

Follow these instructions to set up the Car Rental Sixcode project on your local computer.

### 1. Clone the Repository

**Open your terminal and run:**

git clone git@github.com:Habinezajanvier/car-rental-sixcode.git

**After cloning, navigate into the project directory:**

cd car-rental-sixcode

**Note:** This clone command uses SSH, so you must have SSH access to GitHub configured.

### 2.Configure Firebase

This project uses Firebase for cloud services.
Each developer needs to create a local Firebase configuration file.

**Run the following command from the project root:**
cp scripts/config.example.js scripts/config.js

open 'scripts/config.js' and fill in the Firebase configuration values provided by the project leader.

You can find these values in:
1. Firebase Console
2. Project Settings
3. General
4. Your Apps
5. SDK Setup and Configuration

**Important**

- Never commit 'scripts/config.js' to GitHub.
- Never include private service account keys or payment secrets in this file.
- Ask the Project leader for access to the correct Firebase project configuration

### 3. Run the Project Locally

After configuring Firebase, you can run the web application on your computer.

#### Using Visual Studio Code

1. Open the `car-rental-sixcode` folder in VS Code.
2. Install the **Live Server** extension if it is not already installed.
3. Open `index.html`.
4. Right-click and select **Open with Live Server**.
5. The application will open in your default web browser.

Alternatively, click **Go Live** at the bottom of VS Code.

#### Example Local Address

The application may open at: http://127.0.0.1:5500/

The port may differ depending on your Live Server settings.

#### Important

- No `npm install` is required.
- No Node.js backend is required to serve the static pages.
- Make sure your local Firebase configuration is correct for features that use Firebase.

## Project Structure

The Car Rental Sixcode project is organized as follows:

car-rental-sixcode/
├── dashboard/       # Dashboard and user management pages
├── images/          # Images and visual assets
├── login/           # Login page files
├── pages/           # Additional application pages
├── scripts/         # JavaScript files and Firebase configuration
├── styles/          # CSS stylesheets
├── vehicles/        # Vehicle listing and management pages
├── index.html       # Main application entry point
└── README.md        # Project documentation

### Folder Descriptions

- **dashboard/**: Contains dashboard pages, including user management.
- **images/**: Stores images used throughout the application.
- **login/**: Contains files related to the login interface.
- **pages/**: Contains additional application pages.
- **scripts/**: Contains JavaScript functionality and configuration files.
- **styles/**: Contains stylesheets used by the application.
- **vehicles/**: Contains the vehicle-related interface.
- **index.html**: Main entry point of the website.
- **README.md**: Explains how to set up and understand the project.

## Contributing to the Project

Car Rental Sixcode is a collaborative project developed by the Sixcode team.

To contribute, follow these guidelines:

### 1. Get the Latest Changes

Before starting a new task, switch to the `develop` branch and pull the latest changes.

git checkout develop
git pull origin develop

### 2. Create a Feature Branch

Create a separate branch for your assigned GitHub issue.

git branch feature/your-feature-name
git checkout feature/your-feature-name

### 3. Make Your Changes

- Work only on your assigned task.
- Follow the existing project structure.
- Test your changes before committing.
- Never commit passwords, private keys, or other secrets.

### 4. Commit Your Changes

Stage and commit your completed work.

git add .
git commit -m "Describe your changes"

### 5. Push Your Branch

git push origin feature/your-feature-name

### 6. Create a Pull Request

- Open the repository on GitHub.
- Create a pull request targeting `develop`.
- Describe the changes you made.
- Reference the GitHub issue.
- Request a review from your Project leader.

Do not merge your pull request until it has been reviewed and approved.

