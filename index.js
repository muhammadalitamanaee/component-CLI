#!/usr/bin/env node
//built in module importing (using common js) for manipulating the path of the directory 
const path = require('path');

//built in module importing (using common js) for file system 
const fs = require('fs'); // 'fs' stands for File System

const componentName = process.argv[2];

// 1. Stop if they didn't type a name
if (!componentName) {
    console.log("Error: Please provide a component name!");
    process.exit(1);
}

// 2. Define the paths
const newFolderPath = path.join(process.cwd(), componentName);
const newFilePath = path.join(newFolderPath, `${componentName}.tsx`);

// 3. The React code we want to write inside the file
const reactCode = `export default function ${componentName}() {
  return <div>${componentName}</div>;
}`;

// 4. Create the folder and file
if (!fs.existsSync(newFolderPath)) {
    fs.mkdirSync(newFolderPath); // Creates the folder
}

fs.writeFileSync(newFilePath, reactCode); // Creates the file with code inside

console.log(`✅ Success! Created ${componentName}`);
