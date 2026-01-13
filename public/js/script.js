const socket = io();

if (navigator.geolocation) {
    navigator.geolocation.watchPosition(
        (position) => {
            const lat = position.coords.latitude
            const lon = position.coords.longitude

            socket.emit("send-location", { lat, lon })
        },
        (err) => {
            console.error(`Error(${err.code}): ${err.message}`)
        },
        {
            enableHighAccuracy: true,
            timeout: 5000,
            maximumAge: 0
        }
    )
}

const map=L.map('map').setView([0, 0],10);
L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',{
    attribution :"opensteetmap"
}).addTo(map);

const marker= {};

socket.on("Receive-location", (data) => {
    const id=data.id;
    const lat=data.lat;
    const lon=data.lon; 
    map.setView([lat, lon], 13);
    if(marker[id]){
        marker[id].setLatLng([lat, lon]);
    } else {
        marker[id] = L.marker([lat, lon]).addTo(map);
    }

    socket.on("user-disconnected", (id) => {    
        if (marker[id]) {
            map.removeLayer(marker[id]);
            delete marker[id];
        }
    });
});