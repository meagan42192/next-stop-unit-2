import { useContext, useState, useEffect } from "react";
import { DataContext } from "../../context/DataContext.jsx";
import { Link, useParams, useNavigate } from "react-router-dom";
import ErrorPage from "./ErrorPage.jsx";
import Header from "../layout/Header.jsx";

const TripDetailsPage = () => {
    const { allTrips, isLoading, tripsError, fetchTrips,
            allPackingLists, allPackingItems, packingListsLoading, packingItemsLoading,
            packingListsError, packingItemsError, allTripPackingItems, tripPackingItemsError,
            tripPackingItemsLoading, fetchTripPackingItems} = useContext(DataContext);
    const navigate = useNavigate();
    const [tripName, setTripName] = useState('');
    const [status, setStatus] = useState('');
    const [startDate, setstartDate] = useState('');
    const [endDate, setendDate] = useState('');
    const [updateError, setUpdateError] = useState('');
    const [selectedPackingListId, setSelectedPackingListId] = useState('');
    const [copyError, setCopyError] = useState('');
    const [packingUpdateError, setPackingUpdateError] = useState('');
    const [packingDeleteError, setPackingDeleteError] = useState('');

    const { id } = useParams();
    const trip = allTrips.find(
        (trip) => trip.id === Number(id)
    );

    const selectedTripPackingItems = allTripPackingItems.filter(
        (packingItem) => packingItem.trip.id === Number(id)
    );

    const selectedPackingItems = allPackingItems.filter(
        (packingItem) => packingItem.packingList.id === Number(selectedPackingListId)
    );

    useEffect(() => {
        if (trip) {
            setTripName(trip.tripName);
            setStatus(trip.status.toLowerCase());
            setstartDate(trip.startDate || '');
            setendDate(trip.endDate || '');
        }
        }, [trip]);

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

    const handleUpdateTrip = async (e) => {
        e.preventDefault();
        setUpdateError('');

        if (tripName.trim() === '') {
            setUpdateError('Trip name is required.');
            return;
        }

        if (startDate && endDate && endDate < startDate){
            setUpdateError('End date cannot be before start date');
            return;
        }

        const updatedTrip = {
            destinationId: trip.destination.id,
            tripName: tripName,
            status: status,
            startDate: startDate || null,
            endDate: endDate || null
        };

        try {
            const response = await fetch(
                `http://localhost:8080/api/trips/update/${trip.id}`,
                {
                    method: 'PUT',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify(updatedTrip)
                }
            );

            if (!response.ok){
                throw new Error(`ERROR - Status ${response.status}`);
            } else {
                await fetchTrips();
                navigate('/trips');
            }
        } catch (error){
            setUpdateError(error.message);
        }
    };

    const handleCopyPackingList = async () => {
        setCopyError('');

        if (selectedPackingItems.length === 0) {
            setCopyError('Please select a packing list with items.');
            return;
        }

        try {
            for (let i = 0; i < selectedPackingItems.length; i++) {

                const newItem = {
                    name: selectedPackingItems[i].name,
                    category: selectedPackingItems[i].category,
                    packed: false,
                    tripId: trip.id
                };

                const response = await fetch(
                    'http://localhost:8080/api/trippackingitems/add',
                    {
                        method: 'POST',
                        headers: {'Content-Type': 'application/json'},
                        body: JSON.stringify(newItem)
                    }
                );

                if (!response.ok) {
                    throw new Error(`ERROR - Status ${response.status}`);
                }
            }

            await fetchTripPackingItems();
            setSelectedPackingListId('');

        } catch (error) {
            setCopyError(error.message);
            await fetchTripPackingItems();
        }
    };

    const handlePackedItem = async (packingItem) => {
        setPackingUpdateError('');

            const updatedItem = {
                name: packingItem.name,
                category: packingItem.category,
                packed: !packingItem.packed,
                tripId: trip.id
            };

            try {
                const response = await fetch(
                    `http://localhost:8080/api/trippackingitems/update/${packingItem.id}`,
                    {
                        method: 'PUT',
                        headers: {'Content-Type': 'application/json'},
                        body: JSON.stringify(updatedItem)
                    }
                );

                if (!response.ok) {
                    throw new Error(`ERROR - Status ${response.status}`);
                } else {
                    await fetchTripPackingItems();
                }
            } catch (error) {
                setPackingUpdateError(error.message);
            }
        };

    const handleDeletePackingItem = async (id) => {
        setPackingDeleteError('');
        try {
            const response = await fetch(
                `http://localhost:8080/api/trippackingitems/delete/${id}`,
                {method: 'DELETE'}
            );
            if (!response.ok) {
                throw new Error(`ERROR-Status ${response.status}`);
            } else {
                await fetchTripPackingItems();
            }
        } catch (error) {
            setPackingDeleteError(error.message);
        }
    };

    return (
        <>
            <Header />

            <main className="trip-details-page">
                <Link className="back-link" to="/trips">Back to My Trips</Link>

                <h1>{trip.tripName}</h1>

                <img
                    className="trip-card-image"
                    src={trip.destination.image}
                    alt={trip.destination.location}
                    />

                <p>Destination: {trip.destination.location}</p>

                <form onSubmit={handleUpdateTrip}>

                    <div>
                        <label htmlFor="tripName">Trip Name</label>
                        <input
                            id="tripName"
                            type="text"
                            value={tripName}
                            onChange={(e) => setTripName(e.target.value)}
                            />
                    </div>

                    <div>
                        <label htmlFor="status">Trip Status</label>
                        <select
                            id="status"
                            value={status}
                            onChange={(e) => setStatus(e.target.value)}>

                            <option value="upcoming">Upcoming</option>
                            <option value="past">Past</option>
                            <option value="saved">Saved</option>
                        </select>
                    </div>

                    <div>
                        <label htmlFor="startDate">Start Date</label>
                        <input
                            id="startDate"
                            type="date"
                            value={startDate}
                            onChange={(e) => setstartDate(e.target.value)}
                            />
                    </div>

                    <div>
                        <label htmlFor="endDate">End Date</label>
                        <input
                            id="endDate"
                            type="date"
                            value={endDate}
                            onChange={(e) => setendDate(e.target.value)}
                            />
                    </div>

                    {updateError && (
                        <p>{updateError}</p>
                    )}

                    <button type="submit" className="submit-btn">
                        Save Changes
                    </button>
                </form>

                {trip.status.toLowerCase() === "upcoming" && (
                    <section className="trip-packing-checklist">
                        <h2>Trip Packing Checklist</h2>

                        <select value={selectedPackingListId} onChange={(e) => setSelectedPackingListId(e.target.value)}>
                            <option value="">Select a packing List</option>

                            {allPackingLists.map((packingList) => (
                                <option key={packingList.id} value={packingList.id}>
                                    {packingList.name}
                                </option>
                            ))}
                        </select>

                        {selectedPackingListId && (
                            <p>{selectedPackingItems.length} items in this packing list</p>
                        )}

                        <button type="button" className="action-btn" onClick={handleCopyPackingList}>
                            Copy to Trip
                        </button>

                        {copyError && (
                            <p>{copyError}</p>
                        )}

                        {packingUpdateError && (
                            <p>{packingUpdateError}</p>
                        )}

                        {packingDeleteError && (
                            <p>{packingDeleteError}</p>
                        )}

                        {tripPackingItemsError && (
                            <p>{tripPackingItemsError}</p>
                        )}

                        <ul className="my-packing-list-ul">
                            {selectedTripPackingItems.map((packingItem) => (
                                <li key={packingItem.id}>
                                    <label className={"packing-item-name"}>
                                        <input className="checkbox-input"
                                            type="checkbox"
                                               checked={packingItem.packed}
                                               onChange={() => handlePackedItem(packingItem)}
                                               />
                                        {packingItem.name}
                                    </label>

                                    <span className="packing-item-category">
                                        {packingItem.category}
                                    </span>
                                    <button className="action-btn delete-btn" type="button" onClick={() => handleDeletePackingItem(packingItem.id)}>
                                        Delete
                                    </button>
                                </li>
                            ))}
                        </ul>
                    </section>
                )}
            </main>
        </>
    );
};

export default TripDetailsPage;