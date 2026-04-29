import { useEffect, useState } from "react";
import "../style/Interview.scss";
import { FileText } from "lucide-react";
import { useInterview } from "../hooks/useInterview";
import { useNavigate } from "react-router-dom";
import { PieChart } from "react-minimal-pie-chart";
import jsPDF from "jspdf";
import { autoTable } from "jspdf-autotable";
import { useAuth } from "../../auth/hooks/useAuth";

function Interview() {
  const { reports, getReports, getReportById, report } = useInterview();
  const navigate = useNavigate();

  const doc = new jsPDF();
  const [activeTab, setActiveTab] = useState("behavioralQuestions");
  const { user } = useAuth();

  useEffect(() => {
    const loadReports = async () => {
      await getReports();
    };

    loadReports();
  }, []);

  const fetchReport = async (reportId) => {
    if (!reportId) return;
    await getReportById(reportId);
  };

  const generatePDF = (report) => {
    if (!report) return;

    const doc = new jsPDF();
    let y = 20;

    doc.setFontSize(18);
    doc.text("Interview Report", 14, y);

    y += 10;
    doc.setFontSize(12);
    doc.text(`User: ${user.username}`, 14, y);

    y += 10;
    doc.text(`Title: ${report.title || "-"}`, 14, y);

    y += 8;
    doc.text(`Match Score: ${report.matchScore || 0}%`, 14, y);

    y += 12;
    doc.setFontSize(14);
    doc.text("Key Insights", 14, y);

    y += 8;
    doc.setFontSize(11);

    report.keyInsights?.forEach((insight) => {
      doc.text(`• ${insight}`, 16, y);
      y += 6;
    });

    if (report.behavioralQuestions?.length) {
      autoTable(doc, {
        startY: y + 5,
        head: [["#", "Question", "Intention", "Expected Answer"]],
        body: report.behavioralQuestions.map((q, i) => [
          i + 1,
          q.question,
          q.intention,
          q.answer,
        ]),
      });

      y = doc.lastAutoTable.finalY;
    }

    if (report.technicalQuestions?.length) {
      autoTable(doc, {
        startY: y + 10,
        head: [["#", "Question", "Intention", "Expected Answer"]],
        body: report.technicalQuestions.map((q, i) => [
          i + 1,
          q.question,
          q.intention,
          q.answer,
        ]),
      });

      y = doc.lastAutoTable.finalY;
    }

    if (report.preparationPlan?.length) {
      autoTable(doc, {
        startY: y + 10,
        head: [["Day", "Focus", "Tasks"]],
        body: report.preparationPlan.map((p) => [
          p.day,
          p.focus,
          p.tasks.join(", "),
        ]),
      });

      y = doc.lastAutoTable.finalY;
    }
    if (report.skillGaps?.length) {
      autoTable(doc, {
        startY: y + 10,
        head: [["Skill", "Severity"]],
        body: report.skillGaps.map((s) => [s.skill, s.severity]),
      });
    }
    doc.save(`${report.title || "Interview_Report"}.pdf`);
  };

  const hasReports = reports && reports.length > 0;

  return (
    <div id="main_page_interview">
      <div className="left_interview">
        <div id="upper_left_interview">
          <h1 className="planner-title">
            <FileText className="file-icon" />
            Interview <span>Planner</span>
          </h1>
        </div>

        <div id="lower_left_interview">
          <h3 className="section-title">All reports:</h3>

          {hasReports ? (
            reports.map((element, index) => (
              <div
                className="report-card"
                key={element?._id || index}
                onClick={() => fetchReport(element?._id)}
              >
                <div className="accent-bar" />

                <div className="icon">
                  <FileText />
                </div>

                <div className="content">
                  <h3>{element?.title}</h3>
                </div>
              </div>
            ))
          ) : (
            <div className="empty-state">Nothing to show</div>
          )}
        </div>
      </div>

      {/* RIGHT SIDE */}
      <div className="right">
        <div id="header">
          <div id="report_title" className="dark_font">
            Report Title : {report?.title || "No report selected"}
          </div>

          <div id="btns">
            <button
              className="button dark_font"
              onClick={() => {
                generatePDF(report);
              }}
            >
              Export to PDF
            </button>

            <button className="button blue" onClick={() => navigate("/")}>
              Schedule Next Round
            </button>
          </div>
        </div>

        {/* SUB HEADER */}
        <div id="sub_header">
          <div id="sub_header_left">
            <div style={{ marginBottom: 30, width: 120, textAlign: "center" }}>
              <PieChart
                data={[
                  { value: Number(report?.matchScore ?? 0), color: "#4caf50" },
                  {
                    value: 100 - Number(report?.matchScore ?? 0),
                    color: "#e0e0e0",
                  },
                ]}
                lineWidth={20}
                startAngle={180}
                lengthAngle={360}
                rounded
              />

              <div style={{ marginTop: -80, fontSize: 18, fontWeight: "bold" }}>
                {Number(report?.matchScore ?? 0)}%
              </div>

              <div style={{ fontSize: 12, color: "#777" }}>MatchScore</div>
            </div>
          </div>

          {/* KEY INSIGHTS */}
          <div id="sub_header_right">
            <h3>Key Insights:</h3>
            <div id="list_holder">
              {report?.keyInsights?.length > 0 ? (
                report.keyInsights.map((element, index) => (
                  <li key={index}>➢ {element}</li>
                ))
              ) : (
                <p>No insights available</p>
              )}
            </div>
          </div>
        </div>

        <div className="center">
          <div className="center_left">
            <div className="tabs-container">
              <div className="tabs-header">
                <button
                  className={`tab ${
                    activeTab === "behavioralQuestions" ? "active" : ""
                  }`}
                  onClick={() => setActiveTab("behavioralQuestions")}
                >
                  Behavioral Questions
                </button>

                <button
                  className={`tab ${
                    activeTab === "technicalQuestions" ? "active" : ""
                  }`}
                  onClick={() => setActiveTab("technicalQuestions")}
                >
                  Technical Questions
                </button>

                <button
                  className={`tab ${
                    activeTab === "preparationPlan" ? "active" : ""
                  }`}
                  onClick={() => setActiveTab("preparationPlan")}
                >
                  Preparation Plan
                </button>
              </div>

              {/* TABLE */}
              {activeTab == "behavioralQuestions" ||
              activeTab === "technicalQuestions" ? (
                <div className="tabs-main">
                  <table className="table table-hover">
                    <thead className="thead-dark">
                      <tr>
                        <th>#</th>
                        <th>Question</th>
                        <th>Intention</th>
                        <th>Expected Answer</th>
                      </tr>
                    </thead>

                    <tbody>
                      {report?.[activeTab]?.length > 0 ? (
                        report[activeTab].map((element, index) => (
                          <tr key={index}>
                            <td>{index + 1}</td>
                            <td>{element.question}</td>
                            <td>{element.intention}</td>
                            <td>{element.answer}</td>
                          </tr>
                        ))
                      ) : (
                        <tr>
                          <td colSpan="4" style={{ textAlign: "center" }}>
                            No data available
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              ) : (
                <div className="accordion" id="accordionExample">
                  {report[activeTab].map((element, index) => {
                    const collapseId = `collapse-${index}`;
                    const headingId = `heading-${index}`;

                    return (
                      <div className="card" key={index}>
                        <div className="card-header type-none" id={headingId}>
                          <h5 className="mb-0 ">
                            <button
                              className="btn btn-link"
                              type="button"
                              data-toggle="collapse"
                              data-target={`#${collapseId}`}
                              aria-expanded="false"
                              aria-controls={collapseId}
                            >
                              DAY {element.day} : {element.focus}
                            </button>
                          </h5>
                        </div>

                        <div
                          id={collapseId}
                          className="collapse"
                          aria-labelledby={headingId}
                          data-parent="#accordionExample"
                        >
                          <div className="card-body">
                            {element.tasks.map((task, i) => {
                              return (
                                <>
                                  <span>{i + 1} : </span>{" "}
                                  <span key={i}>{task}</span>
                                  <br />
                                </>
                              );
                            })}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </div>

          <div className="center_right">
            <h3>SKill Gaps : </h3>
            {report?.skillGaps?.length > 0 ? (
              <div className="skill_gap_list">
                {report.skillGaps.map((item, index) => (
                  <div className="skill_gap_card" key={index}>
                    <div className="skill_name">{item.skill}</div>

                    <div className={`severity ${item.severity}`}>
                      {item.severity}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p>No skill gaps found</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Interview;
