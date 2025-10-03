import SearchBar from "../components/SearchBar";
import SortMenu from "../components/SortMenu";
import UserCard from "../components/UserCard";
import UserTable from "../components/UserTable";
import { useUsers } from "../context/UsersContext";
import { useState, useMemo } from "react";

export default function UsersList() {
  const { state } = useUsers();
  const [query, setQuery] = useState("");
  const [sortBy, setSortBy] = useState(null);   
  const [order, setOrder] = useState("asc");

  const list = useMemo(() => {
    const q = query.toLowerCase();

    // Filter
    const filtered = state.users.filter(
      (u) =>
        u.name?.toLowerCase().includes(q) ||
        u.email?.toLowerCase().includes(q)
    );


    if (!sortBy) return filtered;

    const getVal = (u) => {
      if (sortBy === "company") return u.company?.name ?? "";
      return u[sortBy] ?? "";
    };

    const sorted = [...filtered].sort((a, b) =>
      String(getVal(a)).toLowerCase().localeCompare(String(getVal(b)).toLowerCase())
    );

    return order === "asc" ? sorted : sorted.reverse();
  }, [state.users, query, sortBy, order]);

  if (!state.loaded && state.users.length === 0) return <div>Loading...</div>;

  return (
    <div className="space-y-4">
      {state.error && (
        <div className="bg-yellow-50 border text-sm p-2">{state.error}</div>
      )}

      <div className="flex justify-between items-center gap-3 flex-col md:flex-row">
        <SearchBar query={query} setQuery={setQuery} />
        <SortMenu
          sortBy={sortBy}
          order={order}
          onChange={(sb, ord) => {
            setSortBy(sb || null); 
            setOrder(ord || "asc");
          }}
        />
      </div>

      {list.length === 0 && <div>No user found</div>}

      <div className="grid grid-cols-1 gap-3 md:hidden">
        {list.map((u) => (
          <UserCard key={u.id} u={u} />
        ))}
      </div>
      <div className="hidden md:block">
        <UserTable users={list} />
      </div>
    </div>
  );
}
