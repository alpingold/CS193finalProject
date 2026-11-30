import * as fs from 'node:fs/promises';
//provided a filepath, parses the JSON and returns it
async function loadJson(filePath) {
    try {
        const rawData = await fs.readFile(filePath, "utf8");
        const data = JSON.parse(rawData);
        return data;
    } catch (error) {
        console.error("Failed to read/parse JSON ", error);
    }
}
//ticketmaster rejected my API so using examples
const sampleFiles = {
    "The Nova Lines": "./events-novalines.json",
    "Kestrel": "./events-kestrel.json",
};
//settings (point of the project)
const artists = await loadJson("./settings.json");
//for each artist that we set in settings
for (const keyword of artists.keywords) {
    console.log("Results for: ", keyword);
    const path = sampleFiles[keyword];
    const data = await loadJson(path);
    //possible to get no results
    if (!data._embedded?.events) {
        console.log("No results");
    } else {
        //iterate over all the returned events
        for (const event of data._embedded.events) {
            console.log(event.name);
            console.log(event.dates.start.localDate);
            console.log(event._embedded.venues[0].city.name);
            console.log(event._embedded.venues[0].state.name);
        }
    }
    console.log("\n");
}