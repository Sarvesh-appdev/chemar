var fs = require('fs');
const { MongoClient } = require('mongodb');
const { parseModelCatalog, parseScene, parseMoleculeCatalog, parseMol } = require('../../public/mongodb_files/parseJS');

// To be clear, the devdbfiles function here should only really run on the existance of the dev flag being set to true in .env
// If its not set to true, this function wont run.
async function devDBFiles() {
    if (process.env.DEVFLAG == "true") {
        try {
            const client = new MongoClient(process.env.MONGO_URI);
            await client.connect();
            const db = client.db('chemar');
            
            // Wipe the files before we start doing stuff
            const scenesDir = './public/scenes/';
            const sceneFiles = fs.readdirSync(scenesDir);
            for (const file of sceneFiles) {
                fs.unlinkSync(scenesDir + file);
            }

            // the reason we reset these to [] at the start its because when we write json to it, it needs to be inside of it
            fs.writeFileSync('./public/catalog/modelFileCatalog.json', '[]');
            fs.writeFileSync('./public/catalog/molfileCatalog.json', '{}'); // for this one we reset it to {}
            fs.writeFileSync('./public/catalog/sceneCatalog.json', '[]');

            // mongo fetches
            const molecules = await db.collection("Molecule Files").find({}).toArray();
            const molcatalog = await db.collection("Molecule File Catalog").find({}).toArray();
            const scenes = await db.collection("Scenes").find({}).toArray();
            const models = await db.collection("Model Files").find({}).toArray();
            const modelcatalog = await db.collection("Model File Catalog").find({}).toArray();

            console.log(scenes); // debug here, just to view prints

            for (const doc of modelcatalog) {
                await parseModelCatalog(doc);
            }

            for (const scene of scenes) {
                await parseScene(scene);
            }

            for (const mol of molcatalog) {
                await parseMoleculeCatalog(mol);
            }

            for (const mol of molecules) {
                await parseMol(mol.mol);
            }
            console.log("Ran documents")
        } catch (e) {
            console.error(e);
        }
    } else {
        // We aren't in dev mode, so..
        return 0;
    }
}



async function initializeCache() {

    let catalogExists = fs.existsSync('./public/catalog');

    let molFilesExists = fs.existsSync('./public/molfiles');
    let scenesExists = fs.existsSync('./public/scenes');
    let modelFilesExists = fs.existsSync('./public/modelfiles');

    let molfiles = fs.existsSync('./public/catalog/molfileCatalog.json');
    let modelFiles = fs.existsSync('./public/catalog/modelFileCatalog.json');
    let scenes = fs.existsSync('./public/catalog/sceneCatalog.json');


    if (!catalogExists) {
        fs.mkdirSync('./public/catalog', { recursive: true });
    }

    if (!molFilesExists) {
        fs.mkdirSync('./public/molfiles', { recursive: true });
    }

    if (!scenesExists) {
        fs.mkdirSync('./public/scenes', { recursive: true });
    }

    if (!modelFilesExists) {
        fs.mkdirSync('./public/modelfiles', { recursive: true });
    }



    if (!molfiles) {
        fs.writeFileSync("./public/catalog/molfileCatalog.json", "{}");
    }

    if (!modelFiles) {
        fs.writeFileSync("./public/catalog/modelFileCatalog.json", "[]");
    }

    if (!scenes) {
        fs.writeFileSync("./public/catalog/sceneCatalog.json", "{}");
    }

    await devDBFiles();
}

module.exports = initializeCache;