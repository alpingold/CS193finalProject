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
const data = await loadJson("./events-no-results.json");
if (!data._embedded?.events) {
    console.log("No results");
} else {
    for (const event of data._embedded.events) {
        console.log(event.name);
        console.log(event.dates.start.localDate);
        console.log(event._embedded.venues[0].city.name);
        console.log(event._embedded.venues[0].state.name);
    }
}