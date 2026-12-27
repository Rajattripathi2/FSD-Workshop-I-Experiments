const fs = require('fs').promises;

const fileName = 'notes.txt';

async function performFileCRUD() {
  try {
    await fs.writeFile(fileName, 'FSD Workshop-I', 'utf8');
    console.log('File created.');

    const originalContent = await fs.readFile(fileName, 'utf8');
    console.log('Original content:');
    console.log(originalContent);

    await fs.appendFile(fileName, '\nLearning Node.js file system module.', 'utf8');

    const updatedContent = await fs.readFile(fileName, 'utf8');
    console.log('Updated content:');
    console.log(updatedContent);

    await fs.unlink(fileName);
    console.log('File deleted.');
  } catch (error) {
    console.error('Error during file operation:', error.message);
  }
}

performFileCRUD();
