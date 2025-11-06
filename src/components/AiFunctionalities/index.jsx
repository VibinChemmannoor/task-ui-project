"use client";
import { useState } from "react";
import Style from "./functionality.module.scss";

const AiFunctionality = () => {
  const [activeTab, setActiveTab] = useState(0);
  const tabContent = [
    {
      title: "AI Governce",
      list: ["Apple", "Banana", "Orange", "Grapes", "Pineapple"],
    },
    {
      title: "Gen AI",
      list: ["Dog", "Cat", "Lion", "Elephant", "Giraffe"],
    },
    {
      title: "Machine Learning",
      list: ["USA", "Canada", "Australia", "India", "Japan"],
    },
    {
      title: "AI Platform",
      list: ["Red", "Blue", "Green", "Yellow", "Purple"],
    },
  ];
  const renderList = () => {
    const activeData = tabContent[activeTab];
    return (
      <>
        <ul>
          {activeData.list.map((item, index) => (
            <li key={index}>{item}</li>
          ))}
        </ul>
      </>
    );
  };

  return (
    <div className={Style.container}>
      <div className={Style.tabs}>
        {tabContent.map((tab, index) => (
          <button
            key={index}
            className={activeTab === index ? Style.activeTab : Style.tab}
            onClick={() => setActiveTab(index)}
          >
            {tab.title}
          </button>
        ))}
      </div>
      <div className={Style.content}>{renderList()}</div>
    </div>
  );
};

export default AiFunctionality;
