export default function About() {
  return (
    <section id="about" className="py-5">
      <h2 className="h3 fw-bold mb-3">About</h2>
      <div className="row">
        <div className="col-lg-8">
          <p>
            ฉันคือมูจี นักศึกษาสาย IT ที่กำลังพัฒนาทักษะ Frontend (React, Vite, Bootstrap)
            โฟกัสงานที่ใช้งานได้จริง และสรุปบทเรียนแบบเคสสตัดดี้
          </p>
          <ul>
            <li>ถนัด: ฟอร์ม/ตาราง/UX ใช้งานจริง</li>
            <li>กำลังฝึก: Data handling, Testing เบื้องต้น</li>
            <li>เป้าหมาย: ทำเว็บแอป 3 ชิ้น + เขียนสรุปการเรียนรู้</li>
          </ul>
        </div>
        <div className="col-lg-4" id="contact">
          <div className="p-3 border rounded-3">
            <h3 className="h6 fw-semibold">Contact</h3>
            <p className="mb-1">Email: Sutitamoojee@gmail.com</p>
            <p className="mb-0">GitHub / LinkedIn: (รอใส่ลิงค์)</p>
          </div>
        </div>
      </div>
    </section>
  );
}
