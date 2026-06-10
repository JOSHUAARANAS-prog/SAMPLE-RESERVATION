document.getElementById('bookingForm').addEventListener('submit', function(e){
e.preventDefault();

const venue=document.getElementById('venue');
const pax=parseInt(document.getElementById('pax').value);
const cap=parseInt(venue.options[venue.selectedIndex].dataset.cap);

if(pax>cap){
document.getElementById('result').innerHTML=
'Reservation rejected. Capacity exceeded. Venue capacity: '+cap;
return;
}

document.getElementById('result').innerHTML=
'Reservation submitted. Status: PENDING APPROVAL.';
});
