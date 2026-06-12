const { readFile, writeFile } = require("fs/promises")
async function parseModelCatalog(jsonInput) {
    const inputFile = jsonInput
    const outputFile = "./public/catalog/modelFileCatalog.json";

    const alreadyExists = await existsInJsonFile(inputFile, outputFile);
    if (alreadyExists) {
        return;
    }

    // Remove "_id"
    const { _id, ...cleaned } = inputFile;

    //Get output file and append contents to JSON object
    try {
        const fileContents = await readFile(outputFile, { encoding: "utf-8" });
        const outputJsonData = JSON.parse(fileContents);

        outputJsonData.push(cleaned);

        //Write JSON back to the file
        await writeFile(outputFile, JSON.stringify(outputJsonData, null, 2), "utf-8");
    } catch (error) {
        console.error("Error parsing JSON", error);
        throw new error();
    }
}

async function parseMoleculeCatalog(jsonInput) {
    const inputFile = jsonInput
    const outputFile = "./public/catalog/molfileCatalog.json";

    const alreadyExists = await existsInJsonFile(inputFile, outputFile);
    if (alreadyExists) {
        return;
    }

    const { _id, ...cleaned } = inputFile;

    //Get output file and append contents to JSON object
    try {
        const fileContents = await readFile(outputFile, { encoding: "utf-8" });
        const outputJsonData = JSON.parse(fileContents);


        const key = Object.keys(cleaned)[0]; // for some reason this keeps going inside of undefined {} so im just grabbing the first key and renaming the output data to this, just formatting
        outputJsonData[key] = cleaned[key];

        //Write JSON back to the file
        await writeFile(outputFile, JSON.stringify(outputJsonData, null, 2), "utf-8");
    } catch (error) {
        console.error("Error parsing JSON", error);
        throw new error();
    }

}

async function parseScene(jsonInput) {
    const inputJson = jsonInput;

    //Remove "_id" and sanitize name
    const { _id, ...cleaned } = inputJson;
    const sanitizedName = sanitizeFilename(cleaned.name)

    //Set output path (includes name of file)
    const fileName = `${sanitizedName}.json`
    const outputPath = `./public/scenes/${fileName}`

    //Write the JSON to the file
    try {
        await writeFile(outputPath, JSON.stringify(cleaned, null, 2), "utf-8");
    } catch (error) {
        console.error("Error parsing scene", error);
        throw error();
    }
}

async function parseMol(molString) {
    // get the first 3 characters
    const molId = molString.trim().slice(0, 3);
    const fileName = `${molId}.mol`;
    const outputPath = `./public/molfiles/${fileName}`;

    try {
        await writeFile(outputPath, molString, "utf-8");
    } catch (error) {
        console.error("Error parsing molecule", error);
        throw error;
    }
}

function sanitizeFilename(name) {
    // 1. trim whitespace
    let clean = name.trim();

    // 2. stripslashes (remove \ escapes)
    clean = clean.replace(/\\(.)/g, '$1');

    // 3. htmlspecialchars equivalent - escape HTML entities to entities
    const htmlEntities = {
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#39;'
    };
    clean = clean.replace(/[&<>"']/g, (match) => htmlEntities[match]);

    // 4. Remove remaining filesystem-invalid chars, replace with _
    clean = clean.replace(/[/\\:*?"<>|]/g, '_');

    // 5. Trim underscores, limit length
    clean = clean.replace(/^_+|_+$/g, '').slice(0, 100);

    return clean || 'unnamed'; // fallback
}

async function existsInJsonFile(jsonInput, filePath) {
    const { _id, ...cleaned } = jsonInput;

    try {
        const fileContents = await readFile(filePath, { encoding: "utf-8" });
        const existingData = JSON.parse(fileContents);

        if (Array.isArray(existingData)) {
            return existingData.some((entry) => entry.id === cleaned.id);
        } else {
            const key = Object.keys(cleaned)[0];
            return Object.keys(existingData).includes(key);
        }
    } catch {
        return false;
    }
}

module.exports = { parseModelCatalog, parseScene, parseMoleculeCatalog, parseMol, existsInJsonFile }