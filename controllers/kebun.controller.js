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

module.exports = {
    getAllKebun,
};