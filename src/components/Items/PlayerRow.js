import React from "react";

function PlayerRow({ player, onEdit, onDelete, onDetail }) {
  return (
    <tr>
      <td>{player.id}</td>
      <td style={{ cursor: "pointer", color: "blue" }} onClick={onDetail}>
        {player.name}
      </td>
      <td>{player.position}</td>
      <td>{player.nation}</td>
      <td>{Number(player.salary).toLocaleString()}</td>
      <td>
        <button className="btn btn-warning btn-sm me-2" onClick={onEdit}>
          수정
        </button>
        <button className="btn btn-danger btn-sm" onClick={() => onDelete(player.id)}>
          삭제
        </button>
      </td>
    </tr>
  );
}

export default PlayerRow;