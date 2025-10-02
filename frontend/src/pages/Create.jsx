export default function Create() {
  async function handleSubmit(formData) {
    const data = formData.get("text");
    console.log(data);
    try {
      const response = await fetch("http://localhost:3000/mongodb", {
        method: "POST",
        body: JSON.stringify({ text: data }),
        headers: {
          "Content-Type": "application/json",
        },
      });
      if (!response.ok) {
        console.log("error");
      }
      const message = await response.json();
      console.log(message);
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
        />
        <button className="border border-gray-900">submit</button>
      </form>
    </div>
  );
}
