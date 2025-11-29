import React, { useRef, useState } from "react";
import { useNavigate } from "react-router-dom";

const API_URL = "https://6915406d84e8bd126af93b11.mockapi.io/players";

function CreatePage() {
  const navigate = useNavigate();

  const nameRef = useRef();
  const posRef = useRef();
  const natRef = useRef();
  const salRef = useRef();

  // ⭐ number input이 ""로 고정되는 현상 방지용 상태
  const [salaryState, setSalaryState] = useState("");

  const handleSalaryChange = (e) => {
    // number input은 입력 순간 "" 되는 문제가 있어서 상태로 강제 제어
    const v = e.target.value;

    // 완전 빈 값일 때
    if (v === "") {
      setSalaryState("");
      return;
    }

    // 숫자 아닐 때 (number input이지만 mobile에서 예외적 동작 있음)
    if (isNaN(Number(v))) {
      return;
    }

    setSalaryState(v); // 항상 정상 숫자 문자열만 유지
  };

  const handleCreate = async () => {
    console.log("📌 [CreatePage] 저장 버튼 클릭됨");

    if (!nameRef.current.value.trim())
      return alert("이름을 입력하세요!");

    if (!posRef.current.value.trim())
      return alert("포지션을 입력하세요!");

    if (!natRef.current.value.trim())
      return alert("국적을 입력하세요!");

    // ⭐ salaryState는 무조건 "" 또는 정상 숫자 문자열
    if (salaryState === "")
      return alert("연봉을 입력하세요!");

    const numSalary = Number(salaryState);

    if (isNaN(numSalary))
      return alert("연봉은 숫자로 입력해야 합니다!");

    if (numSalary < 0)
      return alert("연봉은 음수가 될 수 없습니다!");

    console.log("📌 [CreatePage] 검증 통과:", {
      name: nameRef.current.value,
      position: posRef.current.value,
      nation: natRef.current.value,
      salary: numSalary,
    });

    console.log("📤 [CreatePage] MockAPI 전송 시작");

    await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        name: nameRef.current.value,
        position: posRef.current.value,
        nation: natRef.current.value,
        salary: numSalary,
      }),
    });

    console.log("✅ [CreatePage] 저장 완료");

    navigate("/list");
  };

  return (
    <div className="container my-4">
      <h2>선수 추가</h2>

      <input ref={nameRef} placeholder="이름" className="form-control mb-2" />
      <input ref={posRef} placeholder="포지션" className="form-control mb-2" />
      <input ref={natRef} placeholder="국적" className="form-control mb-2" />

      {/* ⭐ number input 버그 방지: 완전 제어 컴포넌트 */}
      <input
        ref={salRef}
        type="number"
        placeholder="연봉"
        className="form-control mb-2"
        value={salaryState}
        onChange={handleSalaryChange}
      />

      <button className="btn btn-primary" onClick={handleCreate}>
        저장
      </button>

      <button
        className="btn btn-secondary ms-2"
        onClick={() => navigate("/list")}
      >
        취소
      </button>
    </div>
  );
}

export default CreatePage;