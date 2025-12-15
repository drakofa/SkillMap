import { useEffect, useState } from "react";

function App() {
    const [message, setMessage] = useState("");

    useEffect(() => {
        fetch("/api/hello")
            .then(res => res.text())
            .then(data => setMessage(data));
    }, []);

    return (
        <div style={{ padding: "20px" }}>
            <h1>React + ASP.NET Core</h1>
            <p>{message}</p>
        </div>
    );
}

export default App;
}
