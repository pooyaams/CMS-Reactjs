import React from 'react';
import {FaUsers} from "react-icons/fa";

function UserRow({name, email}) {
    return (
        <article>
            <span className="icon-card">
                <FaUsers/>
            </span>
            <div>
                <p className="user-name">{name}</p>
                <p className="user-email">{email}</p>
            </div>
        </article>
    );
}

export default UserRow;