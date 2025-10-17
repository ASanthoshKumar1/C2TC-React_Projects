import React, { useState } from "react";

function Child({ parentMessage, onSendToParent }) {
    const [childMsg, setChildMsg] = useState("");

    return (
        <div style={{ marginTop: 20 }}>
            <h3>Child Component</h3>

            <p>
                Message from parent: <strong>{parentMessage || "(none)"}</strong>
            </p>

            <div style={{ marginBottom: 10 }}>
                <input
                    style={{ padding: 6, width: 300 }}
                    value={childMsg}
                    onChange={(e) => setChildMsg(e.target.value)}
                    placeholder="Type message to parent"
                />
            </div>

            <button onClick={() => onSendToParent(childMsg)}>Send to Parent</button>
        </div>
    );
}

export default function Parent() {
    const [parentMsg, setParentMsg] = useState("");
    const [childMsg, setChildMsg] = useState("");

    const handleParentChange = (e) => setParentMsg(e.target.value);
    const handleFromChild = (msg) => setChildMsg(msg);

    return (
        <div style={{ textAlign: "center", marginTop: 20 }}>
            <h2>Parent Component</h2>

            <div style={{ marginBottom: 10 }}>
                <input
                    style={{ padding: 6, width: 300 }}
                    value={parentMsg}
                    onChange={handleParentChange}
                    placeholder="Type message to child"
                />
            </div>

            <p>
                Message received from child: <strong>{childMsg || "(none)"}</strong>
            </p>

            <Child parentMessage={parentMsg} onSendToParent={handleFromChild} />
        </div>
    );
}