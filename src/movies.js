const movies = [
  {
    id: 1, // ✅ Needed for routing (each movie must have a unique id)
    name: "The Shawshank Redemption",
    description:
      "Two imprisoned men bond over a number of years, finding solace and eventual redemption through acts of common decency.",
    image: "/shawshank.webp",
    rating: 3,
    trailerLink: "https://www.youtube.com/embed/6hB3S9bIaco", // ✅ Add trailer
  },
  {
    id: 2,
    name: "The Godfather",
    description:
      "The aging patriarch of an organized crime dynasty transfers control of his clandestine empire to his reluctant son.",
    image: "/godfather.png",
    rating: 5,
    trailerLink: "https://www.youtube.com/embed/sY1S34973zA",
  },
  {
    id: 3,
    name: "The Dark Knight",
    description:
      "When the menace known as the Joker emerges from his mysterious past, he wreaks havoc and chaos on the people of Gotham.",
    image: "/darkknight.webp",
    rating: 4,
    trailerLink: "https://www.youtube.com/embed/EXeTwQWrcwY",
  },
  {
    id: 4,
    name: "Pulp Fiction",
    description:
      "The lives of two mob hitmen, a boxer, a gangster's wife, and a pair of diner bandits intertwine in four tales of violence and redemption.",
    image: "/pulp.jpg",
    rating: 4,
    trailerLink: "https://www.youtube.com/embed/s7EdQ4FqbhY",
  },
];

export default movies;
