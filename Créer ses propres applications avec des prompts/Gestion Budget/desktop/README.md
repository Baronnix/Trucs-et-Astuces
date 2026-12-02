# Desktop Application Build Guide

This folder contains the build configuration for creating a Windows executable of the Family Budget application using Electron.

## Prerequisites

Before building, ensure you have:
- **Node.js** installed (version compatible with the dependencies)
- **npm** (Node Package Manager, usually comes with Node.js)

## Build Instructions

### Step 1: Install Dependencies

Run the following command in this directory to install all required packages:

```bash
npm install
```

This will install:
- `@electron/packager` - For packaging the Electron app
- `electron` - The Electron framework
- `node-win-x64` - Node.js binary for Windows x64

### Step 2: Build the Executable

After dependencies are installed, run:

```bash
npm run build
```

The build script will:
1. Copy required assets from the root directory:
   - `index.html`
   - `styles.css`
   - `app.js`
   - `test-data.js`
   - `data-2years.json`

2. Package the app using Electron Packager
3. Create a Windows x64 executable
4. Optimize the build by removing unnecessary locale files (keeping only `en-US.pak` and `fr.pak`)

### Step 3: Find Your Executable

Once the build completes successfully, you'll see a message:
```
Application créée : [path-to-portable]
```

The executable will be located in the `../portable` directory (relative to this folder). Look for a folder with the application name and open it to find the executable file.

## Build Output

The final executable will be in:
```
../portable/[application-name]/[application-name].exe
```

## Configuration Details

### Build Settings

- **Platform:** Windows (win32)
- **Architecture:** x64 (64-bit)
- **Electron Version:** 35.7.5
- **Packager Version:** 18.3.6
- **ASAR Archive:** Enabled (packages app files into a single archive)

### Included Locales

The build optimizes the size by keeping only:
- English (en-US)
- French (fr)

All other locale files are removed during the build process.

## Troubleshooting

### "Cannot find module" errors
Run `npm install` again to ensure all dependencies are properly installed.

### Build fails
1. Check that all asset files exist in the root directory
2. Ensure you have write permissions in the directory
3. Try deleting the `node_modules` folder and reinstalling: `npm install`

### Port already in use / Application won't start
Check if another instance of the application is already running and close it.

## Directory Structure

```
desktop/
├── build.js              # Build script
├── package.json          # Dependencies and build configuration
├── package-lock.json     # Locked dependency versions
├── app/                  # App directory (created during build)
└── README.md             # This file
```

## Notes

- The build script uses a Windows x64 binary of Node.js for consistent builds
- The application is packaged as ASAR for security and performance
- Unused language files are automatically removed to reduce file size
- The portable directory is created in the root folder (one level up from `desktop/`)

## Support

If you encounter any issues during the build process, check that:
1. Node.js and npm are properly installed
2. All dependencies in `package.json` are available
3. You have sufficient disk space for the build output
