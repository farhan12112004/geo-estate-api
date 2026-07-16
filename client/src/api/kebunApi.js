async function getAllKebun(){
    const response = await fetch("http://localhost:3000/api/kebun");

    const result = await response.json();

    return result.data;
}

export{
    getAllKebun,
}