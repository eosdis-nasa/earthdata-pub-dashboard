import React, { useState, useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";
import "./overview.css";
import chevronRight from "../../../assets/images/layout/chevron-right-icon.svg";
import chevronLeft from "../../../assets/images/layout/chevron-left.svg";
import DataPublicationGuidelinesData from "./data_publication_guideline_data";
import ScrollToTop from '../FormQuestions/ScrollToTop';
import { resolveSectionId } from "./section-hash";

const DataPublicationGuidelines = () => {
  const [isHidden, setIsHidden] = useState(false);
  const location = useLocation();
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);

  // Section refs for scroll
  const sectionRefs = DataPublicationGuidelinesData.reduce((acc, section) => {
    acc[section.id] = useRef(null);
    return acc;
  }, {});

  // Resize handling
  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 768);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Scroll helper
  const scrollToSection = (id) => {
    const sectionRef = sectionRefs[id]?.current;
    if (sectionRef) {
      sectionRef.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  // Scroll to section if there's a hash in the URL (including navigation from other pages)
  useEffect(() => {
    if (location.hash) {
      const id = resolveSectionId(location.hash, DataPublicationGuidelinesData); // accepts new slugs and old title hashes
      if (id && sectionRefs[id]) {
        // Wait for the section to be rendered, then scroll
        const interval = setInterval(() => {
          if (sectionRefs[id]?.current) {
            scrollToSection(id);  // Scroll to the corresponding section
            clearInterval(interval); // Clear the interval once the section is found
          }
        }, 100); // Retry every 100ms until the section is rendered
        setTimeout(() => clearInterval(interval), 5000);
      }
    }
  }, [location]);

  return (
    <div className="getting-started">
      {/* Sidebar */}
      {!isHidden && (
        <nav className="siderbar-overview">
          {!isMobile && (
            <button
              className="siderbar-overview-toggle openbtn"
              onClick={() => setIsHidden(true)}
              id="openButton"
              aria-label="Collapse sidebar"
            >
              <img width="40" height="40" src={chevronLeft} alt="" />
            </button>
          )}
          <ul className="nav flex-column">
            {DataPublicationGuidelinesData.slice(1).map((section) => (
              <li key={section.id} className="nav-item">
                <a
                  href={`#${section.id}`}
                  className="nav-link"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection(section.id);
                  }}
                >
                  {section.label || section.id}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}

      {/* Restore Sidebar Button */}
      {isHidden && (
        <button
          className="siderbar-overview-restore closebtn"
          onClick={() => setIsHidden(false)}
          id="closeButton"
          aria-label="Expand sidebar"
        >
          <img width="20" height="34" src={chevronRight} alt="" />
        </button>
      )}

      {/* Main Content */}
      <div className={`main-content ${isHidden ? "full-width" : ""}`}>
        {DataPublicationGuidelinesData.map((section) => (
          <div
            key={section.id}
            id={section.id}
            ref={sectionRefs[section.id]}
            className="mb-4"
          >
            {section.content}
          </div>
        ))}
      </div>
      <ScrollToTop />
    </div>
  );
};

export default DataPublicationGuidelines;
