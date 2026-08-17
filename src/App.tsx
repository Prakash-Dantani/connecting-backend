// import axios, { AxiosError, CanceledError } from "axios";
// import { useEffect, useState } from "react";
// import { CanceledError } from "./services/api-client";
import userService, { User } from "./services/userService";
import useUsers from "./hooks/useUsers";
// import User

const App = () => {
  const { users, error, isLoading, setUsers, setError } = useUsers();

  // Delete Functionality
  const deleteUser = (user: User) => {
    const originalUsers = [...users];
    setUsers(users.filter((u) => u.id !== user.id));

    userService
      .delete(user.id)
      .then(() => alert(user.name + " User Deleted"))
      .catch((err) => {
        setError(err.message);
        setUsers(originalUsers);
      });
  };

  // Add User
  const addUser = () => {
    const originalUsers = [...users];
    const newUser = {
      id: 0,
      name: "Prakash",
      email: "dantaniprakash08@gmail.com",
      username: "prdantani",
    };
    setUsers([newUser, ...users]);

    userService
      .create(newUser)
      .then(({ data: savedUser }) => setUsers([savedUser, ...users]))
      .catch((err) => {
        setError(err.message);
        setUsers(originalUsers);
      });
  };

  //Update User
  const updateUser = (user: User) => {
    const originalUsers = [...users];
    const updatedUser = { ...user, name: user.name + "!" };
    setUsers(users.map((u) => (u.id === user.id ? updatedUser : u)));
    userService
      .update(updatedUser)
      .then(() => alert(user.name + " User updated"))
      .catch((err) => {
        setError(err.message);
        setUsers(originalUsers);
      });
  };
  return (
    <div>
      {error && <p className="text-danger">{error}</p>}
      {isLoading && <div className="spinner-border"></div>}
      <button className="btn btn-primary mb-3" onClick={addUser}>
        Add
      </button>
      <ul className="list-group">
        {users.map((user) => (
          <li
            key={user.id}
            className="list-group-item d-flex justify-content-between"
          >
            {user.name}
            <div>
              <button
                className="btn btn-outline-secondary mx-1"
                onClick={() => updateUser(user)}
              >
                Update
              </button>
              <button
                className="btn btn-outline-danger"
                onClick={() => deleteUser(user)}
              >
                Delete
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default App;
