const kebunData = require("../data/kebun.data");
const kebunServices = {
    fetchAllKebun(){
        return kebunData;
    }
}
module.exports = kebunServices;