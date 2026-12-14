import { useState } from "react";
import "./TrafficLight.css";

// 신호등 정보
const signals = [
  {
    color: "red",
    name: "빨강",
    message: "멈추세요!",
  },
  {
    color: "yellow",
    name: "노랑",
    message: "주의하세요!",
  },
  {
    color: "green",
    name: "초록",
    message: "출발하세요!",
  },
];

function TrafficLight() {
  // 현재 신호 상태 관리
  const [index, setIndex] = useState(0);

  // 현재 신호 정보
  const current = signals[index];

  // 다음 신호로 변경
  function nextSignal() {
    setIndex((prev) => (prev === 2 ? 0 : prev + 1));
  }

  // 이전 신호로 변경
  function previousSignal() {
    setIndex((prev) => (prev === 0 ? 2 : prev - 1));
  }

  // 초기화
  function resetSignal() {
    setIndex(0);
  }

  return (
    <main className={`traffic ${current.color}`}>
      <section className="signal-card">
        {/* 제목 */}
        <header>
          <span>REACT 실습 01</span>
          <h1>신호등</h1>
        </header>

        {/* 신호등 */}
        <div className="housing" aria-hidden="true">
          {signals.map((signal, i) => (
            <div
              key={signal.color}
              className={i === index ? "lamp active" : "lamp"}
            />
          ))}
        </div>

        {/* 현재 신호 안내 */}
        <div className="status" role="status" aria-atomic="true">
          <span>{current.name} 신호</span>
          <strong>{current.message}</strong>
        </div>

        {/* 버튼 영역 */}
        <div className="controls">
          <button onClick={previousSignal}>이전 신호</button>

          <button className="next" onClick={nextSignal}>
            신호 변경하기
          </button>

          <button onClick={resetSignal}>초기화</button>
        </div>
      </section>
    </main>
  );
}

export default TrafficLight;
