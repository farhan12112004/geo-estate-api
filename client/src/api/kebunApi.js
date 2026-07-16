export async function getAllKebun() {
    const response = await fetch(
        "https://geo-estate-api.vercel.app/api/kebun"
    );

    const result = await response.json();

    return result.data;
}