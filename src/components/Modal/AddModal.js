import React, { useState } from "react";

const API_URL = "https://6915406d84e8bd126af93b11.mockapi.io/players";

function AddModal({ reload }) {
  const [form, setForm] = useState({
    name: "",
    position: "",
    nation: "",
    salary: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSave = async () => {
    await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...form, salary: Number(form.salary) }),
    });

    reload();
    setForm({ name: "", position: "", nation: "", salary: "" });
  };

  return (
    <div className="modal fade" id="addModal" tabIndex="-1">
      <div className="modal-dialog">
        <div className="modal-content">

          <div className="modal-header">
            <h5 className="modal-title">선수 추가</h5>
            <button className="btn-close" data-bs-dismiss="modal"></button>
          </div>

          <div className="modal-body">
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
              placeholder="포지션(GK/DF/MF/FW)"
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
              className="btn btn-primary"
              data-bs-dismiss="modal"
              onClick={handleSave}
            >
              저장
            </button>
          </div>

        </div>
      </div>
    </div>
  );
}

export default AddModal;