<template>

    <!-- CHARTER CHECKOUT  -->

    <div class="checkout_container">
        <h1>Charter Checkout</h1>
        <div class="checkout_wrapper">
            <div class="checkout_content">
                <div class="vehicle_description">
                    <div class="vehicle-image">
                        <img src="/assets/images/Coaster-bus.png" alt="">
                        <div class="vehicle_text">
                            <h3 class="text">Coaster Bus</h3>
                            <p>No of Vehicles: 0</p>
                        </div>
                    </div>

                </div>
                <div class="amount">
                    <h3>Starting From</h3>
                    <h3 class="price">#200,000.00</h3>
                </div>
            </div>
            <div class="checkout_quantity">
                <p>vehicle Quantity</p>
                <div class="cart_content">
                    <!-- <img src="/assets/images/delete.png" alt=""> -->
                    <i class="fas fa-trash"></i>
                    <p class="number">0</p>
                    <p class="plus">+</p>
                </div>
            </div>
            <button> <a href="">Proceed</a></button>
        </div>
    </div>

    <!-- RENTAL INFORMATION -->

    <div class="rental_container">
        <h1>Rental Information</h1>
        <div class="rental_content">
            <div class="rental_image">
                <div>
                    <h5>0 vehicle selected</h5>
                </div>
                <!-- <div><img src="/assets/images/Coaster-bus.png" alt=""></div> -->
            </div>
            <div class="rental_descriptions">
                <h3>When would this rental begin?</h3>
                <p>Please provide your departure date and other details for your rental request.</p>
                <div class="rental_time">
                    <div>
                        <p>Departure Date</p>
                        <input type="date" value="">
                    </div>
                    <div>
                        <p>Departure Time</p>
                        <input type="time" value="">
                    </div>
                </div>
                <div class="rental_returnTrip">
                    <div class="rental_checkbox">
                        <div>
                            <h4>Enable Return Trip</h4>
                            <p> Would you like to return with our Transplify</p>
                        </div>
                        <div class="checkbox">
                            <input type="checkbox" name="" id="check">
                            <label for="check" class="button"></label>
                        </div>

                    </div>

                    <div class="rental_time">
                        <div>
                            <p>Return Date</p>
                            <input type="date" value="">
                        </div>
                        <div>
                            <p>Return Time</p>
                            <input type="time" value="">
                        </div>
                    </div>
                    <button> <a href="">Proceed</a></button>
                </div>
            </div>
        </div>
    </div>


    <!-- LOCATION -->

    <div class="location_container">
        <h1>Location</h1>
        <div class="location_content">
            <div>
                <h3>Set location for vehicles</h3>
                <p>Provide the pickup and drop off locations all vehicles to proceed</p>
            </div>
        </div>
        <h4>Location #1 <div></div>
        </h4>
        <div class="location_description">
            <div class="location_input">
                <i class="fas fa-circle icon"></i>
                <input type="text" name="" id="" placeholder="Pick up location">
                <i class="fas fa-times clear-icon"></i>
            </div>
            <div class="stop_over">
                <a href="">Add stop</a>
            </div>
            <div class="location_input">
                <i class="fas fa-location-dot icon"></i>
                <input type="text" name="" id="" placeholder="Search destination">
                <i class="fas fa-times clear-icon"></i>
            </div>
        </div>
        <button> <a href="">Proceed</a></button>
    </div>


    <!-- RENTAL SUMMMARY -->

    <div class="rental_container">
        <h1>Rental Summary</h1>
        <div class="rental_content">
            <h3>Rental details</h3>
            <div class="rental_description">
                <div class="rental_iconText">
                    <div class="rental_icons">
                        <i class="fas fa-circle icons"></i>
                        <p>Picked location</p>
                    </div>
                    <div class="rental_icons">
                        <i class="fas fa-location-dot icons"></i>
                        <p>Searched destination</p>
                    </div>
                </div>

                <div class="checkout_content">
                    <div class="vehicle_description">
                        <div class="vehicle-image">
                            <img src="/assets/images/Coaster-bus.png" alt="">
                            <div class="vehicle_text">
                                <h3 class="text">Coaster Bus</h3>
                                <p>No of Vehicles: 0</p>
                            </div>
                        </div>
                    </div>
                    <div class="amount">
                        <h3>Starting From</h3>
                        <h3 class="price">#200,000.00</h3>
                    </div>
                </div>
            </div>

            <div class="rental_informations">
                <div class="rental_info">
                    <p>Ticket Type</p>
                    <h4>One Way</h4>
                </div>
                <div class="rental_info">
                    <p>Departure Date</p>
                    <h4>Date Chosen</h4>
                </div>

                <div class="rental_info" >
                    <p>Starting price</p>
                    <h3 class="price">#200,000.00</h3>
                </div>
                <div class="rental_confirmation">
                    <input type="checkbox" name="" id="">
                    <p>I agree that the total amount to be paid for this charter request is
                        subject to a further review by our team. Click to view our Terms
                        of Service
                    </p>
                </div>


            </div>
        </div>
    </div>
</template>

<script setup>
import '@fortawesome/fontawesome-free/css/all.css'
</script>

<style scoped>
.checkout_container {
    margin-top: 150px;
    padding: 0 120px;
}

h1 {
    font-size: 30px;
    font-weight: bold;
    line-height: 1.2;
    color: #113768;
    text-align: center;
}

.checkout_content {
    display: flex;
    justify-content: space-between;
    align-items: center;
}

.checkout_wrapper {
    max-width: 100%;
    box-shadow: 0 2px 4px 0 rgba(0, 0, 0, 0.2);
    transition: 0.3s;
    border-radius: 20px;
    padding: 10px;
    margin: 40px 0;
}

.vehicle-image img {
    width: 20%;
}

.vehicle-image {
    display: flex;
    gap: 20px;
    align-items: center;

}

.checkout_quantity {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-top: 70px;
    border-top: 1px solid rgb(226, 226, 226);
}

.cart_content {
    display: flex;
    gap: 50px;
    align-items: center;
    margin-top: 20px;
}

.cart_content img {
    background: red;
    color: white;
}

.price {
    color: #113768;
}

h5 {
    font-weight: bold;
    line-height: 1.2;
    color: #113768;
    text-align: start;
    margin-bottom: 7px;
}

h4 {
    font-weight: bold;
    line-height: 1.2;
    color: #113768;
    text-align: start;
    margin-bottom: 7px;
}

h3 {

    font-size: 21px;
    font-weight: bold;
    line-height: 1.2;
    color: #113768;
    text-align: start;
    margin-bottom: 7px;
}

p {
    font-size: 16px;
    color: #113768;
    /* width: 100%; */
    font-family: "Lato", sans-serif;
    font-weight: 400;

}

.cart_content i {
    color: white;
    background: red;
    padding: 10px;
    border-radius: 50%;
}

.plus {
    padding: 9px 15px;
    background: black;
    border-radius: 50%;
    color: white;
    cursor: pointer;
    text-align: center;
}

button {
    border: none;
    color: white;
    cursor: pointer;
    background: #113768;
    transition: transform 0.3s ease;
    padding: 20px 80px;
    display: block;
    margin: 0 auto;
    margin-top: 70px;
    margin-bottom: 30px;
}

button:hover {
    background-color: #ef9137;
    color: white;
}


/* Rental-Code */
.rental_container {
    margin-top: 50px;
    padding: 0 120px;
}

.rental_container h1 {
    margin: 50px 0;
}

.rental_content {
    width: 100%;
}

/* .rental_image {
    display: flex;
    gap: 20px;
    align-items: center;
}

.rental_image img {
    width: 5%;
} */

.rental_time {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin: 20px 0;
}

.rental_time input {
    width: 480px;
    height: 50px;
    font-size: 20px;
    border: none;
    outline: none;
    background: #f0f8ff;
    color: #113768;
    padding: 10px;
    border: 1px solid #ccc;
    border-radius: 6px;
}

.rental_time input:focus {
    border: 1px solid #113768;
}

.rental_time p {
    margin-bottom: 7px;
}

.rental_checkbox {
    display: flex;
    justify-content: space-between;
    align-items: center;
}

.checkbox {
    margin: 10px 0;
    display: flex;
}

.button {
    background: #d2d2d2;
    width: 70px;
    height: 40px;
    border-radius: 100px;
    cursor: pointer;
    position: relative;
    transition: 0.3s;
}

.button::before {
    position: absolute;
    content: "";
    background: #fff;
    width: 30px;
    height: 30px;
    border-radius: 200px;
    margin: 5px;
    transition: 0.3s;
}

input:checked+.button {
    background: green;

}

input:checked+.button::before {
    transform: translateX(30px);

}

.checkbox input {
    display: none;
}



/* Location Code */
.location_container {
    margin-top: 50px;
    padding: 0 120px;
}

.location_container h1 {
    margin: 50px 0;
}

.location_content p {
    margin-bottom: 40px;
}

span {
    border-bottom: 1px solid grey;
}

.location_description {
    width: 100%;
    padding: 0 20px;
    border: 1px solid grey;
    margin: 20px 0;
    border-radius: 20px;
}

.location_input input {
    width: 100%;
    height: 50px;
    font-size: 18px;
    border: none;
    outline: none;
    background: #f0f8ff;
    color: #113768;
    padding: 10px;
    border: 1px solid #ccc;
    border-radius: 6px;
}

.location_input input::placeholder {
    background: white;
}

.location_input {
    position: relative;
    width: 100%;
    height: 50px;
    margin: 30px 0;
}

.clear-icon {
    position: absolute;
    right: 12px;
    top: 50%;
    transform: translateY(-50%);
    color: #999;
    cursor: pointer;
    font-size: 16px;
    pointer-events: auto;
}

.icon {
    position: absolute;
    left: -15px;
    top: 40%;
    font-size: 12px;
}

.stop_over a {
    color: black;
    padding: 10px 20px;
    border-radius: 50px;
    background: #ebebeb;
    font-size: 16px;
    color: #113768;
    width: 100%;
    font-family: "Lato", sans-serif;
    font-weight: 400;
}

/* Renatl code */
.rental_container {
    margin-top: 50px;
    padding: 0 120px;
}

.rental_description {
    border: 1px solid grey;
    border-radius: 10px;
    margin: 30px 0;
    padding: 10px;
}

.rental_iconText {
    background: #ebebeb;
    padding: 20px;
    border-radius: 10px 10px 0 0;

}

.rental_icons {
    display: flex;
    gap: 10px;
    align-items: center;
    margin: 10px 0;

}

.rental_icons .icons {
    font-size: 15px;
    color: #113768;
}

.rental_info{
    display: flex;
    align-items: center;
    justify-content: space-between;
}

.rental_confirmation{
    display: flex;
    gap: 10px;
    align-items: center;
    margin: 40px 0;
}

@media (max-width: 1024px) {
    .checkout_container {
        padding: 10px 12px;
        margin-top: 0;
    }

    .rental_container {
        padding: 10px 12px;
        margin-top: 0;
    }

    .location_container {
        padding: 10px 12px;
        margin-top: 0;
    }

}

@media (max-width:800px) {

    .rental_time {
        display: block;
    }

    .rental_time input {
        width: 100%;
    }
}


@media (max-width:480px) {
    .vehicle-image img {
        width: 30%;
    }

    .checkout_content {
        display: block;
    }

    .amount {
        display: flex;
        justify-content: space-between;
        margin-top: 40px;
    }

    button {
        width: 100%;
    }

    .cart_content {
        gap: 30px;
    }

    .rental_time {
        display: block;
    }

    .rental_time input {
        width: 100%;
    }
}
</style>
