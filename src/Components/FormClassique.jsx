 import { useState } from "react";

function FormClassique() {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [age, setAge] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();
        console.log({ name, email, age });
    };

    return (
        <div style={{ border: "2px solid red", padding: "20px", margin: "10px" }}>
            <h2>Sans React Hook Form</h2>
            <form onSubmit={handleSubmit}>
                <label>Nom</label>
                <input type="text" value={name} onChange={(e) => setName(e.target.value)} />

                <label>Email</label>
                <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} />

                <label>Age</label>
                <input type="number" value={age} onChange={(e) => setAge(e.target.value)} />

                <button type="submit">Envoyer</button>
            </form>
        </div>
    );
}

export default FormClassique;