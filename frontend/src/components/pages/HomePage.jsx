import { useState, useContext } from "react";
import  { DataContext } from "../../context/DataContext.jsx";
import DestinationCard from "../common/DestinationCard";
import Header from "../layout/Header";
import { Link } from "react-router-dom";
import ErrorPage from "./ErrorPage";

const HomePage = () => {
    const [searchQuery, setSearchQuery] = useState('');
    const { allDestinations, isLoading, destinationsError } = useContext(DataContext);
    const filteredDestinations = allDestinations.filter((destination) =>
        destination.location.toLowerCase().includes(searchQuery.toLowerCase())
    );

        if (isLoading) {
            return (
                <p>Loading destinations...</p>
            );
        }

        if (destinationsError) {
            return (
                <ErrorPage>
                    <p>{destinationsError}</p>
                </ErrorPage>
            );
        }

            let homeJSX = filteredDestinations.map((destination) => {
                return (
                    <Link
                        key={destination.id}
                        to={`/destination/${destination.id}`}
                    >
                        <li className="destination-card-item">
                            <DestinationCard destination={destination} />
                        </li>
                    </Link>
                );
            });

            return (
                <>
                <Header />
                <main>
                    <div className="homepage-quotes">
                        <h1 className="homePage-header">Where will your next adventure take you?</h1>
                        <h2 className="homePage-header-2"><small>Explore destinations and start planning your perfect trip.</small></h2>
                    </div>
                    <div className="search-destinations">
                        <input
                            type="text"
                            placeholder="Type to filter..."
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                        />
                    </div>
                    {filteredDestinations.length ? (
                        <div className="destination-card">{homeJSX}</div>
                    ) : (
                        <p>
                            There are no items to display
                        </p>
                    )}
                </main>
                </>
            );
};

export default HomePage;