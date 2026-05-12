const btn = document.getElementById("sosBtn");
const locationText = document.getElementById("location");

btn.addEventListener("click", ()=>{

  alert("Emergency Alert Sent!");

  getLocation();

});

function getLocation(){

  if(navigator.geolocation){

    navigator.geolocation.getCurrentPosition((position)=>{

      let lat = position.coords.latitude;
      let lon = position.coords.longitude;

      locationText.innerHTML =
      `Latitude: ${lat} <br> Longitude: ${lon}`;

      // Google Map
      document.getElementById("map").innerHTML = `
      <iframe
      width="100%"
      height="100%"
      src="https://maps.google.com/maps?q=${lat},${lon}&z=15&output=embed">
      </iframe>
      `;

    });

  }else{
    alert("Location not supported");
  }

}

/* Emergency Contacts */

function callPolice(){
  alert("Calling Police: 100");
}

function callWomenHelpline(){
  alert("Calling Women Helpline: 1091");
}

function callAmbulance(){
  alert("Calling Ambulance: 108");
}

/* Share Location */

function shareLocation(){

  alert("Location Shared Successfully!");

}

/* Fake Call */

function fakeCall(){

  alert("Incoming Fake Call...");

}

/* Siren */

function playSiren(){

  let audio = document.getElementById("sirenAudio");

  audio.play();

}