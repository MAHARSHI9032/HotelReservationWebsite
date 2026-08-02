const bookingForm = document.getElementById("bookingForm");
const bookingTable = document.getElementById("bookingTable");

let bookings = JSON.parse(localStorage.getItem("hotelBookings")) || [];

displayBookings();

bookingForm.addEventListener("submit", function(e){

    e.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const checkin = document.getElementById("checkin").value;
    const checkout = document.getElementById("checkout").value;
    const room = document.getElementById("room").value;
    const message = document.getElementById("message").value.trim();

    if(name=="" || email=="" || phone=="" || room==""){
        alert("Please fill all required fields.");
        return;
    }

    if(checkin >= checkout){
        alert("Check-Out date must be after Check-In date.");
        return;
    }

    let alreadyBooked = bookings.some(function(booking){
        return booking.room === room;
    });

    if(alreadyBooked){
        alert("This room is already booked.");
        return;
    }

    bookings.push({
        name,
        email,
        phone,
        room,
        checkin,
        checkout,
        message
    });

    localStorage.setItem("hotelBookings", JSON.stringify(bookings));

    bookingForm.reset();

    displayBookings();

    alert("Booking Confirmed Successfully!");

});

function displayBookings(){

    bookingTable.innerHTML = "";

    if(bookings.length===0){

        bookingTable.innerHTML=`
        <tr>
            <td colspan="6">No Bookings Available</td>
        </tr>
        `;

        return;
    }

    bookings.forEach(function(booking,index){

        bookingTable.innerHTML+=`

        <tr>

            <td>${booking.name}</td>

            <td>${booking.phone}</td>

            <td>${booking.room}</td>

            <td>${booking.checkin}</td>

            <td>${booking.checkout}</td>

            <td>

                <button onclick="cancelBooking(${index})">

                    Cancel

                </button>

            </td>

        </tr>

        `;

    });

}

function cancelBooking(index){

    let confirmDelete = confirm("Cancel this booking?");

    if(confirmDelete){

        bookings.splice(index,1);

        localStorage.setItem("hotelBookings", JSON.stringify(bookings));

        displayBookings();

        alert("Booking Cancelled Successfully.");

    }

}