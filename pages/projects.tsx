import Header from "../components/Header";
import Footer from "../components/Footer";
import ProjectCard from "../components/ProjectCard";

export default function Projects() {
  const projects = [
    {
      title: "Project One",
      description: "A web application built with Next.js",
      imageUrl: "/project1.jpg",
    },
    {
      title: "Project Two",
      description: "Another project using React and TypeScript",
      imageUrl: "/project2.jpg",
    },
  ];

  return (
    <div>
      <Header />
      <main>
        <h1>My Projects</h1>
        <div style={{ display: "flex", flexWrap: "wrap" }}>
          {projects.map((proj) => (
            <ProjectCard
              key={proj.title}
              title={proj.title}
              description={proj.description}
              imageUrl={proj.imageUrl}
            />
          ))}
        </div>
      </main>
      <Footer />
    </div>
  );
}
