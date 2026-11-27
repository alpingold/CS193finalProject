import * as fs from 'node:fs/promises';
async function loadJson(filePath) {
    try {
        const rawData = await fs.readFile(filePath, "utf8");
        const data = JSON.parse(rawData);
        return data;
    } catch (error) {
        console.error("Failed to read/parse JSON ", error);
    }
}
const data = await loadJson("./events-novalines.json");
console.log(data);
console.log(data._embedded.events.name);