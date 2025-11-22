import React, { useEffect, useState } from "react";
import PlayerRow from "../Items/PlayerRow";
import AddModal from "../Modal/AddModal";
import EditModal from "../Modal/EditModal";

const API_URL = "https://6915406d84e8bd126af93b11.mockapi.io/players";

function ShowList() {
  const [players, setPlayers] = useState([]);
  const [selectedPlayer, setSelectedPlayer] = useState(null);
  const [loading, setLoading] = useState(false);

  // GET: 목록 불러오기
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

  // DELETE
  const handleDelete = async (id) => {
    if (!window.confirm("정말 삭제할까요?")) return;
    await fetch(`${API_URL}/${id}`, { method: "DELETE" });
    loadPlayers();
  };

  return (
    <div className="container my-4">
      <h1 className="mb-4">⚽ 선수 관리 (React CRUD)</h1>

      {/* 추가 버튼 */}
      <button
        className="btn btn-primary mb-3"
        data-bs-toggle="modal"
        data-bs-target="#addModal"
      >
        ➕ 선수 추가
      </button>

      {/* 테이블 */}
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
              <td colSpan="6" className="text-center">
                로딩 중...
              </td>
            </tr>
          ) : (
            players.map((p) => (
              <PlayerRow
                key={p.id}
                player={p}
                onEdit={setSelectedPlayer}
                onDelete={handleDelete}
              />
            ))
          )}
        </tbody>
      </table>

      {/* 모달들 */}
      <AddModal reload={loadPlayers} />
      <EditModal selected={selectedPlayer} reload={loadPlayers} />
    </div>
  );
}

export default ShowList;