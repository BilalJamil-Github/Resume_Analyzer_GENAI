import React from "react";
import "../style/Home.scss";
import "../../../styles/button.scss";
import { useState, useRef } from "react";
import { useInterview } from "../hooks/useInterview";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../auth/hooks/useAuth";

const Home = () => {
  const [jobDescription, setJobDescription] = useState("");
  const [selfDescription, setSelfDescription] = useState("");
  const resumeInputRef = useRef();
  const { loading, generateReport } = useInterview();
  const { handleLogout } = useAuth();

  const navigate = useNavigate();

  const handleGenerateReport = async () => {
    const resumeFile = resumeInputRef.current.files[0];
    if (!resumeFile) {
      alert("Please upload resume");
      return;
    }
    const response = await generateReport({
      jobDescription,
      selfDescription,
      resumeFile,
    });
    console.log("DATAs  :", response);
    navigate(`/interview/${response._id}`);
  };

  const logoutMe = () => {
    handleLogout();
    navigate("/login");
  };

  return (
    <>
      <main className="home">
        <div id="navbar">
          <div className="nav-container">
            <h2 className="logo">InterviewPlanner</h2>

            <div id="button_holder">
              <ul className="nav-links nav_button">
                <Link to={"/interview"}>View My Reports</Link>
              </ul>
              <ul className="nav-links nav_button">
                <Link
                  onClick={() => {
                    logoutMe();
                  }}
                >
                  Logout
                </Link>
              </ul>
            </div>
          </div>
        </div>
        <div>
          <div class="heading">
            <h1>
              Create Your Custom <span id="focus"> Interview Plan </span>
            </h1>
            <p>
              Your personalized roadmap to crack senior software interviews.
            </p>
          </div>
          <div className="home-wrapper">
            <div className="interview-input-group">
              <div className="left">
                <div className="left-left">
                  <div className="input-group">
                    <label htmlFor="selfDescription">Job Description</label>
                    <textarea
                      name="jobDescription"
                      id="jobDescription"
                      placeholder="Enter job Description here...."
                      className="gap"
                      onChange={(e) => {
                        setJobDescription(e.target.value);
                      }}
                    />
                  </div>
                </div>

                <div className="left-right">
                  <div className="input-group self-description">
                    <label htmlFor="selfDescription ">Self Description</label>
                    <textarea
                      name="selfDescription"
                      id="selfDescription"
                      placeholder="Describe yourself in few sentences....."
                      className="gap"
                      onChange={(e) => {
                        setSelfDescription(e.target.value);
                      }}
                    />
                  </div>
                  <div className="input-group file-part">
                    <label htmlFor="resume">Upload Resume</label>
                    <input
                      type="file"
                      className="gap"
                      name="resume"
                      id="resume"
                      accept=".pdf"
                      ref={resumeInputRef}
                    />
                  </div>

                  <button
                    className="button red"
                    onClick={() => {
                      handleGenerateReport();
                    }}
                  >
                    Generate Interview Report
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </>
  );
};

export default Home;
