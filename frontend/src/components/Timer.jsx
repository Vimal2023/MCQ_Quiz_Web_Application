export default function Timer({ time }) {
  return (
    <div className="timer">
      Time Left: {Math.floor(time / 60)}:
      {(time % 60).toString().padStart(2, "0")}
    </div>
  );
}
