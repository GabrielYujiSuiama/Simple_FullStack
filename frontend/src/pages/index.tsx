import React, { useState, useEffect } from "react";
import axios from "axios";
import CardComponent from "../components/cardComponent";

interface User {
  id: number;
  name: string;
  email: string;
}

export default function Home() {
  const apiUrl = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000';

  const [users, setUsers] = useState<User[]>([]);
  const [newUser, setNewUser] = useState({name: '', email: ''});
  const [updateUser, setUpdateUser] = useState({id: '', name: '', email: ''});

  //fetch users
  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.get(`${apiUrl}/users`);
        setUsers(response.data.reverse());
      } catch (error) {
        console.error('Erorr fetching data: ', error);
      }
    };
    fetchData();
  }, []);

  //create User
  const createUser = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    try {
      const response = await axios.post(`${apiUrl}/users`, newUser);
      setUsers([response.data, ...users]);
      setNewUser({name: '', email: ''});
    } catch (error) {
      console.error('Error creating user: ', error);
    }
  };

  const handleUpdateUser = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    try {
      await axios.put(`${apiUrl}/users/${updateUser.id}`, {name: updateUser.name, email: updateUser.email});
      setUpdateUser({id: '', name: '', email: ''});
      setUsers(
        users.map((user)=> {
          if(user.id === parseInt(updateUser.id)) {
            return {...user, name: updateUser.name, email: updateUser.email};
          }
          return user;
        })
      );
    } catch (error) {
      console.error('Error updating user: ', error);
    }
  };

  const deleteUser = async (userId: Number) => {
    try {
      const response = await axios.delete(`${apiUrl}/users/${userId}`);
      setUsers(users.filter((user) => user.id !== userId));
    } catch (error) {
      console.error('Error deleting user: ', error);
    }
  }

  return (
    <main>
      <div>
        <h1>User Management Screen</h1>
        
        {/*Create User*/}
        <form onSubmit={createUser}>
          <input
            placeholder = "Name"
            value = {newUser.name}
            onChange = {(e) => setNewUser({ ...newUser, name: e.target.value })}
          />
          <input
            placeholder = "Email"
            value = {newUser.email}
            onChange = {(e) => setNewUser({ ...newUser, email: e.target.value })}
          />

          <button type="submit">
            Add User
          </button>
        </form>
        
        {/*Update Users*/}
        <form onSubmit={handleUpdateUser}>
          <input
            placeholder = "User ID"
            value = {updateUser.id}
            onChange = {(e) => setUpdateUser({...updateUser, id: e.target.value})}
          />
          <input
            placeholder = "New Name"
            value = {updateUser.name}
            onChange = {(e) => setUpdateUser({...updateUser, name: e.target.value})}
          />
          <input
            placeholder = "New Email"
            value = {updateUser.email}
            onChange = {(e) => setUpdateUser({...updateUser, email: e.target.value})}
          />
          <button type="submit"> Update User </button>
        </form>
        
        {/*Display Users*/}
        <div>
          {users.map((user)=>(
            <div key={user.id}>
              <CardComponent card={user}/>
              <button onClick={()=> deleteUser(user.id)}>Delete User</button>
            </div>
          ))}
        </div>

      </div>
    </main>
  );
}