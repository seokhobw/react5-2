import React, { useEffect, useState } from "react";

const API_URL = "https://6915406d84e8bd126af93b11.mockapi.io/players";

function EditModal({ selected, reload }) {
  const [form, setForm] = useState({
    id: "",
    name: "",
    position: "",
    nation: "",
    salary: "",
  });

  // 선택된 선수 정보가 바뀔 때 폼 채우기
  useEffect(() => {
    if (selected) {
      setForm({
        id: selected.id,
        name: selected.name,
        position: selected.position,
        nation: selected.nation,
        salary: selected.salary,
      });
    }
  }, [selected]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleUpdate = async () => {
    await fetch(`${API_URL}/${form.id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...form, salary: Number(form.salary) }),
    });

    reload();
  };

  return (
    <div className="modal fade" id="editModal" tabIndex="-1">
      <div className="modal-dialog">
        <div className="modal-content">

          <div className="modal-header">
            <h5 className="modal-title">선수 수정</h5>
            <button className="btn-close" data-bs-dismiss="modal"></button>
          </div>

          <div className="modal-body">
            <input type="hidden" value={form.id} />

            <input
              name="name"
              className="form-control mb-2"
              placeholder="이름"
              value={form.name}
              onChange={handleChange}
            />

            <input
              name="position"
              className="form-control mb-2"
              placeholder="포지션"
              value={form.position}
              onChange={handleChange}
            />

            <input
              name="nation"
              className="form-control mb-2"
              placeholder="국적"
              value={form.nation}
              onChange={handleChange}
            />

            <input
              name="salary"
              type="number"
              className="form-control mb-2"
              placeholder="연봉"
              value={form.salary}
              onChange={handleChange}
            />
          </div>

          <div className="modal-footer">
            <button className="btn btn-secondary" data-bs-dismiss="modal">
              취소
            </button>

            <button
              className="btn btn-warning"
              data-bs-dismiss="modal"
              onClick={handleUpdate}
            >
              수정
            </button>
          </div>

        </div>
      </div>
    </div>
  );
}

export default EditModal;