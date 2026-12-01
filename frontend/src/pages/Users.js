import React, { useState, useEffect } from "react";
import CardGroup from "react-bootstrap/CardGroup";
import Row from "react-bootstrap/Row";
import axios from "axios";
import { Listy } from "antd";

export default function App() {
  const [users, setUsers] = useState([]);
  useEffect(() => {
    const getUsers = async () => {
      try {
        const result = await axios.get(
          "http://localhost:3000/users?page=1&limit=20",
        );

        setUsers(result.data);

        console.log("Result: ", result.data);
      } catch (err) {
        console.error(err);
      }
    };

    getUsers();
  }, []);

  return (
    <div className="container pt-5 pb-5">
      <h2>Users Page</h2>
      <ul>
        {users.map((user, index) => {
          return <li key={index}>{user.nome}</li>;
        })}
      </ul>

      <CardGroup>
        <Row xs={1} md={2} className="d-flex justify-content-around"></Row>
      </CardGroup>
    </div>
  );
}
