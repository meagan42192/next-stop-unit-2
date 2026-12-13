import { useState, useContext } from "react";
import categories from "../../data/packingListCatData";
import Header from "../layout/Header";
import { DataContext } from "../../context/DataContext.jsx";

function PackingList() {
    const {
        allPackingLists,
        packingListsError,
        packingListsLoading,
        fetchPackingLists,
        allPackingItems,
        packingItemsError,
        packingItemsLoading
    } = useContext(DataContext);

    const [item, setItem] = useState("");
    const [selectedValue, setSelectedValue] = useState('');
    const [packingItems, setPackingItems] = useState([]);
    const [packingListName, setPackingListName] = useState('');
    const [addPackingListError, setAddPackingListError] = useState('');
    const [editingListId, setEditingListId] = useState(null);
    const [updatedListName, setUpdatedListName] = useState('');
    const [updateListError, setUpdateListError] = useState('');
    const [selectedPackingListId, setSelectedPackingListId] = useState(null);
    const selectedPackingItems = allPackingItems.filter(
        (packingItem) => packingItem.packingList.id === selectedPackingListId
    );
    const selectedPackingList = allPackingLists.find(
        (packingList) => packingList.id === selectedPackingListId
    );
    const handleChange = (event) => {
    setSelectedValue(event.target.value);
  };
    const handleClear = () => {
    setSelectedValue(''); 
  };
    const clearList = () => {
    setPackingItems([]);
  };
  const handleSingleDelete = (id) => {
    const updatedPackingItems = packingItems.filter(
        (packingItem) => packingItem.id !== id);
    setPackingItems(updatedPackingItems);
  };


  function HandleAddItems (){
        const newItem = {
        id: Date.now(),
        name: item,
        category: selectedValue
    };

            setPackingItems([
                ...packingItems,
                newItem
        ]);
  };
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
    <div className="packing-list-container">
        <div className="my-packing-list-container">
            <h2>My Saved Packing Lists</h2>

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
                    <p>{addPackingListError}</p>
                )}
            </form>

            {packingListsLoading && (
                <p>Loading packing lists...</p>
            )}

            {packingListsError && (
                <p>{packingListsError}</p>
            )}

            {!selectedPackingList && (
                <p>Select a packing list to view its items</p>
            )}

            {packingItemsLoading && (
                <p>Loading packing items...</p>
            )}

            {packingItemsError && (
                <p>{packingItemsError}</p>
            )}

            {selectedPackingList && !packingItemsLoading &&
                !packingItemsError && selectedPackingItems.length === 0 && (
                    <p>No items have been added to this packing list</p>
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

                                    <button type="submit">
                                        Save
                                    </button>

                                    <button
                                        type="button"
                                        onClick={handleCancelEdit}
                                    >
                                        Cancel
                                    </button>

                                    {updateListError && (
                                        <p>{updateListError}</p>
                                    )}
                                </form>
                            ) : (
                                <>
                                    {packingList.name}

                                    <button
                                        type="button"
                                        onClick={() => setSelectedPackingListId(packingList.id)}
                                        >
                                        View List
                                    </button>

                                    <button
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
                    <p>No saved packinglists yet.</p>
                )}
        </div>

        <div className="add-item-container">
            <h2 className="add-item-header">Add an Item</h2>

             {/* Input New Item Text Field */}
            <input className="add-item"
            placeholder="Add a new item"
            value={item}
            onChange={(e) => setItem(e.target.value)}
            />

            {/* Category Drop Down */} 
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

             {/* Add Item Button */}
            <button id="add-item-btn" className="submit-btn"
            onClick={() => {
                HandleAddItems();
                setItem("");
                handleClear();
            }}
            disabled ={item.length === 0 || selectedValue === ""}
            >
            Add Item
            </button>
        </div>

            {/* Packing List */}
            <div className="my-packing-list-container">
                <h2>
                    {selectedPackingList ? selectedPackingList.name : "My Packing List"}
                </h2>
            <ul className="my-packing-list-ul">
            {selectedPackingItems.map((packingItem) => (
                <li key={packingItem.id}>
                    <label>
                        <input
                        className="checkbox-input"
                        type="checkbox"
                        />
                    <span className="packing-item-name">
                        {packingItem.name}
                    </span> 
                    <span className="packing-item-category">
                        {packingItem.category}
                    </span>
                    </label>
                    <button className="single-delete-btn" onClick={() => {
                        handleSingleDelete(packingItem.id)
                    }}>X</button>
                </li>
))}

            </ul>
            <button id="clear-all-btn" className="submit-btn" onClick={clearList}>
                Clear List
            </button>
            </div>
        </div>
        </>
    );

}

export default PackingList;