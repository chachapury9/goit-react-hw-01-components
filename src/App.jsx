import { useState } from "react";
import heroImg from "./assets/hero.png";
import reactLogo from "./assets/react.svg";
import viteLogo from "./assets/vite.svg";
import "./App.css";
import { Profile } from "./components/Profile";
import { Statistics } from "./components/Statistics";
import { Friendlist } from "./components/Friendlist";
import user from "./user.json";
import statistics from "./data.json";
import { TransactionHistory } from "./components/TransactionHistory";
import friends from "./friends.json";
import transactions from "./transactions.json";

function App() {
  return (
    <>
      <Profile
        username={user.username}
        tag={user.tag}
        location={user.location}
        avatar={user.avatar}
        stats={user.stats}></Profile>
      <Statistics title="Upload stats" stats={statistics} />
      <Friendlist friends={friends} />
      <TransactionHistory items={transactions} />;
    </>
  );
}

export default App;
