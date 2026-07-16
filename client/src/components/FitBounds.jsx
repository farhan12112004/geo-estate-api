import { useEffect } from "react";
import { useMap } from "react-leaflet";
import L from "leaflet";

function FitBounds({ kebun }) {
    const map = useMap();

    useEffect(() => {
        if (!kebun.length) return;

        const group = L.featureGroup(
            kebun.map((item) => L.geoJSON(item))
        );

        map.fitBounds(group.getBounds(), {
            padding: [50, 50],
        });
    }, [kebun, map]);

    return null;
}

export default FitBounds;