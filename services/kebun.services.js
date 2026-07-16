const fs = require("node:fs/promises");
const path = require("node:path");

const filePath = path.join(__dirname, "..", "data", "kebun.geojson");

async function getAllKebun() {
    const file = await fs.readFile(filePath, "utf-8");

    const geojson = JSON.parse(file);

    return geojson.features;
    
}

async function getKebunByEstate(estate){
    const file = await fs.readFile(filePath, "utf-8");
    const geojson = JSON.parse(file);
    const kebun = geojson.features.find((item)=>{
        return item.properties.ESTATE === estate;
    });

    return kebun;
}

module.exports = {
    getAllKebun,
    getKebunByEstate,
};