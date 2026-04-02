import { useState } from "react";
import "../styles/tabs.css";

export function Tabs({ children }) {
    const [active, setActive] = useState("home");

    return (
        <div className="tabs-container">
            {children({ active, setActive })}
        </div>
    );
}

export function List({ children }) {
    return <div className="tabs-list">{children}</div>;
}

export function Option({ value, active, setActive, children }) {
    const isActive = active === value;

    return (
        <button
            onClick={() => setActive(value)}
            className={`tab-button ${isActive ? "active" : ""}`}
        >
            {children}
        </button>
    );
}

export function Content({ value, active, children }) {
    if (active !== value) return null;

    return <div className="tab-content">{children}</div>;
}