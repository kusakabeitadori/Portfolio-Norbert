"use client";

import { useEffect, useRef, useState } from "react";

type Skill = { name: string; level: number };

export default function Skills({ skills }: { skills: Skill[] }) {
  const [visible, setVisible] = useState(false);
  const section = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => entry.isIntersecting && setVisible(true),
      { threshold: 0.25 },
    );
    if (section.current) observer.observe(section.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="skills-grid" ref={section}>
      {skills.map((skill) => (
        <div className="skill" key={skill.name}>
          <div className="skill-label">
            <strong>{skill.name}</strong>
            <span>{skill.level}%</span>
          </div>
          <div className="skill-track" role="progressbar" aria-label={skill.name} aria-valuemin={0} aria-valuemax={100} aria-valuenow={skill.level}>
            <div className="skill-fill" style={{ width: visible ? `${skill.level}%` : "0%" }} />
          </div>
        </div>
      ))}
    </div>
  );
}
