import { useContext } from "react";
import { DataContext } from "../../context/DataContext.jsx";
import { Link, useParams } from "react-router-dom";
import ErrorPage from "./ErrorPage.jsx";
import Header from "../layout/Header.jsx";

const TripDetailsPage = () => {
    const { allTrips, isLoading, tripsError } = useContext(DataContext);
    const { id } = useParams();
    const trip = allTrips.find(
        (trip) => trip.id === Number(id)
    );

    if (isLoading){
        return <p>Loading trip...</p>
    }

    if (tripsError) {
        return (
            <ErrorPage>
                <p>{tripsError}</p>
            </ErrorPage>
        );
    }

    if (!trip) {
        return <ErrorPage />;
    }

    return (
        <>
            <Header />

            <main className="trip-details-page">
                <Link to="/trips">Back to My Trips</Link>

                <h1>{trip.tripName}</h1>

                <img
                    className="trip-card-image"
                    src={trip.destination.image}
                    alt={trip.destination.location}
                    />

                <p>Destination: {trip.destination.location}</p>
                <p>Status: {trip.status}</p>
                <p>Start Date: {trip.startDate}</p>
                <p>End Date: {trip.endDate}</p>
            </main>
        </>
    );
};

export default TripDetailsPage;