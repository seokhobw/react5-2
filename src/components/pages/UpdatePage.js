import React, { useEffect, useState, useRef } from "react";
import { useParams, useNavigate } from "react-router-dom";

const API_URL = "https://6915406d84e8bd126af93b11.mockapi.io/players";

function UpdatePage() {
  const { id } = useParams();
  const [form, setForm] = useState(null);
  const [count, setCount] = useState(0);
  const nameRef = useRef();
  const navigate = useNavigate();

  useEffect(() => {
    fetch(`${API_URL}/${id}`).then(res => res.json()).then(setForm);
  }, [id]);

  const handleChange = async (e) => {
    const newForm = { ...form, [e.target.name]: e.target.value };
    setForm(newForm);
    setCount(c => c + 1);

    await fetch(`${API_URL}/${id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newForm),
    });
  };

  if (!form) return <div>로딩 중...</div>;

  return (
    <div className="container my-4">
      <h2>선수 수정</h2>

      <p>총 수정 횟수: {count}</p>

      <input
        name="name"
        ref={nameRef}
        value={form.name}
        onChange={handleChange}
        className="form-control mb-2"
      />

      <input
        name="position"
        value={form.position}
        onChange={handleChange}
        className="form-control mb-2"
      />

      <input
        name="nation"
        value={form.nation}
        onChange={handleChange}
        className="form-control mb-2"
      />

      <input
        name="salary"
        type="number"
        value={form.salary}
        onChange={handleChange}
        className="form-control mb-2"
      />

      <button className="btn btn-secondary" onClick={() => navigate("/list")}>뒤로가기</button>
    </div>
  );
}

export default UpdatePage;