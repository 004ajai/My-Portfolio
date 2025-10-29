const Projects = ({ activeFilter, setActiveFilter }) => {
  const filterCategories = [
    "All",
    "UI/UX",
    "Frontend",
    "Mini Projects",
    "Others",
  ];
  const projects = [
    {
      title: "AirCalling Landing Page",
      category: "Frontend",
      image:
        "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&h=300&fit=crop&crop=entropy&auto=format",
    },
    {
      title: "Hotel Landing Page",
      category: "Frontend",
      image:
        "https://plus.unsplash.com/premium_photo-1723491285855-f1035c4c703c?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    },
    {
      title: "Business Landing Page Design",
      category: "Mini Projects",
      image:
        "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=300&fit=crop&crop=entropy&auto=format",
    },
    {
      title: "Ecom Web Page Design",
      category: "UI/UX",
      image:
        "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=400&h=300&fit=crop&crop=entropy&auto=format",
    },
  ];

  return (
    <section id="projects" className="projects-section">
      <div className="projects-header">
        <h2 className="projects-title">My Projects</h2>
        <p className="projects-description">
          Lorem ipsum dolor sit amet consectetur. Mollis erat duis aliquam
          mauris est risus lectus. Phasellus consequat urna tellus
        </p>

        <div className="filter-buttons">
          {filterCategories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveFilter(category)}
              className={`filter-btn ${activeFilter === category ? "active" : ""}`}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      <div className="projects-grid">
        {projects.map((project, index) => (
          <div key={index} className="project-card">
            <div className="project-image">
              <img
                src={project.image}
                alt={project.title}
              />
            </div>
            <div className="project-content">
              <span className="project-category">
                {project.category}
              </span>
              <h3 className="project-title">
                {project.title}
              </h3>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Projects;
