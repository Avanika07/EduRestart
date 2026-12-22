import { useEffect, useState } from "react";
import axios from "axios";

function Scholarships() {

  const [scholarships, setScholarships] = useState([]);

  useEffect(() => {

    axios.get("http://localhost:3000/scholarships")
      .then(res => setScholarships(res.data))
      .catch(err => console.log(err));

  }, []);

  return (

    <section className="page-container">

      <h2>Scholarship Opportunities</h2>

      <div className="scholarship-grid">

        {scholarships.map(item => (

          <div className="scholarship-card" key={item.id}>

            <h3>{item.name}</h3>

            <p>
              <b>Eligibility:</b> {item.eligibility}
            </p>

            <p>
              <b>Benefits:</b> {item.benefit}
            </p>

            <a
              href={item.website}
              target="_blank"
              rel="noreferrer"
              className="primary-btn"
            >
              View Details
            </a>

          </div>

        ))}

      </div>

    </section>

  );

}

export default Scholarships;