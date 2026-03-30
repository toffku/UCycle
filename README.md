---
# UCycle

## Introduction

UCycle is a cycling route planner mobile application built with **Expo** and **React Native**.

The purpose of this technical documentation is to support future development by describing the project structure, responsibilities of key modules, data flow, and common maintenance tasks.

---

## Features

| Feature                    | Description                                                                                                                 |
| -------------------------- | --------------------------------------------------------------------------------------------------------------------------- |
| **View Route on Map**      | Allows users to generate and view cycling routes between two selected locations displayed on an interactive map.            |
| **Save Route**             | Enables users to save selected routes for future access and reference within the application.                               |
| **Delete Route**           | Allows users to remove previously saved routes from local storage.                                                          |
| **Set Route Preferences**  | Provides users with the ability to customise route generation by adjusting suggested routes according to their preferences. |
| **MCDA Scoring**           | Applies the WPM model to evaluate and rank generated routes based on user-defined preferences.                              |
| **Save Route Description** | Allows users to add a custom name and description when saving a route to improve organisation and recall.                   |

---

## Architectural Overview

The system is set up with a **component-based architecture**. Instead of organising the project into strict layers, functionality is divided into focused modules that have specific responsibilities.

User interface behaviour is managed through screens and reusable components. Route generation, geocoding, storage, scoring, and formatting are handled by dedicated services and utility modules.

This approach improves modularity, encourages code reuse, and simplifies future updates by separating concerns across clearly defined parts of the codebase.

This architecture is well suited to a React Native and Expo-based application, as it supports incremental feature development and simplifies the maintenance of interactive interfaces.

### Main architectural elements:

- `app/` – route-level screens and navigation entry points
- `components/` – reusable UI elements used across screens
- `context/` – shared application state
- `hooks/` – reusable stateful logic (e.g. search behaviour)
- `services/` – core feature services and integrations
- `scoring/` – MCDA route scoring logic
- `types/` – shared TypeScript data models
- `utils/` – helper functions and formatting logic

This structure makes it easier to modify one feature without unnecessarily affecting unrelated parts of the system.

---

## Installation

To clone and run this application, you will need:

- Node.js **version 20+**
- npm (Node Package Manager)
- Git

### Clone the repository

```bash
git clone https://github.com/toffku/UCycle.git
cd cycle-route-proto-1
```

### Install dependencies

```bash
npm install
```

### Start the Expo development server

```bash
npm start
```

Or download the project as a ZIP:

[https://github.com/toffku/UCycle/archive/refs/heads/main.zip](https://github.com/toffku/UCycle/archive/refs/heads/main.zip)

---

## Environment Variables

Create a `.env` file in the project root and provide the following values:

```env
# GraphHopper
EXPO_PUBLIC_GRAPHHOPPER_API_KEY=
EXPO_PUBLIC_GRAPHHOPPER_API_URL=

# Photon
EXPO_PUBLIC_PHOTON_API_URL=
```

The `.env` file should remain **untracked from version control**.

---

## Development Scripts

```bash
npm start           # expo start
npm run android     # expo run:android
npm run ios         # expo run:ios
npm run web         # expo start --web
npm run lint        # expo lint
npm run test        # jest --watchAll
```

---

## Build

This repository supports **EAS Android builds** using profiles defined in `eas.json`.

### 1. Set up environment variables

Create a `.env` file with the appropriate configuration.
Ensure the same values are configured in your EAS environment.

---

### 2. Login to EAS

```bash
eas login
```

---

### 3. Build a development Android artifact

```bash
eas build --platform android --profile development
```

---

## Run Locally on Mobile Device

For development and testing, the application can be run on a physical mobile device using Expo Go.

### 1. Download Expo Go

Download the Expo Go app from the Play Store or App Store.

---

### 2. Sign in or create an Expo Go account (optional)

Creating an account allows projects to load faster and be remembered, but this is optional.

---

### 3. Start development server

```bash
npm start
```

---

### 4. Switch to Expo Go

Press **`s`** in the terminal.

---

## On Android Devices

1. Open the Expo Go app
2. Press **“Scan QR Code”**
3. Scan the QR code displayed in the terminal
4. If opened in a browser, select **“Open in Expo Go”**

---

## On iOS Devices

1. Open the Camera app
2. Scan the QR code displayed in the terminal
3. Open the link and select **“Expo Go”**
4. Press **“Sitemap”**
5. Choose a screen to view (e.g. `welcome.tsx` – start of user flow)

---

# Notes

- This README serves as both a **developer onboarding guide** and **maintenance reference**
- The architecture prioritises:
  - modularity
  - scalability
  - ease of extension

---
