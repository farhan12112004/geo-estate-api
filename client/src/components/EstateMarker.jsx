import {Marker, Popup, useMap} from "react-leaflet";
import { useRef } from "react";
import L from "leaflet";
import * as turf from "@turf/turf";

function EstateMarker({item}){
    const map = useMap();
    const markerRef = useRef();
    const point = turf.pointOnFeature(item);
    const [lng, lat] = point.geometry.coordinates;
    const icon = L.divIcon({
    html: `
        <div class="estate-dot"></div>
    `,
    className: "",
    iconSize: [16, 16],
});

function zoomToEstate(){
    const bbox = turf.bbox(item);
    const bounds = [
        [bbox[1], bbox[0]],
        [bbox[3], bbox[2]]
    ];

    map.fitBounds(bounds, {
        padding : [50, 50],
        maxZoom : 15,
        animate : true
    });

    setTimeout(()=>{
        if (markerRef.current) {
        markerRef.current.openPopup();
    }
    }, 400);
}
    return (
    <Marker
        ref={markerRef}
        position={[lat, lng]}
        icon={icon}
        eventHandlers={{
            click: zoomToEstate,
        }}
    >
        <Popup>
            <b>{item.properties.ESTATE}</b>
            <br />
            {item.properties.ESTATE_MAN}
        </Popup>
    </Marker>
);
}

export default EstateMarker;