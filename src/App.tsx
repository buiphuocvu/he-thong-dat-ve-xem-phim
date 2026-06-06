type SeatType = "standard" | "vip" | "couple";

interface Ticket {
  id: number;
  movieName: string;
  seat: SeatType;
  price: number;
}

const tickets: Ticket[] = [
  { id: 1, movieName: "Avengers: Endgame", seat: "standard", price: 90000 },
  { id: 2, movieName: "Interstellar", seat: "vip", price: 150000 },
  { id: 3, movieName: "The Dark Knight", seat: "couple", price: 200000 },
  { id: 4, movieName: "Inception", seat: "vip", price: 150000 },
];

function filterByField<T, K extends keyof T>(arr: T[], key: K, value: T[K]): T[] {
  return arr.filter((item) => item[key] === value);
}

function App() {
  const vipTickets = filterByField<Ticket, keyof Ticket>(tickets, "seat", "vip");

  return (
    <div style={{ padding: "24px", fontFamily: "sans-serif" }}>
      <h1>Hệ thống đặt vé xem phim</h1>

      <h2>Danh sách vé VIP</h2>
      {vipTickets.map((ticket) => (
        <div
          key={ticket.id}
          style={{
            border: "1px solid #c9a227",
            borderRadius: "8px",
            padding: "12px 16px",
            marginBottom: "12px",
            background: "#fffbea",
            maxWidth: "400px",
          }}
        >
          <p><strong>ID:</strong> {ticket.id}</p>
          <p><strong>Phim:</strong> {ticket.movieName}</p>
          <p><strong>Loại ghế:</strong> {ticket.seat.toUpperCase()}</p>
          <p><strong>Giá:</strong> {ticket.price.toLocaleString("vi-VN")} VNĐ</p>
        </div>
      ))}
    </div>
  );
}

export default App;
