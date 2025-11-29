import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes, Route, useParams, useNavigate } from "react-router-dom";
import "./index.css";
import ListPage from "./components/pages/ListPage";

const API_URL = "https://6915406d84e8bd126af93b11.mockapi.io/players";

// Detail Page
function DetailPage() {
  const { id } = useParams();
  const [player, setPlayer] = React.useState(null);
  const navigate = useNavigate();

  React.useEffect(() => {
    fetch(`${API_URL}/${id}`).then(res => res.json()).then(setPlayer);
  }, [id]);

  if (!player) return <div>로딩 중...</div>;

  return (
    <div className="container my-4">
      <h2>선수 상세 정보</h2>
      <p><b>ID:</b> {player.id}</p>
      <p><b>이름:</b> {player.name}</p>
      <p><b>포지션:</b> {player.position}</p>
      <p><b>국적:</b> {player.nation}</p>
      <p><b>연봉:</b> {player.salary}</p>

      <button className="btn btn-warning me-2" onClick={() => navigate(`/update/${player.id}`)}>수정</button>
      <button className="btn btn-secondary" onClick={() => navigate("/list")}>목록</button>
    </div>
  );
}

// Create Page
function CreatePage() {
  const navigate = useNavigate();
  const nameRef = React.useRef();
  const posRef = React.useRef();
  const natRef = React.useRef();
  const salRef = React.useRef();

  const handleCreate = async () => {
    if (!nameRef.current.value.trim()) return alert("이름을 입력하세요!");
    if (!posRef.current.value.trim()) return alert("포지션을 입력하세요!");
    if (!natRef.current.value.trim()) return alert("국적을 입력하세요!");
    if (!salRef.current.value.value) return alert("연봉을 입력하세요!");

    await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: nameRef.current.value,
        position: posRef.current.value,
        nation: natRef.current.value,
        salary: Number(salRef.current.value),
      }),
    });

    navigate("/list");
  };

  return (
    <div className="container my-4">
      <h2>선수 추가</h2>

      <input ref={nameRef} placeholder="이름" className="form-control mb-2" />
      <input ref={posRef} placeholder="포지션" className="form-control mb-2" />
      <input ref={natRef} placeholder="국적" className="form-control mb-2" />
      <input ref={salRef} type="number" placeholder="연봉" className="form-control mb-2" />

      <button className="btn btn-primary" onClick={handleCreate}>저장</button>
    </div>
  );
}

// Update Page
function UpdatePage() {
  const { id } = useParams();
  const [form, setForm] = React.useState(null);
  const [count, setCount] = React.useState(0);
  const nameRef = React.useRef();
  const navigate = useNavigate();

  React.useEffect(() => {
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

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<ListPage />} />
        <Route path="/list" element={<ListPage />} />
        <Route path="/detail/:id" element={<DetailPage />} />
        <Route path="/update/:id" element={<UpdatePage />} />
        <Route path="/create" element={<CreatePage />} />
      </Routes>
    </BrowserRouter>
  );
}

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(<App />);