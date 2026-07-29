import { describe, expect, it } from "vitest";
import {
  education,
  experience,
  hero,
  projects,
  skills,
  socialLinks,
} from "../../src/data/profile";

describe("profile content", () => {
  it("keeps hero positioning free of decorative metrics", () => {
    expect(hero).not.toHaveProperty("metrics");
    expect(hero.title).toMatch(/real world/i);
  });

  it("separates two professional roles from three selected projects", () => {
    expect(experience.map((role) => role.organization)).toEqual([
      "Prospecto",
      "GIVI UniBS Motorsport",
    ]);
    expect(projects.map((project) => project.id)).toEqual([
      "flight-log-anomaly",
      "sentinel",
      "pneumonia-classifier",
    ]);
  });

  it("associates numerical evidence with its source entry", () => {
    expect(experience[0].metrics).toHaveLength(4);
    expect(projects[0].metrics).toHaveLength(2);
    expect(projects[1].metrics).toHaveLength(0);
    expect(projects[2].metrics).toHaveLength(2);
  });

  it("provides contact, education, and grouped skill content", () => {
    expect(socialLinks.map((link) => link.label)).toEqual([
      "Email",
      "LinkedIn",
      "GitHub",
    ]);
    expect(education).toHaveLength(2);
    expect(Object.keys(skills)).toEqual([
      "Languages",
      "AI / ML",
      "Robotics & Edge",
      "Backend & Infrastructure",
    ]);
  });
});
