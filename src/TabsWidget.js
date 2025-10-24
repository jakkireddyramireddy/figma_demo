import React, { useState } from "react";

const TabsWidget = () => {
  const [activeTab, setActiveTab] = useState("about");

  const tabs = [
    { id: "about", label: "About Me" },
    { id: "experience", label: "Experiences" },
    { id: "recommended", label: "Recommended" },
  ];

  const styles = {
    container: {
      backgroundColor: "#2a2f36",
      borderRadius: "1rem", 
      padding: "1.5rem", 
      boxShadow:
        "0 10px 15px -3px rgba(0,0,0,0.1), 0 4px 6px -2px rgba(0,0,0,0.05)", 
      color: "#fff",
    },
    tabsContainer: {
      display: "flex",
      gap: "1rem",
      marginBottom: "1rem", 
    },
    tabButton: {
      padding: "0.5rem 1rem", 
      borderRadius: "0.375rem", 
      fontWeight: 500, 
      transition: "all 0.2s ease-in-out",
      cursor: "pointer",
      border: "none",
      backgroundColor: "#1f242b",
      color: "#9ca3af", 
    },
    tabButtonHover: {
      color: "#fff",
    },
    tabButtonActive: {
      backgroundColor: "#3b424c",
      color: "#fff",
      boxShadow:
        "0 4px 6px -1px rgba(0,0,0,0.1), 0 2px 4px -1px rgba(0,0,0,0.06)", 
    },
    contentContainer: {
      backgroundColor: "#1f242b",
      borderRadius: "0.75rem", 
      padding: "1rem", 
      height: "10rem",
      overflowY: "auto",
      fontSize: "0.875rem", 
      color: "#d1d5db", 
      lineHeight: "1.5rem",
    },
  };

  const renderContent = () => {
    switch (activeTab) {
      case "about":
        return (
          <p>
            Hi, I'm Ramireddy, a passionate full-stack developer from Palnadu, Andhra Pradesh, India. I'm currently pursuing my B.Tech
             at Vignan's Lara Institute of Technology and Science, Guntur. Before that, I completed my diploma in engineering from 
             Andhra Polytechnic College, Kakinada, and my schooling at Rainbow E.M. School, Karempudi.
          </p>
        );
      case "experience":
        return (
          <p>
           I specialize in full-stack development using both Java and the MERN stack. I've built scalable and efficient applications 
           such as a full-stack eCommerce platform with admin panel (Java), a real-time chat app (MERN), a student attendance portal,
            a student networking app similar to LinkedIn and Instagram, and a book app for browsing and purchasing books (MERN).
            I'm also currently building a full-stack URL shortener application.

            I'm strong in problem-solving, data structures and algorithms (DSA), and competitive programming using Java. 
            I've solved over 250 problems on LeetCode, which has strengthened my logical thinking and coding skills.

          </p>
        );
      case "recommended":
        return (
          <p>
           You can explore my portfolio for projects and links at: 'https://jakkireddyramireddy.github.io/My-Portfolio/'.
          </p>
        );
      default:
        return null;
    }
  };

  return (
    <div style={styles.container}>
  
      <div style={styles.tabsContainer}>
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            style={
              activeTab === tab.id
                ? { ...styles.tabButton, ...styles.tabButtonActive }
                : styles.tabButton
            }
            onMouseEnter={(e) =>
              Object.assign(e.target.style, styles.tabButtonHover)
            }
            onMouseLeave={(e) =>
              Object.assign(
                e.target.style,
                activeTab === tab.id
                  ? { ...styles.tabButton, ...styles.tabButtonActive }
                  : styles.tabButton
              )
            }
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Content */}
      <div style={styles.contentContainer}>{renderContent()}</div>
    </div>
  );
};

export default TabsWidget;
