import { useState } from "react";

export default function Register() {

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [mensaje, setMensaje] = useState("");

  const handleRegister = async (e) => {
    e.preventDefault();

    try {
      const res = await fetch("http://localhost:4000/api/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password })
      });

      const data = await res.json();

      if (!res.ok) {
        setMensaje(`Error al hacer proceso de registro de nuevo usuario, error: ${data.error}`);
      } else {
        setMensaje(`Usuario registrado correctamente, el token generado es ${data.token}`);
      }
    } catch (err) {
      setMensaje("Error inesperado en el registro");
    }
  };

  return (
    <div className="p-8">
      <h2 className="text-xl font-bold mb-4">Register</h2>

      <form onSubmit={handleRegister} className="space-y-4">
        <input
          type="email"
          placeholder="Email"
          className="border p-2 w-full"
          onChange={(e)=> setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          className="border p-2 w-full"
          onChange={(e)=> setPassword(e.target.value)}
        />

        <button className="bg-green-600 text-white px-4 py-2 rounded">
          Registrar
        </button>
      </form>

      {mensaje && <p className="mt-4 p-3 bg-gray-100">{mensaje}</p>}
    </div>
  );
}
