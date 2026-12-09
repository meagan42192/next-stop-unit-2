import {createContext, useEffect, useState} from "react";

export const DataContext = createContext();

export const DataContextProvider = ({ children }) => {
    const [isLoading, setIsLoading] = useState(true);
    const [allDestinations, setAllDestinations] = useState([]);
    const [destinationsError, setDestinationsError] = useState('');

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

    useEffect(() => {
        fetchDestinations();
    }, []);

    return (
        <DataContext.Provider
            value={{
                isLoading,
                allDestinations,
                destinationsError,
                fetchDestinations
            }}>
            {children}
        </DataContext.Provider>
    );
};