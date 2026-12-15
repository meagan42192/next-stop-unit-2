import {createContext, useEffect, useState} from "react";

export const DataContext = createContext();

export const DataContextProvider = ({ children }) => {
    const [isLoading, setIsLoading] = useState(true);
    const [tripsLoading, setTripsLoading] = useState(true);
    const [excursionsLoading, setExcursionsLoading] = useState(true);
    const [allDestinations, setAllDestinations] = useState([]);
    const [destinationsError, setDestinationsError] = useState('');
    const [allExcursions, setAllExcursions] = useState([]);
    const [excursionsError, setExcursionsError] = useState('');
    const [allTrips, setAllTrips] = useState([]);
    const [tripsError, setTripsError] = useState('');
    const [allPackingLists, setAllPackingLists] = useState([]);
    const [packingListsError, setPackingListsError] = useState('');
    const [packingListsLoading, setPackingListsLoading] = useState(true);
    const [allPackingItems, setAllPackingItems] = useState([]);
    const [packingItemsError, setPackingItemsError] = useState('');
    const [packingItemsLoading, setPackingItemsLoading] = useState(true);
    const [allTripPackingItems, setAllTripPackingItems] = useState([]);
    const [tripPackingItemsError, setTripPackingItemsError] = useState('');
    const [tripPackingItemsLoading, setTripPackingItemsLoading] = useState(true);

    const fetchDestinations = async () => {
        try {
            const response = await fetch('http://localhost:8080/api/destinations');

            if (!response.ok) {
                throw new Error(`ERROR - Status ${response.status}`);
            } else {
                const data = await response.json();
                setAllDestinations(data);
                setDestinationsError('');
            }
        } catch (error) {
            setDestinationsError(error.message);
        } finally {
            setIsLoading(false);
        }
    };

    const fetchExcursions = async () => {
        try {
            const response = await fetch('http://localhost:8080/api/excursions');

            if (!response.ok) {
                throw new Error(`ERROR - Status ${response.status}`);
            } else {
                const data = await response.json();
                setAllExcursions(data);
                setExcursionsError('');
            }
        } catch (error){
            setExcursionsError(error.message);
        } finally {
            setExcursionsLoading(false);
        }
    };

    const fetchTrips = async () => {
        try {
            const response = await fetch('http://localhost:8080/api/trips');

            if (!response.ok) {
                throw new Error(`ERROR - Status ${response.status}`);
            } else {
                const data = await response.json();
                setAllTrips(data);
                setTripsError('');
            }
        } catch (error){
            setTripsError(error.message);
        } finally {
            setTripsLoading(false);
        }
    };

    const fetchPackingLists = async () => {
        try {
            const response = await fetch('http://localhost:8080/api/packinglists');

            if (!response.ok) {
                throw new Error(`ERROR - Status ${response.status}`);
            } else {
                const data = await response.json();
                setAllPackingLists(data);
                setPackingListsError('');
            }
        } catch (error){
            setPackingListsError(error.message);
        } finally {
            setPackingListsLoading(false);
        }
    };

    const fetchPackingItems = async () => {
        try {
            const response = await fetch('http://localhost:8080/api/packingitems');

            if (!response.ok) {
                throw new Error(`ERROR - Status ${response.status}`);
            } else {
                const data = await response.json();
                setAllPackingItems(data);
                setPackingItemsError('');
            }
        } catch (error){
            setPackingItemsError(error.message);
        } finally {
            setPackingItemsLoading(false);
        }
    };

    const fetchTripPackingItems = async () => {
        try {
            const response = await fetch(
                `http://localhost:8080/api/trippackingitems`
            );

            if (!response.ok) {
                throw new Error(`ERROR-Status ${response.status}`);
            } else {
                const data = await response.json();
                setAllTripPackingItems(data);
                setTripPackingItemsError('');
            }
        } catch (error) {
            setTripPackingItemsError(error.message);
        } finally {
            setTripPackingItemsLoading(false);
        }
    }


    useEffect(() => {
        fetchDestinations();
        fetchExcursions();
        fetchTrips();
        fetchPackingLists();
        fetchPackingItems();
        fetchTripPackingItems();
    }, []);

    return (
        <DataContext.Provider
            value={{
                isLoading: isLoading || tripsLoading || excursionsLoading,
                allDestinations,
                destinationsError,
                fetchDestinations,
                allExcursions,
                excursionsError,
                fetchExcursions,
                allTrips,
                tripsError,
                fetchTrips,
                allPackingLists,
                packingListsError,
                packingListsLoading,
                fetchPackingLists,
                allPackingItems,
                packingItemsError,
                packingItemsLoading,
                fetchPackingItems,
                allTripPackingItems,
                tripPackingItemsError,
                tripPackingItemsLoading,
                fetchTripPackingItems
            }}>
            {children}
        </DataContext.Provider>
    );
};