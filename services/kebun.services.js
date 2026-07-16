const fs = require("node:fs/promises");
const path = require("node:path");

const filePath = path.join(__dirname, "..", "data", "Kebun.geojson");

async function readGeojson(){
    const file = await fs.readFile(filePath, "utf-8");

    const geojson = JSON.parse(file);
    return geojson;
}
async function getAllKebun() {
    const geojson = await readGeojson();

    return geojson.features;
    
}

async function getKebunByEstate(kode){
    const geojson = await readGeojson();
    const kebun = geojson.features.find((item)=>{
        return item.properties.ESTATE === kode;
    });

    return kebun;
}

module.exports = {
    getAllKebun,
    getKebunByEstate,
};