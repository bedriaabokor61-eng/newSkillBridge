import { MdCode, MdSchool } from "react-icons/md";
import { useEffect, useState } from "react";
import axios from "axios";
import { useSelector } from "react-redux";

const Skills = () => {
  const backendLink = useSelector((state) => state.prod.link);

  const [skillName, setSkillName] = useState("");
  const [editingSkill, setEditingSkill] = useState(null);
  const [skills, setSkills] = useState([]);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");

  const [projectTitle, setProjectTitle] = useState("");
  const [projectDescription, setProjectDescription] = useState("");
  const [technologies, setTechnologies] = useState("");
  const [projectLink, setProjectLink] = useState("");
  const [projects, setProjects] = useState([]);

  const fetchSkills = async () => {
    try {
      const response = await axios.get(`${backendLink}/api/v1/skills`, {
        withCredentials: true,
      });

      setSkills(response.data.skills || []);
    } catch (error) {
      setMessage(error.response?.data?.message || "Could not load skills");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchSkills();
  }, [backendLink]);

  const fetchProjects = async () => {
    try {
      const response = await axios.get(`${backendLink}/api/v1/projects`, {
        withCredentials: true,
      });

      setProjects(response.data.projects || []);
    } catch (error) {
      setMessage(error.response?.data?.message || "Could not load projects");
    }
  };
  useEffect(() => {
    fetchSkills();
    fetchProjects();
  }, [backendLink]);

  const handleAddSkill = async (e) => {
    e.preventDefault();

    if (!skillName.trim()) return;

    try {
      const response = await axios.post(
        `${backendLink}/api/v1/skills`,
        { name: skillName },
        { withCredentials: true },
      );

      setSkills((prev) => [...prev, response.data.skill]);
      setSkillName("");
      setMessage("Skill added successfully!");
    } catch (error) {
      setMessage(error.response?.data?.message || "Could not add skill");
    }
  };

  const handleAddProject = async (e) => {
    e.preventDefault();

    if (
      !projectTitle.trim() ||
      !projectDescription.trim() ||
      !technologies.trim()
    ) {
      setMessage("Please fill in all required project fields");
      return;
    }

    try {
      const response = await axios.post(
        `${backendLink}/api/v1/projects`,
        {
          title: projectTitle,
          description: projectDescription,
          technologies,
          link: projectLink,
        },
        { withCredentials: true },
      );

      setProjects((prev) => [...prev, response.data.project]);

      setProjectTitle("");
      setProjectDescription("");
      setTechnologies("");
      setProjectLink("");

      setMessage("Project added successfully!");
    } catch (error) {
      setMessage(error.response?.data?.message || "Could not add project");
    }
  };

  const handleDeleteSkill = async (id) => {
    try {
      await axios.delete(`${backendLink}/api/v1/skills/${id}`, {
        withCredentials: true,
      });

      setSkills((prev) => prev.filter((skill) => skill._id !== id));
      setMessage("Skill deleted successfully!");
    } catch (error) {
      setMessage(error.response?.data?.message || "Could not delete skill");
    }
  };

  const handleDeleteProject = async (id) => {
    try {
      await axios.delete(`${backendLink}/api/v1/projects/${id}`, {
        withCredentials: true,
      });

      setProjects((prev) => prev.filter((project) => project._id !== id));
      setMessage("Project deleted successfully!");
    } catch (error) {
      setMessage(error.response?.data?.message || "Could not delete project");
    }
  };

  const handleEditSkill = async (skill) => {
    const newName = window.prompt("Enter the updated skill name:", skill.name);

    if (!newName || !newName.trim()) return;

    try {
      const response = await axios.put(
        `${backendLink}/api/v1/skills/${skill._id}`,
        { name: newName },
        { withCredentials: true },
      );

      setSkills((prev) =>
        prev.map((item) =>
          item._id === skill._id ? response.data.skill : item,
        ),
      );

      setMessage("Skill updated successfully!");
    } catch (error) {
      setMessage(error.response?.data?.message || "Could not update skill");
    }
  };

  const handleEditProject = async (project) => {
    const title = window.prompt("Enter project title:", project.title);
    if (!title || !title.trim()) return;

    const description = window.prompt(
      "Enter project description:",
      project.description,
    );
    if (!description || !description.trim()) return;

    const technologies = window.prompt(
      "Enter technologies used:",
      project.technologies,
    );
    if (!technologies || !technologies.trim()) return;

    const link = window.prompt("Enter project link:", project.link || "");

    try {
      const response = await axios.put(
        `${backendLink}/api/v1/projects/${project._id}`,
        { title, description, technologies, link: link || "" },
        { withCredentials: true },
      );

      setProjects((prev) =>
        prev.map((item) =>
          item._id === project._id ? response.data.project : item,
        ),
      );

      setMessage("Project updated successfully!");
    } catch (error) {
      setMessage(error.response?.data?.message || "Could not update project");
    }
  };

  return (
    <div className="p-3">
      <div className="mb-4">
        <h3 className="fw-bold mb-1">My Skills & Projects</h3>
        <p className="text-muted mb-0">
          Showcase your skills and completed projects to potential employers.
        </p>
      </div>

      <div className="border rounded-3 p-3 mb-4">
        <h5 className="fw-semibold mb-3">
          <MdSchool size={22} className="me-2" />
          Add New Skill
        </h5>

        <form onSubmit={handleAddSkill}>
          <div className="mb-3">
            <label className="form-label">Skill Name</label>
            <input
              type="text"
              className="form-control"
              placeholder="e.g. React, PHP, UI Design"
              value={skillName}
              onChange={(e) => setSkillName(e.target.value)}
            />
          </div>

          <button
            type="submit"
            className="btn text-white"
            style={{ backgroundColor: "#3368A0" }}
          >
            Add Skill
          </button>
        </form>
      </div>

      <div className="border rounded-3 p-3 mb-4">
        <h5 className="fw-semibold mb-3">
          <MdCode size={22} className="me-2" />
          Add New Project
        </h5>

        <form onSubmit={handleAddProject}>
          <div className="mb-3">
            <label className="form-label">Project Title</label>
            <input
              type="text"
              className="form-control"
              placeholder="e.g. Job Application System"
              value={projectTitle}
              onChange={(e) => setProjectTitle(e.target.value)}
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Project Description</label>
            <textarea
              className="form-control"
              rows="3"
              placeholder="Describe your project..."
              value={projectDescription}
              onChange={(e) => setProjectDescription(e.target.value)}
            ></textarea>
          </div>

          <div className="mb-3">
            <label className="form-label">Technologies Used</label>
            <input
              type="text"
              className="form-control"
              placeholder="e.g. React, Node.js, MongoDB"
              value={technologies}
              onChange={(e) => setTechnologies(e.target.value)}
            />
          </div>

          <div className="mb-3">
            <label className="form-label">Project Link (Optional)</label>
            <input
              type="url"
              className="form-control"
              placeholder="https://github.com/username/project"
              value={projectLink}
              onChange={(e) => setProjectLink(e.target.value)}
            />
          </div>

          <button
            type="submit"
            className="btn text-white"
            style={{ backgroundColor: "#3368A0" }}
          >
            Add Project
          </button>
        </form>
      </div>

      <div className="mb-4">
        <h5 className="fw-semibold mb-3">My Skills</h5>

        <div className="border rounded-3 p-3">
          {skills.length === 0 ? (
            <p className="text-muted mb-0">
              Your acquired skills will appear here.
            </p>
          ) : (
            skills.map((skill) => (
              <div
                key={skill._id}
                className="d-flex justify-content-between align-items-center border-bottom py-2"
              >
                <span>{skill.name}</span>
                <div>
                  <button
                    className="btn btn-sm btn-outline-primary me-2"
                    onClick={() => handleEditSkill(skill)}
                  >
                    Edit
                  </button>

                  <button
                    className="btn btn-sm btn-outline-danger"
                    onClick={() => handleDeleteSkill(skill._id)}
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      <div>
        <h5 className="fw-semibold mb-3">My Projects</h5>

        <div className="border rounded-3 p-3">
          {projects.length === 0 ? (
            <p className="text-muted mb-0">
              Your completed projects will appear here.
            </p>
          ) : (
            projects.map((project) => (
              <div key={project._id} className="border-bottom py-3">
                <h6 className="fw-bold">{project.title}</h6>

                <p className="mb-2">{project.description}</p>

                <p className="text-muted mb-2">
                  Technologies: {project.technologies}
                </p>

                <div className="mt-2">
                  <button
                    className="btn btn-sm btn-outline-primary me-2"
                    onClick={() => handleEditProject(project)}
                  >
                    Edit
                  </button>

                  <button
                    className="btn btn-sm btn-outline-danger"
                    onClick={() => handleDeleteProject(project._id)}
                  >
                    Delete
                  </button>
                </div>

                {project.link && (
                  <a href={project.link} target="_blank" rel="noreferrer">
                    View Project
                  </a>
                )}
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};
export default Skills;
