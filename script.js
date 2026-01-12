function filterRooms(status){
  let rooms = document.querySelectorAll(".card");

  rooms.forEach(room=>{
    if(status==="all"){
      room.style.display="block";
    }else{
      if(room.dataset.status===status){
        room.style.display="block";
      }else{
        room.style.display="none";
      }
    }
  });
}

// Navigation functions
function goToApp() {
  document.getElementById('landingPage').style.display = 'none';
  document.getElementById('appPage').style.display = 'block';
  document.getElementById('menuPage').style.display = 'none';
}

function goToLanding() {
  document.getElementById('landingPage').style.display = 'flex';
  document.getElementById('appPage').style.display = 'none';
  document.getElementById('menuPage').style.display = 'none';
}

function showMenu() {
  document.getElementById('menuPage').style.display = 'block';
  document.getElementById('appPage').style.display = 'none';
}

function closeMenu() {
  document.getElementById('menuPage').style.display = 'none';
  document.getElementById('appPage').style.display = 'block';
}

// Page navigation functions
function showBookings() {
  document.getElementById('menuPage').style.display = 'none';
  document.getElementById('bookingsPage').style.display = 'block';
}

function showSettings() {
  document.getElementById('menuPage').style.display = 'none';
  document.getElementById('settingsPage').style.display = 'block';
}

function showAbout() {
  document.getElementById('menuPage').style.display = 'none';
  document.getElementById('aboutPage').style.display = 'block';
}

function showContact() {
  document.getElementById('menuPage').style.display = 'none';
  document.getElementById('contactPage').style.display = 'block';
}
