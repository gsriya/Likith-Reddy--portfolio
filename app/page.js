export default function CivilPortfolio() {
  const projects = [
    {
      title: "Earthquake-Resistant G+7 Commercial Building",
      tools: "STAAD.Pro, SAP2000",
      description:
        "Planned, analyzed, and designed a G+7 commercial building for Bhuj, Gujarat with a focus on seismic performance. Integrated X-plate dampers to improve structural stability in an earthquake-prone region.",
      highlights: [
        "Structural analysis for lateral loads",
        "Seismic design approach for a high-risk zone",
        "Use of damping systems to improve resilience",
      ],
    },
    {
      title: "NH-42 Urban Link Widening",
      tools: "Civil Engineering Planning, Traffic Optimization",
      description:
        "Contributed to the widening of the urban link of NH-42 to improve connectivity, traffic movement, and commuter safety.",
      highlights: [
        "Urban roadway improvement planning",
        "Traffic flow and safety considerations",
        "Infrastructure-focused problem solving",
      ],
    },
    {
      title: "Curved-Plan Cafeteria Design",
      tools: "AutoCAD, Structural Planning",
      description:
        "Planned and analyzed a cafeteria curved in plan at Kattankulathur, balancing spatial functionality, architectural intent, and structural practicality.",
      highlights: [
        "Curved geometry planning",
        "Site-specific design thinking",
        "Attention to usability and layout efficiency",
      ],
    },
  ];

  const skills = [
    "AutoCAD",
    "Civil 3D",
    "STAAD.Pro",
    "SAP2000",
    "Construction Management",
    "Structural Analysis",
    "MS Excel",
    "Site Supervision",
    "Project Coordination",
    "Infrastructure Planning",
  ];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <header className="sticky top-0 z-10 border-b border-slate-200 bg-white/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <div>
            <p className="text-xl font-semibold tracking-tight">
              Anantha Likith Reddy
            </p>
            <p className="text-sm text-slate-600">Civil Engineering Portfolio</p>
          </div>

          <nav className="hidden gap-6 text-sm text-slate-700 md:flex">
            <a href="#about" className="hover:text-slate-950">
              About
            </a>
            <a href="#education" className="hover:text-slate-950">
              Education
            </a>
            <a href="#experience" className="hover:text-slate-950">
              Experience
            </a>
            <a href="#impact" className="hover:text-slate-950">
              Impact
            </a>
            <a href="#projects" className="hover:text-slate-950">
              Projects
            </a>
            <a href="#case-study" className="hover:text-slate-950">
              Case Study
            </a>
            <a href="#skills" className="hover:text-slate-950">
              Skills
            </a>
            <a href="#contact" className="hover:text-slate-950">
              Contact
            </a>
          </nav>
        </div>
      </header>

      <main>
        <section className="mx-auto max-w-6xl px-6 py-20">
          <div className="grid items-center gap-10 lg:grid-cols-[1.2fr_0.8fr]">
            <div>
              <p className="inline-flex rounded-full border border-slate-300 bg-white px-4 py-1 text-sm text-slate-700">
                Civil Engineering Graduate Student · Open to U.S. Opportunities
              </p>

              <h1 className="mt-6 text-5xl font-bold leading-tight tracking-tight">
                Civil Engineering graduate student building resilient
                infrastructure.
              </h1>

              <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600">
                Graduate student in Civil Engineering with project experience in
                structural design, construction coordination, and infrastructure
                planning. Background includes academic work in seismic-resistant
                structures and transportation infrastructure, along with
                Assistant Project Manager experience at Megha Engineering &
                Infrastructures Limited in Hyderabad, India.
              </p>

              <div className="mt-8 flex flex-wrap gap-4">
                <a
                  href="#projects"
                  className="rounded-2xl bg-slate-900 px-5 py-3 text-white shadow-sm hover:bg-slate-800"
                >
                  View Projects
                </a>
                <a
                  href="#contact"
                  className="rounded-2xl border border-slate-300 bg-white px-5 py-3 text-slate-900 hover:bg-slate-100"
                >
                  Contact
                </a>
              </div>
            </div>

            <div className="rounded-3xl bg-white p-8 shadow-sm ring-1 ring-slate-200">
              <div className="flex flex-col items-center text-center">
                <img
  src="/likith-profile.jpg"
  alt="Anantha Likith Reddy"
  className="mb-4 h-48 w-48 rounded-2xl object-contain bg-white p-2 shadow"
/>
              </div>

              <div className="mt-6 space-y-5">
                <div>
                  <p className="text-sm text-slate-500">Specialization</p>
                  <p className="font-semibold">
                    Structural & Infrastructure Engineering
                  </p>
                </div>
                <div>
                  <p className="text-sm text-slate-500">Recent Role</p>
                  <p className="font-semibold">
                    Assistant Project Manager · Megha Engineering &
                    Infrastructures Limited
                  </p>
                </div>
                <div>
                  <p className="text-sm text-slate-500">Core Tools</p>
                  <p className="font-semibold">
                    AutoCAD, Civil 3D, STAAD.Pro, SAP2000, Excel
                  </p>
                </div>
                <div>
                  <p className="text-sm text-slate-500">Career Goal</p>
                  <p className="font-semibold">
                    Entry-level Civil / Structural / Project Engineering role in
                    the U.S.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="snapshot" className="mx-auto max-w-6xl px-6 py-6">
          <div className="grid grid-cols-2 gap-4 md:grid-cols-4">
            <div className="rounded-2xl bg-white p-6 text-center shadow-sm ring-1 ring-slate-200">
              <p className="text-3xl font-bold">3+</p>
              <p className="mt-1 text-sm text-slate-600">Engineering Projects</p>
            </div>
            <div className="rounded-2xl bg-white p-6 text-center shadow-sm ring-1 ring-slate-200">
              <p className="text-3xl font-bold">4</p>
              <p className="mt-1 text-sm text-slate-600">Structural Tools</p>
            </div>
            <div className="rounded-2xl bg-white p-6 text-center shadow-sm ring-1 ring-slate-200">
              <p className="text-3xl font-bold">1+ Yr</p>
              <p className="mt-1 text-sm text-slate-600">Industry Experience</p>
            </div>
            <div className="rounded-2xl bg-white p-6 text-center shadow-sm ring-1 ring-slate-200">
              <p className="text-3xl font-bold">2</p>
              <p className="mt-1 text-sm text-slate-600">Professional Experiences</p>
            </div>
          </div>
        </section>

        <section id="about" className="mx-auto max-w-6xl px-6 py-8">
          <div className="rounded-3xl bg-white p-8 shadow-sm ring-1 ring-slate-200">
            <h2 className="text-3xl font-semibold tracking-tight">About</h2>
            <p className="mt-4 max-w-4xl leading-8 text-slate-600">
              I am a Civil Engineering graduate student at Stevens Institute of
              Technology with a strong interest in structural systems,
              transportation infrastructure, and construction execution. My
              academic background includes planning and design work on
              seismic-resistant commercial buildings, urban road widening, and
              architecturally complex structural layouts. I aim to contribute to
              projects that improve safety, functionality, and long-term
              infrastructure performance.
            </p>
          </div>
        </section>

        <section id="education" className="mx-auto max-w-6xl px-6 py-8">
          <div className="rounded-3xl bg-white p-8 shadow-sm ring-1 ring-slate-200">
            <h2 className="text-3xl font-semibold tracking-tight">Education</h2>

            <div className="mt-6 grid gap-4">
              <div className="rounded-2xl bg-slate-50 p-5 ring-1 ring-slate-200">
                <h3 className="text-xl font-semibold">
                  Stevens Institute of Technology — Hoboken, New Jersey, USA
                </h3>
                <p className="mt-2 text-slate-700">
                  Master of Science in Civil Engineering
                </p>
                <p className="mt-1 text-slate-600">2024 – 2026</p>
                <p className="mt-1 text-sm text-slate-500">
                  Expected Graduation: May 2026
                </p>
              </div>

              <div className="rounded-2xl bg-slate-50 p-5 ring-1 ring-slate-200">
                <h3 className="text-xl font-semibold">
                  SRM Institute of Science and Technology (SRM University) —
                  Chennai, India
                </h3>
                <p className="mt-2 text-slate-700">
                  Bachelor of Technology (B.Tech) in Civil Engineering
                </p>
                <p className="mt-1 text-slate-600">2020 – 2024</p>
                <p className="mt-1 text-sm text-slate-500">CGPA: 7.37 / 10</p>
              </div>
            </div>
          </div>
        </section>

        <section id="experience" className="mx-auto max-w-6xl px-6 py-8">
          <h2 className="text-3xl font-semibold tracking-tight">Experience</h2>

          <div className="mt-6 rounded-3xl bg-white p-8 shadow-sm ring-1 ring-slate-200">
            <div className="flex flex-col gap-2 md:flex-row md:items-start md:justify-between">
              <div>
                <h3 className="text-2xl font-semibold">
                  Assistant Project Manager (2024–2025)
                </h3>
                <p className="text-slate-600">
                  Megha Engineering & Infrastructures Limited (MEIL) ·
                  Hyderabad, Telangana, India
                </p>
              </div>
              <p className="w-fit rounded-full bg-slate-100 px-3 py-1 text-sm text-slate-700">
                Work Experience
              </p>
            </div>

            <p className="mt-5 max-w-4xl leading-8 text-slate-600">
              Supported project execution through site coordination, drawing
              interpretation, planning support, and construction monitoring.
              Worked closely with site teams to maintain workflow, quality, and
              compliance across engineering activities.
            </p>

            <div className="mt-6 grid gap-4 md:grid-cols-2">
              {[
                "Supported project planning and execution for infrastructure works, coordinating site engineers, contractors, and supervisors to maintain construction progress.",
                "Reviewed structural drawings, BOQs, and engineering specifications to ensure accurate implementation during construction phases.",
                "Assisted senior project managers with scheduling, milestone tracking, and daily progress reporting to maintain delivery timelines.",
                "Oversaw on-site quality inspections and safety compliance, ensuring adherence to engineering standards and construction protocols.",
                "Collaborated with multidisciplinary teams to resolve technical issues and improve construction workflow efficiency.",
              ].map((item) => (
                <div
                  key={item}
                  className="rounded-2xl bg-slate-50 p-4 text-slate-700 ring-1 ring-slate-200"
                >
                  {item}
                </div>
              ))}
            </div>
          </div>

          <div className="mt-6 rounded-3xl bg-white p-8 shadow-sm ring-1 ring-slate-200">
            <div className="flex flex-col gap-2 md:flex-row md:items-start md:justify-between">
              <div>
                <h3 className="text-2xl font-semibold">
                  Civil Engineering Intern
                </h3>
                <p className="text-slate-600">
                  Construction of Residential Building · India
                </p>
              </div>
              <p className="w-fit rounded-full bg-slate-100 px-3 py-1 text-sm text-slate-700">
                Internship
              </p>
            </div>

            <p className="mt-5 max-w-4xl leading-8 text-slate-600">
              Supported residential building construction activities with a focus
              on project execution, scheduling, budgeting, and subcontractor
              coordination.
            </p>

            <div className="mt-6 grid gap-4 md:grid-cols-2">
              {[
                "Supported construction project execution from planning through on-site delivery.",
                "Assisted with scheduling and progress tracking to help maintain project timelines.",
                "Contributed to budgeting and cost-related coordination for residential construction work.",
                "Worked with subcontractors and site teams to support timely project completion.",
                "Helped maintain quality and compliance across construction activities.",
              ].map((item) => (
                <div
                  key={item}
                  className="rounded-2xl bg-slate-50 p-4 text-slate-700 ring-1 ring-slate-200"
                >
                  {item}
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="impact" className="mx-auto max-w-6xl px-6 py-8">
          <div className="rounded-3xl bg-white p-8 shadow-sm ring-1 ring-slate-200">
            <h2 className="text-3xl font-semibold tracking-tight">
              Engineering Impact
            </h2>
            <p className="mt-4 max-w-4xl leading-8 text-slate-600">
              A strong engineering portfolio highlights not only projects but
              also the impact and engineering thinking behind them. My work
              focuses on structural resilience, infrastructure efficiency, and
              practical construction execution.
            </p>

            <div className="mt-6 grid gap-4 md:grid-cols-3">
              <div className="rounded-2xl bg-slate-50 p-5 ring-1 ring-slate-200">
                <p className="text-sm text-slate-500">Structural Focus</p>
                <p className="mt-2 font-semibold">Seismic-Resistant Design</p>
                <p className="mt-2 text-sm text-slate-600">
                  Applied structural analysis concepts to improve building
                  performance in earthquake-prone regions.
                </p>
              </div>

              <div className="rounded-2xl bg-slate-50 p-5 ring-1 ring-slate-200">
                <p className="text-sm text-slate-500">Infrastructure Planning</p>
                <p className="mt-2 font-semibold">Urban Mobility Improvements</p>
                <p className="mt-2 text-sm text-slate-600">
                  Worked on roadway widening concepts to enhance connectivity
                  and traffic efficiency.
                </p>
              </div>

              <div className="rounded-2xl bg-slate-50 p-5 ring-1 ring-slate-200">
                <p className="text-sm text-slate-500">Industry Experience</p>
                <p className="mt-2 font-semibold">
                  Construction Project Execution
                </p>
                <p className="mt-2 text-sm text-slate-600">
                  Supported infrastructure construction through coordination,
                  engineering documentation, and site monitoring.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section id="projects" className="mx-auto max-w-6xl px-6 py-8">
          <div className="flex items-end justify-between gap-6">
            <div>
              <h2 className="text-3xl font-semibold tracking-tight">
                Featured Projects
              </h2>
              <p className="mt-2 text-slate-600">
                Selected academic work demonstrating structural and
                infrastructure engineering capability.
              </p>
            </div>
          </div>

          <div className="mt-8 grid gap-6 lg:grid-cols-3">
            {projects.map((project) => (
              <article
                key={project.title}
                className="flex flex-col rounded-3xl bg-white p-7 shadow-sm ring-1 ring-slate-200"
              >
                <p className="text-sm font-medium uppercase tracking-[0.2em] text-slate-500">
                  {project.tools}
                </p>
                <h3 className="mt-3 text-2xl font-semibold leading-tight">
                  {project.title}
                </h3>
                <p className="mt-4 leading-7 text-slate-600">
                  {project.description}
                </p>
                <div className="mt-6 space-y-3">
                  {project.highlights.map((h) => (
                    <div
                      key={h}
                      className="rounded-2xl bg-slate-50 px-4 py-3 text-sm text-slate-700 ring-1 ring-slate-200"
                    >
                      {h}
                    </div>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="case-study" className="mx-auto max-w-6xl px-6 py-8">
          <div className="rounded-3xl bg-white p-8 shadow-sm ring-1 ring-slate-200">
            <h2 className="text-3xl font-semibold tracking-tight">
              Project Case Study
            </h2>
            <p className="mt-4 max-w-4xl leading-8 text-slate-600">
              This section demonstrates deeper engineering analysis behind one
              of the key projects. U.S. engineering firms often look for
              evidence of analytical thinking, calculations, and engineering
              reasoning.
            </p>

            <div className="mt-6 grid gap-6 lg:grid-cols-2">
              <div className="rounded-2xl bg-slate-50 p-6 ring-1 ring-slate-200">
                <h3 className="text-xl font-semibold">
                  Case Study: G+7 Seismic-Resistant Building
                </h3>
                <p className="mt-3 text-sm leading-7 text-slate-600">
                  Structural analysis and design of a G+7 commercial building in
                  Bhuj, Gujarat, a region known for seismic activity. The
                  project focused on improving building resilience using damping
                  systems.
                </p>

                <ul className="mt-4 space-y-2 text-sm text-slate-700">
                  <li>• Structural load calculations for seismic and lateral forces</li>
                  <li>• Modeling of building structure using STAAD.Pro / SAP2000</li>
                  <li>• Evaluation of structural stability under earthquake loads</li>
                  <li>• Integration of X-plate dampers to reduce vibration response</li>
                </ul>
              </div>

              <div className="rounded-2xl bg-slate-50 p-6 ring-1 ring-slate-200">
                <h3 className="text-xl font-semibold">Engineering Artifacts</h3>
                <p className="mt-3 text-sm leading-7 text-slate-600">
                  When publishing this portfolio, include visual engineering
                  artifacts such as:
                </p>
                <ul className="mt-4 space-y-2 text-sm text-slate-700">
                  <li>• Structural model screenshots from STAAD.Pro</li>
                  <li>• AutoCAD floor plans and structural layouts</li>
                  <li>• Load calculation sheets and design summaries</li>
                  <li>• Structural diagrams and reinforcement concepts</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        <section id="skills" className="mx-auto max-w-6xl px-6 py-8">
          <div className="rounded-3xl bg-white p-8 shadow-sm ring-1 ring-slate-200">
            <h2 className="text-3xl font-semibold tracking-tight">
              Skills & Tools
            </h2>
            <div className="mt-6 flex flex-wrap gap-3">
              {skills.map((skill) => (
                <span
                  key={skill}
                  className="rounded-full border border-slate-300 bg-slate-50 px-4 py-2 text-sm text-slate-800"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </section>

        <section id="contact" className="mx-auto max-w-6xl px-6 py-8 pb-20">
          <div className="rounded-3xl bg-slate-900 p-8 text-white shadow-sm">
            <h2 className="text-3xl font-semibold tracking-tight">Contact</h2>
            <p className="mt-4 max-w-2xl leading-8 text-slate-300">
              Available for entry-level civil engineering, structural
              engineering, project engineering, and construction engineering
              opportunities in the United States.
            </p>

            <div className="mt-8 grid gap-4 md:grid-cols-4">
              <div className="rounded-2xl bg-white/10 p-4">
                <p className="text-sm text-slate-300">Phone</p>
                <p className="mt-1 font-medium">+91 9441733666</p>
              </div>

              <div className="rounded-2xl bg-white/10 p-4">
                <p className="text-sm text-slate-300">Email</p>
                <p className="mt-1 font-medium">ananthalikithreddy@gmail.com</p>
              </div>

              <div className="rounded-2xl bg-white/10 p-4">
                <p className="text-sm text-slate-300">Location</p>
                <p className="mt-1 font-medium">New Jersey, USA</p>
              </div>

              <div className="rounded-2xl bg-white/10 p-4">
                <p className="text-sm text-slate-300">Graduation</p>
                <p className="mt-1 font-medium">May 2026</p>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}