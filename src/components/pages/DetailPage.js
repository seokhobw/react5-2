import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

const API_URL = "https://6915406d84e8bd126af93b11.mockapi.io/players";

function DetailPage() {
  const { id } = useParams();
  const [player, setPlayer] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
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

export default DetailPage;