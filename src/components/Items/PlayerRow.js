import React from "react";

function PlayerRow({ player, onEdit, onDelete }) {
  return (
    <tr>
      <td>{player.id}</td>
      <td>{player.name}</td>
      <td>{player.position}</td>
      <td>{player.nation}</td>
      <td>{Number(player.salary).toLocaleString()}</td>
      <td>
        <button
          className="btn btn-warning btn-sm me-2"
          data-bs-toggle="modal"
          data-bs-target="#editModal"
          onClick={() => onEdit(player)}
        >
          수정
        </button>

        <button
          className="btn btn-danger btn-sm"
          onClick={() => onDelete(player.id)}
        >
          삭제
        </button>
      </td>
    </tr>
  );
}

export default PlayerRow;