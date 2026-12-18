import data from "../data.json";

export const Statistics = ({ title, stats, label }) => {
  return (
    <>
      <section className="statistics">
        <h2 className="title">{title}</h2>
        <ul className="stat-list">
          {data.map((item) => {
            return (
              <>
                <li className="item">
                  <span className="label">{item.label}</span>
                  <span className="percentage"> {item.percentage}%</span>
                </li>
                ;
              </>
            );
          })}
        </ul>
      </section>
    </>
  );
};
