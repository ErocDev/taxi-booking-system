//Customer Login Page
if (window.location.pathname === "/customer-login"){
        //Display alert when account has been successfully created from sign up page
        const params = new URLSearchParams(window.location.search)
        if (params.get("success") == "true"){
            alert("Account successfully created! Please proceed to login!")
    }
}

// Customer dashboard page
if (window.location.pathname === "/customer"){
    const btn = document.getElementById("requestButton");
    const status = document.getElementById("status");

    const params = new URLSearchParams(window.location.search);
    const user_id = params.get("user-id");

    //Event listener for request button
    btn.addEventListener("click", async () => {
        try{
            const res = await fetch("/customer/request", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({customer_id: user_id})});

            const message = await res.text();
            status.innerText = message;
            if (message != "No drivers available at the moment!"){
                btn.style.visibility = "hidden";
            }
        } catch (error){
            console.error(error);
            status.innerText = "Error Requesting Taxi";
        }
    })

    // Hamburger menu logic
    let ddm = document.getElementById("ddm");
    let addClass = document.getElementById("appear");

    ddm.addEventListener("click",() =>{
        addClass.classList.toggle("appear");
    })

    // Interval to check for any trips that have been requested and add html to requestInfo div
    setInterval(async () => {
        try{
            const res = await fetch(`/customer/current-trip?user-id=${user_id}`);
            const data = await res.json();
            console.log("Interval");

            if (data.found) {
                const trip = data.trip;
                const driver = data.driver;

                status.textContent = "Driver Found!";
                document.getElementById("requestInfo").innerHTML = `
                <p>Driver Name: ${driver.first_name}</p>
                <p>Pickup Location: ${trip.pickup_location}</p>
                <p>Destination: ${trip.destination}</p>
                <p>Fare: ${trip.fare}</p>
                <button id="check-in" data-trip-id="${trip.trip_id}">Check In</button>
                `;
                
                //Logic for check in button
                const checkInButton = document.getElementById("check-in");
                checkInButton.addEventListener("click", async () => {
                    const tripId = checkInButton.dataset.tripId;
                    console.log(tripId);
                    try{
                        const res = await fetch("/customer/check-in", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({tripId: tripId})});
                        const message = await res.text();
                        document.getElementById("requestInfo").innerHTML = "";
                        status.innerText = message;
                        btn.style.visibility = "visible";
                    } catch (error){
                        console.log(error);
                    }
                })

            } 
            else{
                document.getElementById("requestInfo").innerHTML = "";
            }
        } catch (error){
            console.log(error);
        }
    }, 1000)
}

// Driver Dashboard
let driverStatus = "unavailable";
if (window.location.pathname === "/driver"){
    const btn = document.getElementById("shiftButton");
    const status = document.getElementById("status");

    const params = new URLSearchParams(window.location.search);
    const user_id = params.get("user-id")
    //Logic for starting and stopping shit
    btn.addEventListener("click", async () => {
        try{
            // Connect to DB and update status
            if (driverStatus == "unavailable"){
                driverStatus = "available";
                const res = await fetch("/driver/shift", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({userId: user_id, status: driverStatus})});
                message = await res.text();
                btn.textContent = "Stop Shift";
                btn.className = "driver__stop_button";
                driverStatus = "available";
                status.innerText = message;
            }
            else{
                driverStatus = "unavailable"
                const res = await fetch("/driver/shift", {method: "POST", headers: {"Content-Type": "application/json"}, body: JSON.stringify({userId: user_id, status: driverStatus})});
                message = await res.text();
                btn.textContent = "Start Shift";
                btn.className = "driver__start_button";
                status.textContent = message;
            }

            
            
        } catch (error){
            console.log(error);
            driverStatus = "unavailable";
            btn.textContent = "Start Shift";
        }
    })
    // Hamburger menu icon logic
    let ddm = document.getElementById("ddm");
    let addClass = document.getElementById("appear");

    ddm.addEventListener("click",() =>{
        addClass.classList.toggle("appear");
    })

    //Interval for checking for requests
    setInterval(async () => {
        try{
            if (driverStatus == "available"){
                const res = await fetch(`/driver/new-trip?user-id=${user_id}`);
                const data = await res.json();
                if (data.found){
                    const trip = data.trip;
                    const passengerInfo = data.passengerInfo;
                    document.getElementById("status").textContent = "Customer Found!";
                    const requestInfoBox = document.getElementById("requestInfo");
                    requestInfoBox.innerHTML = `
                    <img src = "/images/map_brev.png" class = "map_image">
                    <p>Passenger Name: ${passengerInfo.first_name}</p>
                    <p>Phone number: ${passengerInfo.phone_number}</p>
                    <p>Pickup Location: ${trip.pickup_location}</p>
                    <p>Drop-off Location: ${trip.destination}</p>
                    <button type="button" class="driver__accept_button">Accept</button>`
                }
                else{
                    const requestInfoBox = document.getElementById("requestInfo");
                    requestInfoBox.innerHTML = "";
                    status.innerText = "Searching for requests...";
                }
            }
            else{
                const requestInfoBox = document.getElementById("requestInfo");
                requestInfoBox.innerHTML = "";
            }
        } catch (error){
            console.log("Catched Error!: " + error.message);
        }
    }, 1000)
}


