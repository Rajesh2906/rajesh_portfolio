import "./Projects.css";

function Projects() {
  return (
    <div className="projects">
      <h1>Projects</h1>
      <div>
        <a
          className="project p1"
          href="/#"
          target="_blank"
          rel="noopener noreferrer"
        >
          <h3>Regulatory Reporting Data Platform</h3>
          <ul>
            <li>
              Developed end-to-end ETL workflows and Spark processing jobs for regulatory reporting and compliance-driven financial applications.
            </li>
            <li>
              Built Hadoop-based data pipelines processing large-scale datasets with Hive and YARN.
            </li>
            <li>
              Created Autosys JIL jobs for automated scheduling and orchestration of critical batch processes.
            </li>
            <li>
              Led modernization initiatives from JDK 8 to JDK 17 and Spark 2.x to Spark 3.x.
            </li>
          </ul>
        </a>
        <a
          className="project p2"
          href="/#"
          target="_blank"
          rel="noopener noreferrer"
        >
          <h3>Restaurant POS Modernization Platform</h3>
          <ul>
            <li>
              Developed Spring Boot microservices for create, read, update and delete operations according to business requirements.
            </li>
            <li>
              Built React-based applications and integrated frontend with microservice APIs.
            </li>
            <li>
              Developed operational reporting APIs for business users.
            </li>
            <li>
              Implemented reusable UI components to improve delivery efficiency.
            </li>
          </ul>
        </a>
      </div>
    </div>
  );
}

export default Projects;
