import React, { useState } from "react";
import { ChevronLeft, ChevronRight, Plus } from "lucide-react";

const GalleryWidget = () => {
  const [images, setImages] = useState([
    "https://picsum.photos/200/200?random=1",
  ]);

  const addImage = () => {
    const newImg = `https://picsum.photos/200/200?random=${Math.floor(
      Math.random() * 1000
    )}`;
    setImages([...images, newImg]);
  };

  const scrollLeft = () => {
    const container = document.getElementById("gallery-scroll");
    container.scrollLeft -= 200;
  };

  const scrollRight = () => {
    const container = document.getElementById("gallery-scroll");
    container.scrollLeft += 200;
  };

  const styles = {
    container: {
      backgroundColor: "#2a2f36",
      borderRadius: "1rem", 
      padding: "1.5rem", 
      boxShadow: "0 10px 15px -3px rgba(0,0,0,0.1), 0 4px 6px -2px rgba(0,0,0,0.05)", 
      color: "#fff",
    },
    header: {
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      marginBottom: "1rem", 
    },
    title: {
      fontWeight: 600, 
      fontSize: "1.125rem", 
    },
    buttonGroup: {
      display: "flex",
      gap: "0.75rem", 
    },
    addButton: {
      display: "flex",
      alignItems: "center",
      gap: "0.5rem",
      backgroundColor: "#1f242b",
      color: "#d1d5db",
      padding: "0.375rem 0.75rem", 
      borderRadius: "0.375rem",
      transition: "all 0.2s ease-in-out",
      cursor: "pointer",
    },
    addButtonHover: {
      backgroundColor: "#3b424c",
      color: "#fff",
    },
    iconButton: {
      padding: "0.5rem", 
      borderRadius: "9999px", 
      backgroundColor: "#1f242b",
      transition: "all 0.2s ease-in-out",
      cursor: "pointer",
    },
    iconButtonHover: {
      backgroundColor: "#3b424c",
    },
    imageContainer: {
      display: "flex",
      gap: "1rem", 
      overflowX: "auto",
      scrollbarWidth: "none",
      msOverflowStyle: "none",
    },
    image: {
      width: "10rem",
      height: "10rem", 
      objectFit: "cover",
      borderRadius: "0.75rem", 
      flexShrink: 0,
    },
  };

  return (
    <div style={styles.container}>
      
      <div style={styles.header}>
        <h2 style={styles.title}>Gallery</h2>
        <div style={styles.buttonGroup}>
          <button
            
            onClick={addImage}
            style={styles.addButton}
            onMouseEnter={(e) => Object.assign(e.target.style, styles.addButtonHover)}
            onMouseLeave={(e) => Object.assign(e.target.style, styles.addButton)}
          >
            <Plus size={18} /> Add Image
          </button>
          <button
            onClick={scrollLeft}
            style={styles.iconButton}
            onMouseEnter={(e) => Object.assign(e.target.style, styles.iconButtonHover)}
            onMouseLeave={(e) => Object.assign(e.target.style, styles.iconButton)}
          >
            <ChevronLeft size={18} />
          </button>
          <button
            onClick={scrollRight}
            style={styles.iconButton}
            onMouseEnter={(e) => Object.assign(e.target.style, styles.iconButtonHover)}
            onMouseLeave={(e) => Object.assign(e.target.style, styles.iconButton)}
          >
            <ChevronRight size={18} />
          </button>
        </div>
      </div>

      
      <div
        id="gallery-scroll"
        style={styles.imageContainer}
        onWheel={(e) => (e.currentTarget.scrollLeft += e.deltaY)}
      >
        {images.map((img, index) => (
          <img
            key={index}
            src={img}
            alt={`img-${index}`}
            style={styles.image}
          />
        ))}
      </div>
      <style>
        {`
          #gallery-scroll::-webkit-scrollbar {
            display: none;
          }
        `}
      </style>
    </div>
  );
};

export default GalleryWidget;