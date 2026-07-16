import { MapContainer, TileLayer, GeoJSON } from "react-leaflet";
import {useEffect, useState} from "react";
import { getAllKebun } from "../api/kebunApi";
import FitBounds from "./FitBounds";
import EstateMarker from "./EstateMarker";
import { ZoomControl } from "react-leaflet";

function MapView() {
    const [kebun, setKebun] = useState([]);
    useEffect(()=>{
        async function loadKebun(){
            const data = await getAllKebun();
            console.log(data);
            setKebun(data);
        }
        loadKebun();
    }, []);

    function highlightFeature(e){
        const layer = e.target;

        layer.setStyle({
            fillColor:"#F59E0B",
            color:"#EA580C",
            weight:1.5,
            fillOpacity:1,
        });

        layer.bringToFront();
    }

    function resetHighlight(e){
        const layer = e.target;

         layer.setStyle({
            fillColor: "#F5C542",
            color: "#D4A017",
            weight: 1,
            fillOpacity: 0.8,
        });
    }
    return (
        <MapContainer
            zoomControl={false}
            center={[3.5, 98.5]}
            zoom={8}
            zoomSnap={0.5}
            zoomDelta={0.5}
            style={{
                width: "100vw",
                height: "calc(100vh - 64px)",
                marginTop: "64px",
            }}
        >
            <ZoomControl position="bottomright"/>
            <TileLayer
                url="https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png"
                attribution="&copy; OpenStreetMap &copy; CARTO"
            />
            <FitBounds kebun={kebun} />
            {kebun.map((item, index)=>(
                <GeoJSON
                    key  = {`polygon-${index}`}
                    data = {item}
                    style={{
                        color: "#D4A017",
                        weight: 1,
                        fillColor: "#F5C542",
                        fillOpacity: 0.8,
                        }}
                         onEachFeature={(feature, layer) => {
                            layer.bindPopup(`
                                <div style="min-width:160px">
                                <strong>Kode Kebun</strong><br/>
                                ${feature.properties.ESTATE}
                                <hr style="margin:6px 0">
                                <strong>Nama Kebun</strong><br/>
                                ${feature.properties.ESTATE_MAN}
                                </div>
                                `);
                        layer.on({
                            mouseover: highlightFeature,
                            mouseout: resetHighlight,
                        });
                        }}
                />
                
            
            ))}
            {kebun.map((item, index)=>(
                <EstateMarker
                    key={`marker-${index}`}
                    item={item}
                />
            ))}
        </MapContainer>
    );
}

export default MapView;