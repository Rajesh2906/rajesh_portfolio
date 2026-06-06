import "./Discription.css";
import pic from  "./LInP.png";

function Discription(params) {
  return (
    <div className="discription">
        <img src={pic} alt="profile" />
    <div>
      <p>Welcome to my portfolio!</p>
      <p>
        Software Engineer with 4+ years of experience designing, developing, testing, and supporting enterprise applications in Banking, Financial Services, and Retail domains. Strong expertise in Java, Spring Boot, ETL development, Apache Spark, Hadoop, SQL, REST APIs, Microservices, and React.js. Experienced in regulatory reporting platforms, production deployments, CI/CD pipelines, and AI-assisted software engineering practices.
      </p>
      </div>
    </div>
  );
}

export default Discription;
