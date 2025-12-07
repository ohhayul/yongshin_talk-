document.getElementById("themeToggle").onclick = () => {
    document.body.classList.toggle("dark");
};

async function loadFeedback() {
    const res = await fetch("/api/get");
    const list = await res.json();

    const box = document.getElementById("feedbackList");
    box.innerHTML = "";

    list.forEach(item => {
        const div = document.createElement("div");
        div.className = "feedback";
        div.innerHTML = `<p>${item.content}</p><small>${item.date}</small>`;
        box.appendChild(div);
    });
}
loadFeedback();

document.getElementById("feedbackForm").onsubmit = async (e) => {
    e.preventDefault();
    const content = document.getElementById("content").value;

    await fetch("/api/post", {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify({ content })
    });
    document.getElementById("content").value = "";
    loadFeedback();
};
