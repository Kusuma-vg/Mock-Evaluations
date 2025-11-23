function displayCar(){
    console.log("I am displaying Car.");
}
function displayTruck(){
    console.log("I am displaying Truck.");
}
function displayBike(){
    console.log("I am displaying Bike.");
}

function vehicleInfo(vehicleCategory, callbackFn){
    console.log(`Displaying Category Type: ${vehicleCategory}`);
    callbackFn();
    console.log("Finished");
}

vehicleInfo("Car", displayCar)
vehicleInfo("Truck", displayTruck)
vehicleInfo("Bike", displayBike)
