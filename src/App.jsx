import React, { useEffect, useState } from "react";
import { Outlet, Link } from "react-router-dom";
import Side_bar from "./Side_bar";
import Debtors from "./Debtors";
import axios from "axios";
import { showError, showSuccess } from "./utils/toast";

const App = () => {
  const [user, setUser] = useState(null);
  
  
  const [debt, setDebt] = useState([]);
  const groupedByDate = debt.reduce((acc, debt) => {
    if (!acc[debt.dateLent]) {
      acc[debt.dateLent] = [];
    }
    acc[debt.dateLent].push(debt);
    return acc;
  }, {});
  console.log(groupedByDate);
  const groupedArray = Object.entries(groupedByDate).map(([date, debt]) => {
    return {
      date,
      debt,
    }
  });

  const [searchQuery, setSearchQuery] = useState("");
  const [filterType, setFilterType] = useState("all");
  const [sortType, setSortType] = useState("all");
 
  const filteringData = groupedArray.map((group) => {
    // 1. FILTER
    const filteredDebts = group.debt.filter((debt) => {
      const matchesName = debt.name.toLowerCase().includes(searchQuery.toLowerCase());
      if (filterType === "all") return matchesName;
      if (filterType === "pending") return matchesName && debt.status === "Pending";
      if (filterType === "paid") return matchesName && debt.status === "Paid";
      if (filterType === "partial") return matchesName && debt.status === "Partial";
      if (filterType === "over paid") return matchesName && debt.status === "Over Paid";

      return matchesName;
    });

    // 2. SORT
    const sortedDebts = [...filteredDebts].sort((a, b) => {
      if (sortType === "all") return 0;

      if (sortType === "newest") return b.amount - a.amount;
      if (sortType === "oldest") return a.amount - b.amount;

      if (sortType === "highest") return b.amount - a.amount;
      if (sortType === "lowest") return a.amount - b.amount;

      return 0;
    });

    // 3. RETURN
    return {
      ...group,
      debt: sortedDebts,
    };
  })
  .filter((group) => group.debt.length > 0);
  // set axios default Authorization header from sessionStorage token
  useEffect(() => {
    const token = sessionStorage.getItem("token");
    if (token) {
      axios.defaults.headers.common["Authorization"] = `Bearer ${token}`;
    } else {
      delete axios.defaults.headers.common["Authorization"];
    }

    const fetchDebts = async () => {
      try {
        const { data } = await axios.get("http://localhost:5000/debt");
        setDebt(data);
      } catch (err) {
        console.error(err);
      }
    };

    // fetch when component mounts or when user/token changes
    fetchDebts();
  }, [user]);
    const date = new Date()
  const formated = date.toLocaleString("en-GB", {
    year: "numeric",
    month: "short",
    day: "2-digit",
  });
  const formatedTime = date.toLocaleString("en-GB", {
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  });
  const [paidedInput, setPaidedInput] = useState("");
  const [cashMethodPaided, setCashMethodPaided] = useState("");
  const [paidContainer, setPaidContainer] = useState(null);
  const [paidDeadline, setPaidDeadline] = useState("");
  const AddingPayment = async (id) => {
    if (!paidedInput || isNaN(paidedInput) || paidedInput <= 0 || !cashMethodPaided ) {
      showError("Please enter a valid amount and select a payment method");
      return;
    }
      
    const paymentDetails = {
      paidedAmount: Number(paidedInput),
      paidedDate: formated,
      timePaid: formatedTime,
      cashMethod: cashMethodPaided,
      newDeadlinePaid: paidDeadline,
    };

    try {
      const resbond = await axios.put(
        `http://localhost:5000/debt/${id}/add-payment`,
        paymentDetails
      );

      setDebt((prev) => prev.map((debt) => (debt._id === id ? resbond.data : debt)));
      showSuccess("Payment added successfully");
    } catch (err) {
      if (err.response && err.response.data && err.response.data.message) {
        showError(err.response.data.message);
      } else {
        showError("Error adding payment");
        console.error("error adding payment", err);
      }
    }

    setPaidContainer(false);
    setPaidedInput("");
    setCashMethodPaided("");
    setPaidDeadline("");
  };

  return (
    <div className="flex gap-2 bg-primary w-full h-screen p-2 overflow-x-hidden">
      <Side_bar />
      {/** -------------------------------- */}
      <div className="flex-1 ">
        <Outlet
          context={{
            user,
            setUser,
            paidDeadline,
            setPaidDeadline,
            debt,
            setDebt,
            groupedArray,
            filterType,
            setFilterType,
            groupedByDate,
            searchQuery,
            setSearchQuery,
            filteringData,
            sortType,
            setSortType,
            setPaidContainer,
            AddingPayment,
            setPaidedInput,
            paidedInput,
            cashMethodPaided,
            setCashMethodPaided,
            formated,
            formatedTime,
            paidContainer
          }}
        />
      </div>
    </div>
  );
};

export default App;
