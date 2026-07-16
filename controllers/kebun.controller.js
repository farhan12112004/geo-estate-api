const kebunServices = require("../services/kebun.services")
async function getAllKebun(req, res){
    try{
        const data = await kebunServices.getAllKebun();

        res.status(200).json({
            succes : true,
            count : data.length,
            data,
        });
    }catch(error){

        res.status(500).json(
            {
                succes: false,
                message: error.message,
            }
        );
    }
}

async function getKebunByEstate(req, res){
    try{
        const kode = req.params.kode;

        const data = await kebunServices.getKebunByEstate(kode);

        if(!data){
            return res.status(404).json({
                succes : false,
                message : "Kebun Tidak diTemukan. "
            });
        }
        res.status(200).json({
            succes : true,
            message : "Data Kebun Berhasil di Temukan. ",
            data : data
        });
    } catch(error){

        res.status(500).json({
            succes : false,
            message: error.message
        });
    }

}

module.exports = {
    getAllKebun,
    getKebunByEstate,
};