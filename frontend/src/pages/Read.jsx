import { useEffect, useState } from "react";
import * as ROUTES from "../const/routes";
import { Link } from "react-router-dom";
export default function Read() {
  const [texts, setTexts] = useState(null);
  useEffect(() => {
    async function fetchTexts() {
      try {
        const response = await fetch("http://localhost:3000/mongodb");
        const data = await response.json();
        setTexts(data);
        console.log(data);
      } catch (e) {
        console.log(e);
      }
    }
    fetchTexts();
  }, []);

  return (
    <div className="flex flex-col gap-2">
      {texts &&
        texts.map((item) => (
          <Link
            to={`${ROUTES.EDIT}/${item._id}`}
            key={item._id}
            className="border border-gray-900 py-2"
          >
            <p>text: {item.text}</p>
            <p>created: {item.createdAt}</p>
            <p>updated: {item.updatedAt}</p>
            <p>id: {item._id}</p>
          </Link>
        ))}
    </div>
  );
}
