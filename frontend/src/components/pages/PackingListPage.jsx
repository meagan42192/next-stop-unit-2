import { useState, useContext } from "react";
import Header from "../layout/Header";
import { DataContext } from "../../context/DataContext.jsx";
import {Link} from "react-router-dom";

function PackingList() {
    const {
        allPackingLists,
        packingListsError,
        packingListsLoading,
        fetchPackingLists,
    } = useContext(DataContext);

    const [packingListName, setPackingListName] = useState('');
    const [addPackingListError, setAddPackingListError] = useState('');
    const [editingListId, setEditingListId] = useState(null);
    const [updatedListName, setUpdatedListName] = useState('');
    const [updateListError, setUpdateListError] = useState('');

    const handleAddPackingList = async (e) => {
        e.preventDefault();
        setAddPackingListError('');

        if (packingListName.trim() === ''){
            setAddPackingListError('Packing List name is required');
            return;
        }

        const newPackingList = {
            name: packingListName
        };

        try{
            const response = await fetch(
                'http://localhost:8080/api/packinglists/add',
                {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify(newPackingList)
                }
            );

            if(!response.ok){
                throw new Error(`ERROR - Status ${response.status}`);
            } else {
                await fetchPackingLists();
                setPackingListName('');
            }
        } catch (error){
            setAddPackingListError(error.message);
        }
    };

    const handleEditPackingList = (packingList) => {
        setEditingListId(packingList.id);
        setUpdatedListName(packingList.name);
        setUpdateListError('');
    };

    const handleUpdatePackingList = async (e) => {
        e.preventDefault();
        setUpdateListError('');

        if (updatedListName.trim() === '') {
            setUpdateListError('Packing list name is required.');
            return;
        }

        const updatedPackingList = {
            name: updatedListName
        };

        try {
            const response = await fetch(
                `http://localhost:8080/api/packinglists/update/${editingListId}`,
                {
                    method: 'PUT',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify(updatedPackingList)
                }
            );

            if (!response.ok) {
                throw new Error(`ERROR - Status ${response.status}`);
            } else {
                await fetchPackingLists();
                setEditingListId(null);
                setUpdatedListName('');
            }
        } catch (error) {
            setUpdateListError(error.message);
        }
    };

    const handleCancelEdit = () => {
        setEditingListId(null);
        setUpdatedListName('');
        setUpdateListError('');
    };

    return (
        <>
        <Header />
    <main className="packing-list-container">
        <div className="my-packing-list-container">
            <h1>My Saved Packing Lists</h1>

            <form onSubmit={handleAddPackingList}>
                <label htmlFor="packingListName">Packing List Name</label>

                <input
                    id="packingListName"
                    className="add-item"
                    type="text"
                    placeholder="Enter packing list name"
                    value={packingListName}
                    onChange={(e) => setPackingListName(e.target.value)}/>

                <button type="submit" className="submit-btn">
                    Create Packing list
                </button>

                {addPackingListError && (
                    <p className="error-message">{addPackingListError}</p>
                )}
            </form>

            {packingListsLoading && (
                <p>Loading packing lists...</p>
            )}

            {packingListsError && (
                <p>{packingListsError}</p>
            )}

            {!packingListsLoading && !packingListsError && (
                <ul className="my-packing-list-ul">
                    {allPackingLists.map((packingList) => (
                        <li key={packingList.id}>
                            {editingListId === packingList.id ? (
                                <form onSubmit={handleUpdatePackingList}>
                                    <input
                                        className="add-item"
                                        type="text"
                                        aria-label="Packing list name"
                                        value={updatedListName}
                                        onChange={(e) => setUpdatedListName(e.target.value)}/>

                                    <button
                                        className="action-btn"
                                        type="submit">
                                        Save
                                    </button>

                                    <button
                                        className="action-btn cancel-btn"
                                        type="button"
                                        onClick={handleCancelEdit}
                                    >
                                        Cancel
                                    </button>

                                    {updateListError && (
                                        <p className="error-message">{updateListError}</p>
                                    )}
                                </form>
                            ) : (
                                <>
                                    {packingList.name}

                                        <Link
                                            className="action-btn"
                                            to={`/list/${packingList.id}`}>
                                            View/Edit List
                                        </Link>

                                    <button
                                        className="action-btn"
                                        type="button"
                                        onClick={() => handleEditPackingList(packingList)}
                                        >
                                        Rename
                                    </button>
                                </>
                            )}
                        </li>
                        ))}
                </ul>
            )}

            {!packingListsLoading && !packingListsError &&
                allPackingLists.length === 0 && (
                    <p>No saved packing lists yet.</p>
                )}
        </div>
    </main>
        </>
    );
}

export default PackingList;