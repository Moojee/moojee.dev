export default function Hero() {
  return (
    <section className="py-5">
      <div className="row align-items-center">
        <div className="col-lg-7">
          <h1 className="display-6 fw-bold"> moojeefilm ✨</h1>
          <p className="lead">
            พอร์ตโฟลิโอสมัครงานสาย Frontend — รวมงานจริงที่กำลังทำ:
            ThaiTrip Mini Planner • Chat Audit Sampler • Appointment Scheduler
          </p>
          <a className="btn btn-dark btn-lg me-2" href="#projects">ดูโปรเจกต์</a>
          <a className="btn btn-outline-secondary btn-lg" href="#about">ฉันคือใคร</a>
        </div>
        <div className="col-lg-5 mt-4 mt-lg-0">
          <div className="p-4 border rounded-3">
            <p className="mb-2"><strong>สถานะ:</strong> กำลังพัฒนาโปรเจกต์ 3 ชิ้น</p>
            <p className="mb-2"><strong>สแต็ก:</strong> React + Vite + Bootstrap</p>
            <p className="mb-0"><strong>เป้าหมาย:</strong> ใช้งานได้จริง + เขียนเคสสตัดดี้ชัด</p>
          </div>
        </div>
      </div>
    </section>
  );
}
