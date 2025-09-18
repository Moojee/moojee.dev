const items = [
  { title: "ThaiTrip Mini Planner",
    desc: "วางแผนทริป (Frontend only, localStorage) • รวมงบต่อวัน/รวม",
    demo: "#", code: "#" },
  { title: "Chat Audit Sampler",
    desc: "อัปโหลด CSV → คิดกะ Day/Night → สุ่มต่อ Agent → ดาวน์โหลดผล",
    demo: "#", code: "#" },
  { title: "Appointment Scheduler",
    desc: "เลือกวันเวลา → ตรวจเวลาทำการคลินิก → แนะนำเวลาที่ใกล้เคียง",
    demo: "#", code: "#" },
];

export default function Projects() {
  return (
    <section id="projects" className="py-5">
      <h2 className="h3 fw-bold mb-4">Projects</h2>
      <div className="row g-4">
        {items.map((p) => (
          <div key={p.title} className="col-12 col-md-6 col-lg-4">
            <div className="card h-100">
              <div className="card-body d-flex flex-column">
                <h3 className="h5">{p.title}</h3>
                <p className="text-body-secondary flex-grow-1">{p.desc}</p>
                <div>
                  <a className="btn btn-primary me-2" href={p.demo} target="_blank">Live Demo</a>
                  <a className="btn btn-outline-secondary" href={p.code} target="_blank">Code</a>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
