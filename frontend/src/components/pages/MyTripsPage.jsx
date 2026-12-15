import { useState, useContext } from "react";
import { DataContext } from "../../context/DataContext.jsx";
import { Link } from "react-router-dom";
import ErrorPage from "./ErrorPage.jsx";
import Header from "../layout/Header";

const MyTripsPage = () => {

    const [activeTab, setActiveTab] = useState("upcoming");
    const [deleteError, setDeleteError] = useState('');
    const { allTrips, allExcursions, isLoading, tripsError, excursionsError, fetchTrips, fetchTripPackingItems } = useContext(DataContext);


    const upcomingTrips = allTrips.filter(
        (trip) => trip.status.toLowerCase() === "upcoming"
    );

    const pastTrips = allTrips.filter(
        (trip) => trip.status.toLowerCase() === "past"
    );

    const savedTrips = allTrips.filter(
        (trip) => trip.status.toLowerCase() === "saved"
    );


    const daysTraveled = pastTrips.reduce(
        (total, trip) => total + trip.destination.lengthOfStayDays,
        0
    );

    if (isLoading) {
        return <p>Loading trips...</p>
    }

    if (tripsError || excursionsError){
        return (
            <ErrorPage>
                <p>
                    {tripsError || excursionsError}
                </p>
            </ErrorPage>
        );
    }

    const handleSingleDelete = async (id) => {
        setDeleteError('');

        try {
            const response = await fetch(
                `http://localhost:8080/api/trips/delete/${id}`,
                {method: 'DELETE'}
            );

            if (!response.ok) {
                throw new Error (`ERROR - Status ${response.status}`);
            } else {
                await fetchTrips();
                await fetchTripPackingItems();
            }
        } catch (error) {
            setDeleteError(error.message);
        }
    };

    return (
        <>
            <Header />

            <main className="my-trips-page">

                <h1 className="my-trips-page-title">
                    My Trips
                </h1>

                <h2>
                    View and manage your upcoming adventures
                </h2>

                {deleteError && (
                    <p>{deleteError}</p>
                )}


                {/* Dashboard */}

                <section className="my-trips-dashboard">

                    <div className="dashboard-stat">
                        <div>
                            <h2>{upcomingTrips.length}</h2>
                            <p>Upcoming Trips</p>
                        </div>
                    </div>

                    <div className="dashboard-stat">
                        <div>
                            <h2>{daysTraveled}</h2>
                            <p>Days Traveled</p>
                        </div>
                    </div>

                    <div className="dashboard-stat">
                        <div>
                            <h2>{savedTrips.length}</h2>
                            <p>Saved Destinations</p>
                        </div>
                    </div>

                </section>


                {/* Tabs */}

                <section className="my-trips-tabs">

                    <button
                        className={activeTab === "upcoming" ? "active-tab" : ""}
                        onClick={() => setActiveTab("upcoming")}
                    >
                        Upcoming Trips
                    </button>

                    <button
                        className={activeTab === "past" ? "active-tab" : ""}
                        onClick={() => setActiveTab("past")}
                    >
                        Past Trips
                    </button>

                    <button
                        className={activeTab === "saved" ? "active-tab" : ""}
                        onClick={() => setActiveTab("saved")}
                    >
                        Saved Destinations
                    </button>

                </section>


                {/* Upcoming Trips */}

                {activeTab === "upcoming" && (
                    <section className="trips-booked-cards">
                        {upcomingTrips.length > 0 ? (
                            upcomingTrips.map((trip) => (
                                <div className="trip-card" key={trip.id}>
                                    <img
                                        className="trip-card-image"
                                        src={trip.destination.image}
                                        alt={trip.destination.location}
                                    />

                                    <div className="trip-card-content">
                                        <h2>
                                            <Link to={`/trips/${trip.id}`}>
                                                {trip.tripName}
                                            </Link>
                                        </h2>
                                        <p>
                                            {trip.destination.lengthOfStayDays} Days
                                        </p>


                                        <div className="trip-plan-details">
                                            <div>
                                                <strong>Flight</strong>
                                                <p>
                                                    {trip.destination.airline}
                                                </p>
                                                <p>
                                                    ${trip.destination.flightCost}
                                                </p>
                                            </div>


                                            <div>
                                                <strong>Hotel</strong>
                                                <p>
                                                    {trip.destination.hotelName}
                                                </p>
                                                <p>
                                                    ${trip.destination.hotelCost}
                                                </p>
                                            </div>
                                            <div>
                                                <strong>Excursions</strong>
                                                <p>
                                                    {allExcursions.filter(
                                                        (excursion) => excursion.destination.id === trip.destination.id).length}
                                                    Activities
                                                </p>
                                            </div>
                                        </div>

                                        <div className="trip-card-bottom">

                                            <strong>
                                                Trip Total
                                            </strong>

                                            <span>
                                                ${trip.destination.tripTotal}
                                            </span>

                                            <button
                                                onClick={() =>
                                                    handleSingleDelete(
                                                        trip.id
                                                    )
                                                }
                                            >
                                                Delete
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            ))
                        ) : (
                            <p>No upcoming trips yet.</p>
                        )}
                    </section>
                )}


                {/* Past Trips */}

                {activeTab === "past" && (
                    <section className="trips-booked-cards">
                        {pastTrips.length > 0 ? (
                            pastTrips.map((trip) => (
                                <div className="trip-card" key={trip.id}>
                                    <img
                                        className="trip-card-image"
                                        src={trip.destination.image}
                                        alt={trip.destination.location}
                                    />
                                    <div className="trip-card-content">

                                        <h2>
                                            <Link to={`/trips/${trip.id}`}>
                                                {trip.tripName}
                                            </Link>
                                        </h2>

                                        <p>
                                            {trip.destination.lengthOfStayDays} Days
                                        </p>

                                        <div className="trip-plan-details">

                                            <div>
                                                <strong>Flight</strong>
                                                <p>
                                                    {trip.destination.airline}
                                                </p>
                                                <p>
                                                    ${trip.destination.flightCost}
                                                </p>
                                            </div>

                                            <div>
                                                <strong>Hotel</strong>
                                                <p>
                                                    {trip.destination.hotelName}
                                                </p>
                                                <p>
                                                    ${trip.destination.hotelCost}
                                                </p>
                                            </div>

                                            <div>
                                                <strong>Excursions</strong>
                                                <p>
                                                    {allExcursions.filter(
                                                        (excursion) => excursion.destination.id === trip.destination.id).length}
                                                    Activities
                                                </p>
                                            </div>

                                        </div>

                                        <div className="trip-card-bottom">

                                            <strong>
                                                Trip Total
                                            </strong>

                                            <span>
                                                ${trip.destination.tripTotal}
                                            </span>

                                            <button
                                                onClick={() =>
                                                    handleSingleDelete(
                                                        trip.id
                                                    )
                                                }
                                            >
                                                Delete
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            ))
                        ) : (
                            <p>No past trips yet.</p>
                        )}
                    </section>
                )}


                {/* Saved Destinations */}

                {activeTab === "saved" && (
                    <section className="trips-booked-cards">
                        {savedTrips.length > 0 ? (
                            savedTrips.map((trip) => (
                                <div className="trip-card" key={trip.id}>
                                    <img
                                        className="trip-card-image"
                                        src={trip.destination.image}
                                        alt={trip.destination.location}
                                    />
                                    <div className="trip-card-content">
                                        <h2>
                                            <Link to={`/trips/${trip.id}`}>
                                                {trip.tripName}
                                            </Link>
                                        </h2>
                                        <p>
                                            {trip.destination.lengthOfStayDays} Days
                                        </p>

                                        <div className="trip-plan-details">
                                            <div>
                                                <strong>Flight</strong>
                                                <p>
                                                    {trip.destination.airline}
                                                </p>
                                                <p>
                                                    ${trip.destination.flightCost}
                                                </p>
                                            </div>
                                            <div>
                                                <strong>Hotel</strong>
                                                <p>
                                                    {trip.destination.hotelName}
                                                </p>
                                                <p>
                                                    ${trip.destination.hotelCost}
                                                </p>
                                            </div>
                                            <div>
                                                <strong>Excursions</strong>
                                                <p>
                                                    {allExcursions.filter(
                                                        (excursion) => excursion.destination.id === trip.destination.id).length}
                                                    Activities
                                                </p>
                                            </div>
                                        </div>

                                        <div className="trip-card-bottom">
                                            <strong>
                                                Trip Total
                                            </strong>
                                            <span>
                                                ${trip.destination.tripTotal}
                                            </span>
                                            <button
                                                onClick={() =>
                                                    handleSingleDelete(
                                                        trip.id
                                                    )
                                                }
                                            >
                                               Delete
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            ))
                        ) : (
                            <p>No saved destinations yet.</p>
                        )}
                    </section>
                )}
            </main>
        </>
    );
};

export default MyTripsPage;