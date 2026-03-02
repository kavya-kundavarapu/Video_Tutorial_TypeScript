import { useEffect, useState } from "react";
import axios from "axios";
export function InoxMovie() {
  const [movies, setMovies] = useState([
    {
      title: "string",
      image: "string",
      language: "string",
      certificate: "string",
    },
  ]);
  function LoadMovies() {
    axios.get("inox.json").then((response) => {
      setMovies(response.data);
    });
  }
  useEffect(() => {
    LoadMovies();
  }, []);
  return (
    <>
      <header>
        <h1>Now showing</h1>
      </header>
      <section className="d-flex justify-content-evenly">
        {movies.map((inox) => (
          //must use arrow function as a syntax like ()=>(),()it helps to represent the return part..
          <div>
            <div className="card" key={inox.title}>
              <img src={inox.image} height={200} className="card-img-top"></img>
              <div className="card-body">
                <dl>
                  <dt>Language:</dt>
                  <dd>{inox.language}</dd>
                  <dt>Certificate:</dt>
                  <dd>{inox.certificate}</dd>
                </dl>
              </div>
              <div className="card-footer" className="btn btn-primary">
                Book Ticket
              </div>
            </div>
          </div>
        ))}
      </section>
    </>
  );
}
