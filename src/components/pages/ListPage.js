import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import PlayerRow from "../Items/PlayerRow";

const API_URL = "https://6915406d84e8bd126af93b11.mockapi.io/players";

function ListPage() {
  const [players, setPlayers] = useState([]);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const loadPlayers = async () => {
    setLoading(true);
    const res = await fetch(API_URL);
    const data = await res.json();
    setPlayers(data);
    setLoading(false);
  };

  useEffect(() => {
    loadPlayers();
  }, []);

  const handleDelete = async (id) => {
    if (!window.confirm("정말 삭제할까요?")) return;
    await fetch(`${API_URL}/${id}`, { method: "DELETE" });
    loadPlayers();
  };

  return (
    <div className="container my-4">
      <h1 className="mb-4">⚽ 선수 관리 (React CRUD)</h1>

      <button
        className="btn btn-primary mb-3"
        onClick={() => navigate("/create")}
      >
        ➕ 선수 추가
      </button>

      <table className="table table-striped">
        <thead>
          <tr>
            <th>ID</th>
            <th>이름</th>
            <th>포지션</th>
            <th>국적</th>
            <th>연봉 (€)</th>
            <th>액션</th>
          </tr>
        </thead>
        <tbody>
          {loading ? (
            <tr>
              <td colSpan="6" className="text-center">로딩 중...</td>
            </tr>
          ) : (
            players.map((p) => (
              <PlayerRow
                key={p.id}
                player={p}
                onEdit={() => navigate(`/update/${p.id}`)}
                onDelete={handleDelete}
                onDetail={() => navigate(`/detail/${p.id}`)}
              />
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}

export default ListPage;