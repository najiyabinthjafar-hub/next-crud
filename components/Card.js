import styles from "./Card.module.css";

// export default function Card() {
//   return (
//     <div className="{styles.card}">
//       <h2> Card Title</h2>
//       <p> This is a reusable card</p>
//     </div>
//   );
// }

export default function Card({ title, desc }) {
  return (
    <div
      style={{
        border: "1px solid #ddd",
        padding: "20px",
        margin: "10px",
        width: "220px",
        textAlign: "center",
        borderRadius: "10px",
        boxShadow: "0 2px 8px black",
        background: "#fff",
      }}
    >
      <h2> {title}</h2>
      <p>{desc}</p>
    </div>
  );
}
