import { useState } from "react";

function CreateGroup({ onGroupCreated }) {
  const [groupName, setGroupName] = useState("");

  const handleCreate = (e) => {
    e.preventDefault();
    if (!groupName) {
      alert("Please enter group name");
      return;
    }
    fetch("http://localhost:8081/groups/create", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name: groupName }),
    })
      .then((res) => {
        if (!res.ok) throw new Error("Failed to create group");
        return res.json();
      })
      .then((group) => {
        alert("Group created successfully");
        onGroupCreated(group);
      })
      .catch((e) => alert(e.message));
  };

  return (
    <form onSubmit={handleCreate}>
      <h2>Create Group</h2>
      <input type="text" placeholder="Group Name" value={groupName} onChange={e => setGroupName(e.target.value)} />
      <button type="submit">Create Group</button>
    </form>
  );
}

export default CreateGroup;
