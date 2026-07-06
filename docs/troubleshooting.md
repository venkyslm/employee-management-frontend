# Issue 001: Material UI Icons Import Error

## Date

27-Jun-2026

## Phase

React Frontend Setup

## Error

Vite failed to start the application.

Error message:

Failed to resolve import "@mui/icons-material/Visibility"

Does the file exist?

## Root Cause

Material UI components were installed:

* @mui/material
* @emotion/react
* @emotion/styled

However, Material UI Icons package was not installed.

The application attempted to import:

import VisibilityIcon from "@mui/icons-material/Visibility";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";

Without the icons package, Vite could not resolve these imports.

## Solution

Installed Material UI Icons package:

npm install @mui/icons-material

Restarted the Vite development server:

npm run dev

## Verification

Application started successfully.

The following icons rendered correctly:

* VisibilityIcon
* EditIcon
* DeleteIcon

No import resolution errors were reported.

## Learning

Material UI separates components and icons into different packages.

Installing:

npm install @mui/material

does not automatically install:

npm install @mui/icons-material

Both packages are required when using Material UI icons.

## Prevention

Whenever Material UI is added to a project, install all required dependencies:

npm install @mui/material
npm install @emotion/react
npm install @emotion/styled
npm install @mui/icons-material

Verify package installation before importing Material UI icons.
