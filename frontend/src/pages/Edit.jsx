import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
export default function Edit() {
  const { id } = useParams();
  const [text, setText] = useState("");

  console.log(text);
  useEffect(() => {
    async function fetchText() {
      try {
        const response = await fetch(`http://localhost:3000/mongodb/${id}`);
        const data = await response.json();
        console.log(data.text);
        setText(data.text.text);
        console.log(data);
      } catch (e) {
        console.log(e);
      }
    }
    fetchText();
  }, [id]);

  async function handleSubmit(formData) {
    try {
      const data = formData.get("text");
      const response = await fetch(`http://localhost:3000/mongodb/${id}`, {
        method: "PUT",
        body: JSON.stringify({ text: data }),
        headers: {
          "Content-Type": "application/json",
        },
      });
      const responseData = await response.json();
      console.log(responseData);
    } catch (e) {
      console.log(e);
    }
  }

  async function handleDelete() {
    if (!confirm("are you sure ?")) {
      return;
    }
    try {
      const response = await fetch(`http://localhost:3000/mongodb/${id}`, {
        method: "DELETE",
      });
      const data = await response.json();
      console.log(data);
    } catch (e) {
      console.log(e);
    }
  }
  return (
    <div>
      <form className="flex items-center" action={handleSubmit}>
        <input
          type="text"
          className="flex-1 border border-gray-900"
          name="text"
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
        <button className="border border-gray-900">submit</button>
      </form>
      <button className="bg-red-300" onClick={handleDelete}>
        Delete
      </button>
    </div>
  );
}
