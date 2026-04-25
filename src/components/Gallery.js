import React from "react";
import ImageCard from "./ImageCard";
function Gallery() {
  const all = [
    {
      id: 1,
      url: "/assets/images/allimg1.jpg",
      title: "Mountain",
      description: "A view of mountains during sunset.",
    },
    {
      id: 2,
      url: "/assets/images/allimg2.jpg",
      title: "Herbert Lake",
      description: "Mountain range reflected in water",
    },
    {
      id: 3,
      url: "/assets/images/allimg3.jpg",
      title: "Zebras",
      description: "A peaceful trail through the forest.",
    },
    {
      id: 4,
      url: "/assets/images/allimg4.jpg",
      title: "Deer",
      description: "A peaceful trail through the forest.",
    },
    {
      id: 5,
      url: "/assets/images/allimg5.jpg",
      title: "Leopard",
      description: "A peaceful trail through the forest.",
    },
    {
      id: 6,
      url: "/assets/images/allimg6.jpg",
      title: "Sciurus",
      description: "A peaceful trail through the forest.",
    },
    {
      id: 7,
      url: "/assets/images/allimg7.jpg",
      title: "Lion",
      description: "A peaceful trail through the forest.",
    },
    {
      id: 8,
      url: "/assets/images/allimg8.jpg",
      title: "Tiger",
      description: "A peaceful trail through the forest.",
    },
    {
      id: 9,
      url: "/assets/images/allimg9.jpg",
      title: "Forest",
      description: "A peaceful trail through the forest.",
    },
    {
      id: 10,
      url: "/assets/images/allimg10.jpg",
      title: "Chicago City",
      description: "View of chicago city lights.",
    },
  ];
  const favorites = [
    {
      id: 1,
      url: "/assets/images/fav1.jpg",
      title: "Dog",
      description: "Fluffy dog with brown and black fur",
    },
    {
      id: 2,
      url: "/assets/images/fav2.jpg",
      title: "Cat",
      description: "Pure white cat",
    },
    {
      id: 3,
      url: "/assets/images/fav3.jpg",
      title: "City Nights",
      description: "Nighttime view of a city",
    },
    {
      id: 4,
      url: "/assets/images/fav4.jpg",
      title: "Street",
      description: "Bustling street with tram and crowd",
    },
    {
      id: 5,
      url: "/assets/images/fav5.jpg",
      title: "Tokyo Night",
      description: "The night street of tokyo",
    },
    {
      id: 6,
      url: "/assets/images/fav6.jpg",
      title: "Indonesian",
      description: "Sky wind and a bit of tranquility",
    },
    {
      id: 7,
      url: "/assets/images/fav7.jpg",
      title: "Eagle",
      description: "Close-up shot of a soaring eagle.",
    },
    {
      id: 8,
      url: "/assets/images/fav8.jpg",
      title: "Cineraria Flower",
      description: "Cineraria plants thrive in partail sun",
    },
    {
      id: 9,
      url: "/assets/images/fav9.jpg",
      title: "Gentiana",
      description: "Orange,yellow and blue flowes",
    },
    {
      id: 10,
      url: "/assets/images/fav10.jpg",
      title: "Tree",
      description: "Famous for their umbrella shaped",
    },
  ];
  const albums = [
    {
      id: 1,
      url: "/assets/images/alb1.jpg",
      title: "Nature",
    },
    {
      id: 2,
      url: "/assets/images/alb2.jpg",
      title: "Dark",
    },
    {
      id: 3,
      url: "/assets/images/alb3.jpg",
      title: "City",
    },
    {
      id: 4,
      url: "/assets/images/alb4.jpg",
      title: "Beach",
    },
    {
      id: 5,
      url: "/assets/images/alb5.jpg",
      title: "Flower",
    },
  ];
  return (
    <>
      <section id="All" className="image-section">
        <h1>All</h1>
        <div className="image-cards">
          {all.map(function (item) {
            return <ImageCard key={item.id} imagecard={item} />;
          })}
        </div>
      </section>
      <section id="Favorites" className="image-section">
        <h1>Favorites</h1>
        <div className="image-cards">
          {favorites.map(function (item) {
            return <ImageCard key={item.id} imagecard={item} />;
          })}
        </div>
      </section>
      <section id="Albums" className="image-section">
        <h1>Albums</h1>
        <div className="image-cards">
          {albums.map(function (item) {
            return <ImageCard key={item.id} imagecard={item} />;
          })}
        </div>
      </section>
    </>
  );
}

export default Gallery;
