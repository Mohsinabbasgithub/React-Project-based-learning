import react from "react";
import "./Shimmer.css";
const Shimmer = ()=>{
    return(
        <div className="shimmer-container">
            {
            Array(12)
        .fill("")
        .map((_, index) => (
          <div key={index} className="shimmer-card"></div>
        ))}
        </div>
    );
};
export default Shimmer;
