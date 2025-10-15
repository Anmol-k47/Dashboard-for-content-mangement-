import React, { useState, useRef, useEffect } from "react";
import PutTrending from "../../Trending/PutTrending.jsx";
import NotificationForm from "../../notification/NotificationForm.jsx";
import UploadContent from "../../streamDbs/UploadContent.jsx";
import ManageTrending from "../../Trending/ManageTrending.jsx";
import Showtrending from "./Showtrending.jsx";
import ShowTV from "./Showtv.jsx";
import Uploadtv from "../../streamDbs/Uploadtv.jsx";
import FeaturesMenu from "../../NavBar/FeaturesMenu.jsx";

import "./Card.css";

function Card({ 
  name, 
  buttonName, 
  variant = "default", 
  image, 
  description, 
  badge, 
  loading = false,
  onCardClick,
  className = "",
  ...props 
}) {
  const [activeComponent, setActiveComponent] = useState(null);
  const [imageLoaded, setImageLoaded] = useState(false);
  const cardRef = useRef(null);

  // Handle image loading
  useEffect(() => {
    if (image) {
      const img = new Image();
      img.onload = () => setImageLoaded(true);
      img.src = image;
    }
  }, [image]);

  // Handle keyboard navigation
  const handleKeyDown = (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      clickHandler();
    }
  };

  function clickHandler() {
    if (loading) return;
    
    if (onCardClick) {
      onCardClick();
      return;
    }

    console.log(name);
    switch (name) {
      case "Trending Section":
        setActiveComponent("trending");
        break;

      case "Manage Trending":
        setActiveComponent("ManageTrending");
        break;

      case "Add Trending":
        setActiveComponent("addTrending");
        break;

      case "Notification":
        setActiveComponent("notification");
        break;

      case "ADD movie/series":
        setActiveComponent("upload");
        break;

      case "TV":
        setActiveComponent("tv");
        break;

      case "Add TV":
        setActiveComponent("Addtv");
        break;

      case "Feature":
        setActiveComponent("features");
        break;

      default:
        alert("Button Clicked");
    }
  }
  console.log(activeComponent);
  function closeOverlay() {
    setActiveComponent(null);
  }
  function handleAdd(newItem) {
    // Handle the added item (e.g., update state or make an API call)
    console.log("New item added:", newItem);
    // Close the overlay after adding the item
    setActiveComponent("addTrending");
  }
  function handletv(newItem) {
    // Handle the added item (e.g., update state or make an API call)
    console.log("New item added:", newItem);
    // Close the overlay after adding the item
    setActiveComponent("Addtv");
  }

  function manageTrending(show) {
    console.log("New item added:", show);

    setActiveComponent("ManageTrending");
  }

  const cardClasses = [
    "card",
    variant !== "default" ? variant : "",
    loading ? "loading" : "",
    className
  ].filter(Boolean).join(" ");

  return (
    <>
      <div 
        ref={cardRef}
        className={cardClasses}
        onClick={clickHandler}
        onKeyDown={handleKeyDown}
        tabIndex={0}
        role="button"
        aria-label={`${name} card`}
        aria-describedby={description ? `${name}-description` : undefined}
        {...props}
      >
        {badge && (
          <div className="card-badge" aria-label={`Status: ${badge}`}>
            {badge}
          </div>
        )}
        
        <img
          src={image || "/api/placeholder/400/300"}
          alt={`${name} image`}
          className="card-image"
          loading="lazy"
          onLoad={() => setImageLoaded(true)}
          style={{ 
            opacity: imageLoaded ? 1 : 0.7,
            transition: 'opacity 0.3s ease'
          }}
        />
        
        <div className="card-content">
          <h3 className="card-title">{name}</h3>
          {description && (
            <p 
              className="card-description" 
              id={`${name}-description`}
            >
              {description}
            </p>
          )}
          <button 
            className="card-button" 
            onClick={(e) => {
              e.stopPropagation();
              clickHandler();
            }}
            disabled={loading}
            aria-label={`${buttonName} for ${name}`}
          >
            {loading ? "Loading..." : buttonName}
          </button>
        </div>
      </div>
      {activeComponent && (
        <div className="overlay">
          <div className="overlay-content">
            <button className="close-btn" onClick={closeOverlay}>
              ✖
            </button>

            {activeComponent === "trending" && (
              <Showtrending onAdd={handleAdd} show={manageTrending} />
            )}
            {activeComponent === "addTrending" && <PutTrending />}
            {activeComponent === "ManageTrending" && <ManageTrending />}
            {activeComponent === "notification" && <NotificationForm />}
            {activeComponent === "upload" && <UploadContent />}
            {activeComponent === "tv" && <ShowTV onAdd={handletv} />}
            {activeComponent === "Addtv" && <Uploadtv />}
            {activeComponent === "features" && <FeaturesMenu />}
          </div>
        </div>
      )}
    </>
  );
}
export default Card;
