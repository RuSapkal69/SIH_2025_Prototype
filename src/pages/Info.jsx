import React from "react";

const specialties = [
  {
    id: 1,
    title: "Training & Workshops",
    description:
      "Hands‑on sessions to upskill your team with practical, real‑world techniques.",
    img: "https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=1200&auto=format&fit=crop",
    cta: "Find out more",
  },
    {
    id: 2,
    title: "University Mental Health Charter",
    description:
      "Support for institutions to promote mental health and wellbeing for students and staff.",
    img: "https://images.unsplash.com/photo-1517048676732-d65bc937f952?q=80&w=1200&auto=format&fit=crop",
    cta: "Find out more",
  },
  {
    id: 3,
    title: "Consulting",
    description:
      "Tailored guidance to design, implement, and evaluate impactful programmes.",
    img: "https://images.unsplash.com/photo-1553877522-43269d4ea984?q=80&w=1200&auto=format&fit=crop",
    cta: "Find out more",
  },
  // {
  //   id: 4,
  //   title: "Resource Hub",
  //   description:
  //     "Toolkits, templates, and playbooks to help you move faster with confidence.",
  //   img: "https://images.unsplash.com/photo-1529101091764-c3526daf38fe?q=80&w=1200&auto=format&fit=crop",
  //   cta: "Find out more",
  // },
];

export default function OurSpecialtiesSection() {
  return (
    <section style={styles.section}>
      <div style={styles.headerWrap}>
        <div style={styles.heroShape} />
        <h2 style={styles.heading}>Our specialties</h2>
        <p style={styles.subheading}>
          Explore our key areas of expertise designed to empower your community
          and elevate wellbeing across campuses and organisations.
        </p>
      </div>

      <div style={styles.grid}>
        {specialties.map((item) => (
          <article key={item.id} style={styles.card}>
            <div style={styles.imageWrap}>
              <img src={item.img} alt={item.title} style={styles.image} />
            </div>

            <div style={styles.cardBody}>
              <h3 style={styles.cardTitle}>{item.title}</h3>
              <p style={styles.cardText}>{item.description}</p>
              <button style={styles.ctaBtn}>{item.cta}</button>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

const styles = {
  section: {
    padding: "64px 20px",
    background: "#fff",
  },
  headerWrap: {
    position: "relative",
    maxWidth: 1100,
    margin: "0 auto 28px",
    textAlign: "center",
  },
  heroShape: {
    position: "absolute",
    inset: "-34px -10px auto -10px",
    height: 160,
    background: "#F8E2CF",
    borderRadius: 24,
    zIndex: 0,
    transform: "skewY(-4deg)",
  },
  heading: {
    position: "relative",
    zIndex: 1,
    margin: "0 0 8px",
    fontSize: 40,
    lineHeight: "1.15",
    color: "#0A3142",
    fontWeight: 800,
  },
  subheading: {
    position: "relative",
    zIndex: 1,
    margin: "0 auto",
    maxWidth: 900,
    color: "#384951",
    fontSize: 16,
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
    gap: 28,
    maxWidth: 1100,
    margin: "28px auto 0",
  },
  card: {
    background: "#fff",
    borderRadius: 18,
    boxShadow: "0 8px 24px rgba(10, 49, 66, 0.08)",
    overflow: "hidden",
    border: "1px solid #eef2f4",
    display: "flex",
    flexDirection: "column",
  },
  imageWrap: {
    padding: 16,
    paddingBottom: 0,
  },
  image: {
    display: "block",
    width: "100%",
    height: 220,
    objectFit: "cover",
    borderRadius: 14,
  },
  cardBody: {
    padding: 20,
    textAlign: "center",
  },
  cardTitle: {
    margin: "10px 0 8px",
    fontSize: 24,
    color: "#0A3142",
    fontWeight: 800,
  },
  cardText: {
    margin: "0 0 16px",
    color: "#3f535c",
    fontSize: 15,
    lineHeight: 1.6,
  },
  ctaBtn: {
    display: "inline-block",
    padding: "10px 18px",
    borderRadius: 12,
    background: "#FF8C4B",
    color: "#0A3142",
    fontWeight: 700,
    border: "2px solid #0A3142",
    cursor: "pointer",
  },
};