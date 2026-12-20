import React, { useState } from "react";
import "./App.css";

function App() {
  const [place, setPlace] = useState("");
  const [name, setName] = useState("");
  const [age, setAge] = useState("");

  const [people, setPeople] = useState([]);

  const handleAdd = () => {
    if (
      place.trim() === "" ||
      name.trim() === "" ||
      age.trim() === ""
    ) {
      return;
    }

    const newPerson = {
      id: Date.now(),
      place: place.trim(),
      name: name.trim(),
      age: age.trim(),
    };

    setPeople([...people, newPerson]);

    setPlace("");
    setName("");
    setAge("");
  };

  const handleClear = () => {
    setPlace("");
    setName("");
    setAge("");
  };

  const handleRemove = (id) => {
    const updatedPeople = people.filter((person) => person.id !== id);
    setPeople(updatedPeople);
  };

  return (
    <div className="app">
      <div className="container">
        <h1>Add People to Table</h1>

        <p className="subtitle">
          Enter Place, Name, and Age, then click Add.
        </p>

        <div className="form">
          <div className="field">
            <label>Place</label>
            <input
              type="text"
              name="place"
              placeholder="e.g. Mumbai"
              value={place}
              onChange={(e) => setPlace(e.target.value)}
            />
          </div>

          <div className="field">
            <label>Name</label>
            <input
              type="text"
              name="name"
              placeholder="e.g. Akash"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>

          <div className="field">
            <label>Age</label>
            <input
              type="number"
              name="age"
              placeholder="e.g. 24"
              value={age}
              onChange={(e) => setAge(e.target.value)}
            />
          </div>
        </div>

        <div className="actions">
          <button className="add-button" onClick={handleAdd}>
            Add
          </button>

          <button className="clear-button" onClick={handleClear}>
            Clear
          </button>
        </div>

        <div className="table-container">
          {people.length === 0 ? (
            <p className="empty-message">
              No entries yet. Add your first row!
            </p>
          ) : (
            <table>
              <thead>
                <tr>
                  <th>Place</th>
                  <th>Name</th>
                  <th>Age</th>
                  <th></th>
                </tr>
              </thead>

              <tbody>
                {people.map((person) => (
                  <tr key={person.id}>
                    <td>{person.place}</td>
                    <td>{person.name}</td>
                    <td>{person.age}</td>
                    <td>
                      <button
                        className="remove-button"
                        onClick={() => handleRemove(person.id)}
                      >
                        Remove
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;