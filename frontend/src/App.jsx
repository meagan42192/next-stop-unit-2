import Login from './components/pages/Login';
import './App.css';
import PackingList from './components/pages/PackingListPage';
import HomePage from './components/pages/HomePage';
import { Routes, Route } from 'react-router-dom';
import Footer from './components/layout/Footer';
import DestinationDetailsPage from './components/pages/DestinationDetailsPage';
import MyTripsPage from './components/pages/MyTripsPage';
import AboutPage from './components/pages/AboutPage';
import ErrorPage from './components/pages/ErrorPage';
import TripDetailsPage from "./components/pages/TripDetailsPage.jsx";
import PackingListDetailsPage from './components/pages/PackingListDetailsPage';

function App() {

    return (
        <>
            <Routes>
                <Route path="/" element={<Login />} />

                <Route path="/home" element={<HomePage />} />

                <Route path="/list" element={<PackingList />} />

                <Route path="/about" element={<AboutPage />} />

                <Route path="*" element={<ErrorPage />} />

                <Route path="/trips/:id" element={<TripDetailsPage />} />

                <Route path="/list/:id" element={<PackingListDetailsPage />} />


                <Route
                    path="/destination/:id"
                    element={
                        <DestinationDetailsPage/>
                    }
                />
                    <Route
                        path="/trips"
                        element={
                            <MyTripsPage/>
                        }
                    />
            </Routes>

            <Footer />
        </>
    );
}

export default App;