"use client";

import { useState } from "react";
import { MapPin } from "lucide-react";
import { serviceAreas, type ServiceArea } from "@/lib/data";

const filters: Array<"All" | ServiceArea["focus"]> = [
  "All",
  "Residential",
  "Light Commercial",
  "Both",
];

export function AreaDirectory() {
  const [filter, setFilter] = useState<"All" | ServiceArea["focus"]>("All");

  const visible =
    filter === "All"
      ? serviceAreas
      : serviceAreas.filter(
          (area) => area.focus === filter || area.focus === "Both"
        );

  return (
    <div>
      <div className="filter-row" role="group" aria-label="Filter service areas">
        {filters.map((item) => (
          <button
            type="button"
            key={item}
            className={`filter-btn ${filter === item ? "is-active" : ""}`}
            aria-pressed={filter === item}
            onClick={() => setFilter(item)}
          >
            {item}
          </button>
        ))}
      </div>

      <div className="grid-2">
        {visible.map((area) => (
          <article className="card" key={area.id}>
            <div className="card-meta">
              <span className="eyebrow eyebrow-blue">
                <MapPin size={13} aria-hidden="true" />
                {area.focus}
              </span>
              <span>Sample zone</span>
            </div>
            <h2 className="display-md">{area.region}</h2>
            <p>{area.zones}</p>
            <p style={{ fontSize: "0.86rem", color: "var(--ink-muted)" }}>
              {area.responseNote}
            </p>
          </article>
        ))}
      </div>
    </div>
  );
}
