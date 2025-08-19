import { useEffect, useState } from "react";

export default function UserTable({ reload }) {
  const [users, setUsers] = useState({});

  useEffect(() => {
    fetch("https://iotserver-zeta.vercel.app/all-users")
      .then((res) => res.json())
      .then((data) => setUsers(data));
  }, [reload]);

  return (
    <div className="overflow-x-auto text-slate-500 max-h-[78vh]">
      <table className="table table-zebra">
        {/* head */}
        <thead>
          <tr>
            {/* <th>SL</th> */}
            <th>Name</th>
            <th>Card Number</th>
            <th>Balance</th>
          </tr>
        </thead>
        <tbody>
          {users.status &&
            users.data.map((user, idx) => (
              <tr key={idx}>
                {/* <th>{idx + 1}</th> */}
                <td>{user.name} </td>
                <td>{user.cardNumber}</td>
                <td>{user.balance}</td>
              </tr>
            ))}
        </tbody>
      </table>
    </div>
  );
}
