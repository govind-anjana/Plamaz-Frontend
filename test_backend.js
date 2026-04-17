import axios from 'axios';
import FormData from 'form-data';
import fs from 'fs';
import path from 'path';
import * as url from 'url';

const __filename = url.fileURLToPath(import.meta.url);
const __dirname = url.fileURLToPath(new URL('.', import.meta.url));

async function run() {
  try {
    const formData = new FormData();
    // create empty files
    fs.writeFileSync('test1.csv', 'ID,Name\n1,Test');
    fs.writeFileSync('test2.csv', 'ID,Name\n1,Test2');
    
    formData.append("master", fs.createReadStream('test1.csv'));
    formData.append("mapping", fs.createReadStream('test2.csv'));
    formData.append("type", "overwrite");
    
    const res = await axios.post("http://localhost:5000/merge", formData, {
      headers: formData.getHeaders()
    });
    console.log("Success:", res.status);
  } catch (err) {
    console.log("Error:", err.response ? err.response.data : err.message);
  }
}

run();
