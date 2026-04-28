<template>
    <div class="container">
        <div class="hire-vehicle-container">

            <div class="hire-vehicle-list">

                <div class="vehicle-list">
                    <div class="Vehicle">
                        <div class="vehicle-image">
                            <img src="/assets/images/Coaster-bus.png" alt="">
                        </div>

                        <div class="vehicle-details">
                            <div>
                                <h3 class="text">Coaster Bus</h3>
                                <div class="star">
                                    <span class="span"><img src="/assets/images/rating.png" alt="">5.0</span>
                                </div>
                            </div>
                            <div>
                                <h3>Starting From</h3>
                                <h3 class="price">#200,000.00</h3>
                            </div>

                        </div>
                        <div class="vehicle-description">
                            <p>Spacious, reliable, and built for comfort, the Transplify Coaster Bus
                                is the perfect choice for transporting medium to large groups.
                                With seating for up to 30 passengers, it’s ideal for corporate events,
                                staff shuttles, retreats, and long-distance trips. Enjoy air-conditioned
                                comfort, ample legroom, and a smooth ride — all backed by Transplify’s
                                commitment to safety and punctuality.
                            </p>
                        </div>

                        <div class="vehicle-icons">
                            <div class="vehicle-icon">
                                <h3>Amenities</h3>
                                <span class="span"><img src="/assets/images/seat_chair.png" alt="">Seats</span>
                                <span class="span"><img src="/assets/images/Air-Conditioner.png" alt="">A/C</span>
                            </div>

                        </div>
                        <div class="vehicle-icons">
                            <div class="vehicle-icon">
                                <h3>Things to know</h3>
                                <span class="span"><img src="/assets/images/check-in.png" alt="">
                                    <p>Pets are not allowed inside vehicle</p>
                                </span>
                                <span class="span"><img src="/assets/images/no-smoking.png" alt="">
                                    <p>No smoking</p>
                                </span>
                                <span class="span"><img src="/assets/images/pets.png" alt="">
                                    <p>Check into vehicle 30mins before time</p>
                                </span>
                            </div>

                        </div>
                    </div>

                    <div class="cart_wrapper">
                        <h3>Number of Vehicles</h3>
                        <div class="cart_container">
                            <div class="cart_content">
                                <p class="minus">-</p>
                                <p class="number">0</p>
                                <p class="plus">+</p>
                            </div>
                            <button> <a href="">Add to Charter</a></button>
                        </div>

                    </div>

                </div>


            </div>
        </div>
    </div>

</template>

<script setup>

</script>

<style scoped>
.container {
    margin: auto 0;
    padding: 100px 120px;
}

.hire-vehicle-container {
    display: inline-flex;
    gap: 30px;
    margin: 20px 0;
}

.hire-vehicle-list {
    max-width: 100%;
    box-shadow: 0 2px 4px 0 rgba(0, 0, 0, 0.2);
    transition: 0.3s;
    border-radius: 20px;
    padding: 20px;
    display: flex;
    margin: 40px 0;
}

.price {
    color: #113768;
}

.vehicle-image {
    border-radius: 20px;
    text-align: center;
    padding: 20px 20px;
    background-color: #fdf9f3;
    margin: 20px 0;
}

.vehicle-image img {
    margin: 20px 0;
    width: 100%;
    border-radius: 15px;
    object-fit: contain;
    cursor: pointer;
    transition: transform 0.3s ease;
}

.vehicle-image img:hover {
    transform: scale(0.95);
}

.vehicle-details {
    width: 100%;
    display: flex;
    justify-content: space-between;
}

.vehicle-details h3 {
    margin: 10px 0;
}

.vehicle-description p {
    line-height: 25px;
    font-size: 20px;
}

/* .vehicle-details p {
    width: 90%;
    font-size: 15px;
    line-height: 22px;
    color: rgb(94, 94, 94);
} */

.vehicle-icons {
    display: flex;
    align-items: center;
    text-align: center;
    margin-top: 20px;
}

.vehicle-icon {
    text-align: center;
    display: flex;
    flex-direction: column;
    gap: 30px;
    margin: 20px 0;
}

.span {
    align-items: center;
    text-align: center;
    display: flex;
    color: #5e5e5e;
    gap: 5px;
    font-size: 16px;
    color: #113768;
    width: 100%;
    font-family: "Lato", sans-serif;
    font-weight: 400
}

.span p {
    text-align: start;
}

h1 {
    font-size: 40px;
    font-weight: bold;
    line-height: 1.2;
    color: #113768;
}

h3 {

    font-size: 21px;
    font-weight: bold;
    line-height: 1.2;
    color: #113768;
    text-align: start;
}

p {
    font-size: 16px;
    color: #113768;
    width: 100%;
    font-family: "Lato", sans-serif;
    font-weight: 400;

}

.cart_wrapper h3 {
    margin-top: 50px;
}

.cart_container {
    width: 100%;
    display: flex;
    justify-content: space-between;
    align-items: center;
    text-align: center;
    margin: 20px 0;
}

.cart_content {
    display: flex;
    gap: 100px;
    padding: 10px 50px;
    box-shadow: 0 2px 4px 0 rgba(0, 0, 0, 0.2);
    border-radius: 10px;
}

.minus {
    padding: 7.5px 15px;
    background: grey;
    border-radius: 50%;
    color: white;
    cursor: pointer;
    text-align: center;
}

.plus {
    padding: 7.5px 15px;
    background: black;
    border-radius: 50%;
    color: white;
    cursor: pointer;
    text-align: center;
}

.number {
    padding: 10px;
    background: white;
    border-radius: 50%;
    color: black;
    cursor: pointer;
}

button {
    border: none;
    color: white;
    cursor: pointer;
    background: #113768;
    transition: transform 0.3s ease;
    padding: 20px 80px;
}

button:hover {
    background-color: #ef9137;
    color: white;
}

@media (max-width: 1024px) {
    .container {
        padding: 10px 12px;
    }

    .hire-vehicle {
        margin-top: 50px;
        padding: 1px 1px;
    }
}


@media (max-width:480px) {
    .container {
        margin: auto 0;
        padding: 10px;
    }

    .hire-vehicle-container {
        width: 100%;
    }

    .vehicle-list {
        width: 100%;
    }

    .vehicle-icons {
        width: 100%;
    }

    .vehicle-icon {
        width: 100%;
    }

    .vehicle-description p {
        line-height: 25px;
        font-size: 16px;
    }

    .cart_container {
        display: block;
    }

    .cart_content {
        width: 100%;
        margin-bottom: 30px;
        gap: 0;
    }

    .minus {
        width: 50px;


    }

    .plus {
        width: 50px;
    }

}
</style>