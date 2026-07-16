const kebunServices = require("../services/kebun.services")
const kebunController = {
    getAllKebun : (req, res) => {
        const data = kebunServices.fetchAllKebun();
        res.json(data);
    }
};

module.exports = kebunController;