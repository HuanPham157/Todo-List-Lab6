export default function App() {
  return (
    <div className="app-shell">
      <header className="topbar">
        <a className="brand" href="/" aria-label="Việc học của tôi - Trang chủ">
          <span className="brand-mark" aria-hidden="true">✓</span>
          <span>
            <strong>Việc học của tôi</strong>
            <small>Danh sách bài tập</small>
          </span>
        </a>
        <span className="header-note"><span className="status-dot" /> Không gian tập trung</span>
      </header>

      <main className="workspace">
        <section className="intro" aria-labelledby="page-title">
          <div className="eyebrow"><span aria-hidden="true">✦</span> HỌC TẬP CÓ KẾ HOẠCH</div>
          <h1 id="page-title">Một việc mỗi lần.<br /><span>Tiến bộ mỗi ngày.</span></h1>
          <p>Ghi lại điều cần làm, rồi dành sự tập trung cho việc quan trọng nhất.</p>
        </section>
        <section className="todo-card" aria-label="Danh sách công việc">
          <div className="card-heading">
            <div>
              <p className="section-kicker">HÔM NAY</p>
              <h2>Danh sách công việc</h2>
            </div>
            <span className="progress-badge">BẮT ĐẦU</span>
          </div>
          <div className="empty-state">
            <span className="empty-icon" aria-hidden="true">✦</span>
            <strong>Sẵn sàng cho việc đầu tiên?</strong>
            <span>Các chức năng quản lý Todo sẽ được thêm qua những pull request tiếp theo.</span>
          </div>
          <footer className="list-footer">
            <span><span className="footer-sparkle" aria-hidden="true">✦</span> Tiến độ nhỏ tạo nên khác biệt lớn.</span>
          </footer>
        </section>
        <p className="privacy-note"><span aria-hidden="true">▣</span> Danh sách được lưu riêng trên thiết bị của bạn.</p>
      </main>
    </div>
  )
}
