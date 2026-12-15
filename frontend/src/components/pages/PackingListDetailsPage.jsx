import { useState, useContext } from "react";
import { useParams, Link } from "react-router-dom";
import { DataContext } from "../../context/DataContext.jsx";
import categories from "../../data/packingListCatData";
import Header from "../layout/Header";

function PackingListDetailsPage() {
    const {
        allPackingLists,
        allPackingItems,
        packingListsLoading,
        packingItemsLoading,
        packingListsError,
        packingItemsError,
        fetchPackingItems
    } = useContext(DataContext);

    const { id } = useParams();

    const [item, setItem] = useState("");
    const [selectedValue, setSelectedValue] = useState('');
    const [addItemError, setAddItemError] = useState('');
    const [deleteItemError, setDeleteItemError] = useState('');

    const selectedPackingList = allPackingLists.find(
        (packingList) => packingList.id === Number(id)
    );

    const selectedPackingItems = allPackingItems.filter(
        (packingItem) => packingItem.packingList.id === Number(id)
    );

    const handleChange = (event) => {
        setSelectedValue(event.target.value);
    };

    if (packingListsLoading || packingItemsLoading) {
        return <p>Loading packing list...</p>;
    }

    if (packingListsError || packingItemsError) {
        return <p>{packingListsError || packingItemsError}</p>;
    }

    if (!selectedPackingList) {
        return <p>Packing list not found.</p>;
    }

    const handleAddItem = async (e) => {
        e.preventDefault();
        setAddItemError('');

        if (item.trim() === '') {
            setAddItemError('Item name is required.');
            return;
        }

        if (selectedValue === '') {
            setAddItemError('Please select a category.');
            return;
        }

        const newPackingItem = {
            name: item,
            category: selectedValue,
            packingListId: Number(id)
        };

        try {
            const response = await fetch(
                'http://localhost:8080/api/packingitems/add',
                {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify(newPackingItem)
                }
            );

            if (!response.ok) {
                throw new Error(`ERROR - Status ${response.status}`);
            } else {
                await fetchPackingItems();
                setItem('');
                setSelectedValue('');
            }
        } catch (error) {
            setAddItemError(error.message);
        }
    };

    const handleDeleteItem = async (id) => {
        setDeleteItemError('');

        try {
            const response = await fetch(
                `http://localhost:8080/api/packingitems/delete/${id}`,
                {
                    method: 'DELETE'
                }
            );

            if (!response.ok) {
                throw new Error(`ERROR - Status ${response.status}`);
            } else {
                await fetchPackingItems();
            }
        } catch (error) {
            setDeleteItemError(error.message);
        }
    };

    return (
        <>
            <Header />

            <main className="packing-list-container">

                <Link
                    className="back-link"
                    to="/list">
                    Back to Packing Lists
                </Link>

                <h1>{selectedPackingList.name}</h1>

                {/* Add Packing Item */}
                <form className="add-item-container" onSubmit={handleAddItem}>
                    <h2 className="add-item-header">Add an Item</h2>

                    <input
                        className="add-item"
                        placeholder="Add a new item"
                        value={item}
                        onChange={(e) => setItem(e.target.value)}
                    />

                    <select
                        className="add-item-input"
                        value={selectedValue}
                        onChange={handleChange}
                    >
                        <option value="" disabled>
                            Select a Category
                        </option>

                        {categories.map((category) => (
                            <option key={category} value={category}>
                                {category}
                            </option>
                        ))}
                    </select>

                    <button
                        id="add-item-btn"
                        className="submit-btn"
                        type="submit"
                    >
                        Add Item
                    </button>
                    {addItemError && (
                        <p className="error-message">{addItemError}</p>
                    )}
                </form>

                {/* Packing Items */}
                <div className="my-packing-list-container">
                    <h2>Packing Items</h2>

                    {selectedPackingItems.length === 0 && (
                        <p>No items have been added to this packing list.</p>
                    )}

                    {deleteItemError && (
                        <p>{deleteItemError}</p>
                    )}

                    <ul className="my-packing-list-ul">
                        {selectedPackingItems.map((packingItem) => (
                            <li key={packingItem.id}>

                                <span className="packing-item-name">
                                    {packingItem.name}
                                </span>

                                <span className="packing-item-category">
                                    {packingItem.category}
                                </span>

                                <button className="action-btn delete-btn" type="button" onClick={() => handleDeleteItem(packingItem.id)}>
                                    Delete
                                </button>

                            </li>
                        ))}
                    </ul>
                </div>
            </main>
        </>
    );
}

export default PackingListDetailsPage;