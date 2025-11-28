import React from "react";
import styles from "./styles.module.scss";

interface ReviewCardProps {
  review: string[];
  author: string;
  url: string;
}

export default function ReviewCard({ review, author, url }: ReviewCardProps) {
  return (
    <a href={url} target="_blank" className={styles.card}>
      <p className={styles.reviewer}>{author}</p>
      <div className={styles.divider} />
      {review.map((text, i) => (
        <p key={i} className={styles.review}>{text}</p>
      ))}

    </a>
  );
}